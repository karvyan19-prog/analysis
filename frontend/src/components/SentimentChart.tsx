'use client';

import { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface SentimentData {
  positive?: number;
  negative?: number;
  neutral?: number;
}

interface TimelineData {
  date: string;
  positive: number;
  negative: number;
  neutral: number;
  total: number;
}

interface SentimentChartProps {
  data: SentimentData;
  timelineData?: TimelineData[];
}

export function SentimentChart({ data, timelineData = [] }: SentimentChartProps) {
  const chartRef = useRef<SVGSVGElement>(null);
  const timelineRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!chartRef.current || !data) return;

    // Clear previous chart
    d3.select(chartRef.current).selectAll('*').remove();

    const svg = d3.select(chartRef.current);
    const margin = { top: 20, right: 20, bottom: 40, left: 40 };
    const width = 400 - margin.left - margin.right;
    const height = 300 - margin.bottom - margin.top;

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Prepare data
    const sentimentData = [
      { label: 'Positif', value: data.positive || 0, color: '#22c55e' },
      { label: 'Negatif', value: data.negative || 0, color: '#ef4444' },
      { label: 'Netral', value: data.neutral || 0, color: '#6b7280' },
    ];

    // Create pie chart
    const pie = d3.pie<any>()
      .value(d => d.value)
      .sort(null);

    const arc = d3.arc<any>()
      .innerRadius(60)
      .outerRadius(120);

    const arcs = g.selectAll('.arc')
      .data(pie(sentimentData))
      .enter()
      .append('g')
      .attr('class', 'arc')
      .attr('transform', `translate(${width/2}, ${height/2})`);

    arcs.append('path')
      .attr('d', arc)
      .attr('fill', d => d.data.color)
      .attr('stroke', 'white')
      .attr('stroke-width', 2)
      .style('opacity', 0.8)
      .on('mouseover', function(event, d) {
        d3.select(this).style('opacity', 1);
        
        // Show tooltip
        const tooltip = g.append('g')
          .attr('class', 'tooltip')
          .attr('transform', `translate(${width/2}, ${height/2})`);
        
        tooltip.append('text')
          .attr('text-anchor', 'middle')
          .attr('dy', '0.35em')
          .style('font-size', '14px')
          .style('font-weight', 'bold')
          .text(`${d.data.label}: ${(d.data.value * 100).toFixed(1)}%`);
      })
      .on('mouseout', function() {
        d3.select(this).style('opacity', 0.8);
        g.select('.tooltip').remove();
      });

    // Add labels
    arcs.append('text')
      .attr('transform', d => `translate(${arc.centroid(d)})`)
      .attr('text-anchor', 'middle')
      .style('font-size', '12px')
      .style('font-weight', 'bold')
      .style('fill', 'white')
      .text(d => d.data.value > 0.05 ? `${(d.data.value * 100).toFixed(0)}%` : '');

    // Add legend
    const legend = g.append('g')
      .attr('transform', `translate(${width - 100}, 20)`);

    const legendItems = legend.selectAll('.legend-item')
      .data(sentimentData)
      .enter()
      .append('g')
      .attr('class', 'legend-item')
      .attr('transform', (d, i) => `translate(0, ${i * 25})`);

    legendItems.append('rect')
      .attr('width', 15)
      .attr('height', 15)
      .attr('fill', d => d.color);

    legendItems.append('text')
      .attr('x', 20)
      .attr('y', 12)
      .style('font-size', '12px')
      .text(d => d.label);

  }, [data]);

  useEffect(() => {
    if (!timelineRef.current || !timelineData.length) return;

    // Clear previous timeline
    d3.select(timelineRef.current).selectAll('*').remove();

    const svg = d3.select(timelineRef.current);
    const margin = { top: 20, right: 20, bottom: 40, left: 40 };
    const width = 800 - margin.left - margin.right;
    const height = 200 - margin.bottom - margin.top;

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Parse dates
    const parseDate = d3.timeParse('%Y-%m-%d');
    const processedData = timelineData.map(d => ({
      ...d,
      date: parseDate(d.date) || new Date()
    }));

    // Scales
    const xScale = d3.scaleTime()
      .domain(d3.extent(processedData, d => d.date) as [Date, Date])
      .range([0, width]);

    const yScale = d3.scaleLinear()
      .domain([0, d3.max(processedData, d => d.total) || 0])
      .range([height, 0]);

    // Line generators
    const positiveLine = d3.line<any>()
      .x(d => xScale(d.date))
      .y(d => yScale(d.positive))
      .curve(d3.curveMonotoneX);

    const negativeLine = d3.line<any>()
      .x(d => xScale(d.date))
      .y(d => yScale(d.negative))
      .curve(d3.curveMonotoneX);

    const neutralLine = d3.line<any>()
      .x(d => xScale(d.date))
      .y(d => yScale(d.neutral))
      .curve(d3.curveMonotoneX);

    // Add lines
    g.append('path')
      .datum(processedData)
      .attr('fill', 'none')
      .attr('stroke', '#22c55e')
      .attr('stroke-width', 2)
      .attr('d', positiveLine);

    g.append('path')
      .datum(processedData)
      .attr('fill', 'none')
      .attr('stroke', '#ef4444')
      .attr('stroke-width', 2)
      .attr('d', negativeLine);

    g.append('path')
      .datum(processedData)
      .attr('fill', 'none')
      .attr('stroke', '#6b7280')
      .attr('stroke-width', 2)
      .attr('d', neutralLine);

    // Add axes
    g.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(xScale).tickFormat(d3.timeFormat('%m/%d') as any));

    g.append('g')
      .call(d3.axisLeft(yScale));

  }, [timelineData]);

  return (
    <div className="space-y-6">
      {/* Pie Chart */}
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Distribusi Sentimen Saat Ini</h3>
        <svg ref={chartRef} width="400" height="300"></svg>
      </div>

      {/* Timeline Chart */}
      {timelineData.length > 0 && (
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Tren Sentimen dari Waktu ke Waktu</h3>
          <svg ref={timelineRef} width="800" height="200"></svg>
          <div className="flex justify-center space-x-6 mt-4">
            <div className="flex items-center">
              <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
              <span className="text-sm text-gray-700">Positif</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-red-500 rounded mr-2"></div>
              <span className="text-sm text-gray-700">Negatif</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-gray-500 rounded mr-2"></div>
              <span className="text-sm text-gray-700">Netral</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
