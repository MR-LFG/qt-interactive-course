// Chart.js configuration for QT course
export const qtChartTheme = {
  backgroundColor: '#0f172a',
  borderColor: '#059669', 
  textColor: '#ffffff',
  gridColor: '#374151'
};

export const defaultChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: {
        color: '#ffffff'
      }
    }
  },
  scales: {
    x: {
      ticks: { color: '#ffffff' },
      grid: { color: '#374151' }
    },
    y: {
      ticks: { color: '#ffffff' },
      grid: { color: '#374151' }
    }
  }
};