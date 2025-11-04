'use client';

import { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface FramingPattern {
  type: string;
  frequency: number;
  keywords: string[];
  sentiment_bias: number;
}

interface NetworkNode {
  id: string;
  group: string;
  frequency: number;
}

interface NetworkLink {
  source: string;
  target: string;
  value: number;
}

interface PolicyFramingVisualizationProps {
  patterns: FramingPattern[];
  networkData?: {
    nodes: NetworkNode[];
    links: NetworkLink[];
  };
}

export function PolicyFramingVisualization({ 
  patterns = [], 
  networkData 
}: PolicyFramingVisualizationProps) {
  const barChartRef = useRef<SVGSVGElement>(null);
  const networkRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!barChartRef.current || !patterns.length) return;

    // Clear previous chart
    d3.select(barChartRef.current).selectAll('*').remove();

    const svg = d3.select(barChartRef.current);
    const margin = { top: 20, right: 20, bottom: 60, left: 80 };
    const width = 600 - margin.left - margin.right;
    const height = 300 - margin.bottom - margin.top;

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Scales
    const xScale = d3.scaleBand()
      .domain(patterns.map(d => d.type))
      .range([0, width])
      .padding(0.1);

    const yScale = d3.scaleLinear()
      .domain([0, d3.max(patterns, d => d.frequency) || 0])
      .range([height, 0]);

    // Color scale
    const colorScale = d3.scaleOrdinal()
      .domain(patterns.map(d => d.type))
      .range(['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6']);

    // Bars
    g.selectAll('.bar')
      .data(patterns)
      .enter()
      .append('rect')
      .attr('class', 'bar')
      .attr('x', d => xScale(d.type) || 0)
      .attr('width', xScale.bandwidth())
      .attr('y', d => yScale(d.frequency))
      .attr('height', d => height - yScale(d.frequency))
      .attr('fill', d => colorScale(d.type) as string)
      .attr('opacity', 0.8)
      .on('mouseover', function(event, d) {
        d3.select(this).attr('opacity', 1);
        
        // Tooltip
        const tooltip = g.append('g')
          .attr('class', 'tooltip')
          .attr('transform', `translate(${(xScale(d.type) || 0) + xScale.bandwidth()/2}, ${yScale(d.frequency) - 10})`);
        
        const tooltipRect = tooltip.append('rect')
          .attr('x', -60)
          .attr('y', -40)
          .attr('width', 120)
          .attr('height', 35)
          .attr('fill', 'black')
          .attr('opacity', 0.8)
          .attr('rx', 5);
        
        tooltip.append('text')
          .attr('text-anchor', 'middle')
          .attr('y', -25)
          .style('fill', 'white')
          .style('font-size', '12px')
          .text(`${d.type}: ${d.frequency}`);
        
        tooltip.append('text')
          .attr('text-anchor', 'middle')
          .attr('y', -10)
          .style('fill', 'white')
          .style('font-size', '10px')
          .text(`Bias: ${d.sentiment_bias.toFixed(2)}`);
      })
      .on('mouseout', function() {
        d3.select(this).attr('opacity', 0.8);
        g.select('.tooltip').remove();
      });

    // Axes
    g.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(xScale))
      .selectAll('text')
      .style('text-anchor', 'end')
      .attr('dx', '-.8em')
      .attr('dy', '.15em')
      .attr('transform', 'rotate(-45)');

    g.append('g')
      .call(d3.axisLeft(yScale));

    // Labels
    g.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('y', 0 - margin.left)
      .attr('x', 0 - (height / 2))
      .attr('dy', '1em')
      .style('text-anchor', 'middle')
      .style('font-size', '12px')
      .text('Frekuensi');

    g.append('text')
      .attr('transform', `translate(${width / 2}, ${height + margin.bottom - 10})`)
      .style('text-anchor', 'middle')
      .style('font-size', '12px')
      .text('Jenis Framing');

  }, [patterns]);

  useEffect(() => {
    if (!networkRef.current || !networkData) return;

    // Clear previous network
    d3.select(networkRef.current).selectAll('*').remove();

    const svg = d3.select(networkRef.current);
    const width = 400;
    const height = 300;

    const simulation = d3.forceSimulation(networkData.nodes as any)
      .force('link', d3.forceLink(networkData.links).id((d: any) => d.id))
      .force('charge', d3.forceManyBody().strength(-100))
      .force('center', d3.forceCenter(width / 2, height / 2));

    const link = svg.append('g')
      .selectAll('line')
      .data(networkData.links)
      .enter()
      .append('line')
      .attr('stroke-width', d => Math.sqrt(d.value))
      .attr('stroke', '#999')
      .attr('opacity', 0.6);

    const node = svg.append('g')
      .selectAll('circle')
      .data(networkData.nodes)
      .enter()
      .append('circle')
      .attr('r', d => Math.sqrt(d.frequency) * 3)
      .attr('fill', d => d.group === 'framing' ? '#3b82f6' : '#ef4444')
      .call(d3.drag<any, any>()
        .on('start', function(event, d) {
          if (!event.active) simulation.alphaTarget(0.3).restart();
          d.fx = d.x;
          d.fy = d.y;
        })
        .on('drag', function(event, d) {
          d.fx = event.x;
          d.fy = event.y;
        })
        .on('end', function(event, d) {
          if (!event.active) simulation.alphaTarget(0);
          d.fx = null;
          d.fy = null;
        }));

    const label = svg.append('g')
      .selectAll('text')
      .data(networkData.nodes)
      .enter()
      .append('text')
      .text(d => d.id)
      .style('font-size', '10px')
      .style('text-anchor', 'middle');

    simulation.on('tick', () => {
      link
        .attr('x1', (d: any) => d.source.x)
        .attr('y1', (d: any) => d.source.y)
        .attr('x2', (d: any) => d.target.x)
        .attr('y2', (d: any) => d.target.y);

      node
        .attr('cx', (d: any) => d.x)
        .attr('cy', (d: any) => d.y);

      label
        .attr('x', (d: any) => d.x)
        .attr('y', (d: any) => d.y + 15);
    });

  }, [networkData]);

  return (
    <div className="space-y-8">
      {/* Framing Patterns Bar Chart */}
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Frekuensi Pola Framing
        </h3>
        {patterns.length > 0 ? (
          <svg ref={barChartRef} width="600" height="300"></svg>
        ) : (
          <div className="text-center text-gray-500 py-8">
            Tidak ada data pola framing tersedia
          </div>
        )}
      </div>

      {/* Keywords List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {patterns.map((pattern, index) => (
          <div key={index} className="card p-4">
            <h4 className="font-semibold text-gray-900 mb-2 capitalize">
              {pattern.type.replace('_', ' ')}
            </h4>
            <div className="text-sm text-gray-600 mb-3">
              Frekuensi: <span className="font-medium">{pattern.frequency}</span>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-gray-700">Kata Kunci:</p>
              <div className="flex flex-wrap gap-1">
                {pattern.keywords.slice(0, 5).map((keyword, kidx) => (
                  <span
                    key={kidx}
                    className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-600">Bias Sentimen:</span>
                <span className={`font-medium ${
                  pattern.sentiment_bias > 0 ? 'text-green-600' : 
                  pattern.sentiment_bias < 0 ? 'text-red-600' : 'text-gray-600'
                }`}>
                  {pattern.sentiment_bias > 0 ? '+' : ''}{pattern.sentiment_bias.toFixed(2)}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                <div 
                  className={`h-1.5 rounded-full ${
                    pattern.sentiment_bias > 0 ? 'bg-green-500' : 
                    pattern.sentiment_bias < 0 ? 'bg-red-500' : 'bg-gray-400'
                  }`}
                  style={{ 
                    width: `${Math.min(Math.abs(pattern.sentiment_bias) * 50, 100)}%`,
                    marginLeft: pattern.sentiment_bias < 0 ? `${100 - Math.min(Math.abs(pattern.sentiment_bias) * 50, 100)}%` : '0'
                  }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Network Visualization */}
      {networkData && (
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Jaringan Hubungan Framing
          </h3>
          <svg ref={networkRef} width="400" height="300" className="border border-gray-200 rounded"></svg>
        </div>
      )}
    </div>
  );
}
