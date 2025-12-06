import { useState, useEffect } from 'react';
import { Pie, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';


ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export function UserReportPage() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      console.log('Fetching analytics...');
      const res = await fetch('http://localhost:3000/auth/analytics', {
        credentials: 'include', // Include cookies for authentication
        headers: {
          'Content-Type': 'application/json'
        }
      });
      console.log('Response status:', res.status);
      
      if (!res.ok) {
        const errorText = await res.text();
        console.error('Error response:', errorText);
        throw new Error(`HTTP error! status: ${res.status} - ${errorText}`);
      }
      
      const data = await res.json();
      console.log('Analytics data:', data);
      console.log('UserGrowth specifically:', data.userGrowth);
      console.log('UserGrowth length:', data.userGrowth?.length);
      console.log('UserGrowth first item:', data.userGrowth?.[0]);
      setAnalytics(data);
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center p-8">Loading analytics...</div>;
  }

  if (!analytics) {
    return (
      <div className="flex flex-col items-center justify-center p-8">
        <p className="text-red-500 mb-4">Failed to load analytics</p>
        <button 
          onClick={fetchAnalytics}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Retry
        </button>
      </div>
    );
  }

  // Prepare pie chart data for gender distribution
  const genderData = {
    labels: analytics.genderStats.map(stat => 
      stat._id ? stat._id.charAt(0).toUpperCase() + stat._id.slice(1) : 'Unknown'
    ),
    datasets: [
      {
        data: analytics.genderStats.map(stat => stat.count),
        backgroundColor: ['#3B82F6', '#EF4444', '#10B981', '#F59E0B'],
        borderWidth: 2,
      },
    ],
  };

  // Prepare line chart data for user growth
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  let growthData;
  try {
    if (analytics.userGrowth && Array.isArray(analytics.userGrowth) && analytics.userGrowth.length > 0) {
      growthData = {
        labels: analytics.userGrowth.map(item => 
          `${monthNames[item._id.month - 1]} ${item._id.year}`
        ),
        datasets: [
          {
            label: 'New Users',
            data: analytics.userGrowth.map(item => item.count),
            borderColor: '#3B82F6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            tension: 0.4,
          },
        ],
      };
    } else {
      // Fallback data when no growth data is available
      growthData = {
        labels: ['No Data Available'],
        datasets: [
          {
            label: 'New Users',
            data: [0],
            borderColor: '#3B82F6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            tension: 0.4,
          },
        ],
      };
    }
  } catch (error) {
    console.error('Error preparing growth data:', error);
    growthData = {
      labels: ['Error'],
      datasets: [
        {
          label: 'New Users',
          data: [0],
          borderColor: '#3B82F6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          tension: 0.4,
        },
      ],
    };
  }

  const maleUsers = analytics.genderStats.find(stat => stat._id === 'male')?.count || 0;
  const femaleUsers = analytics.genderStats.find(stat => stat._id === 'female')?.count || 0;

  return (
    <div className="container mx-auto py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Registered Users Report</h1>
        <p className="text-muted-foreground">Analytics from registered user accounts</p>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg border">
          <h3 className="text-lg font-semibold mb-2">Total Registered</h3>
          <p className="text-3xl font-bold text-blue-600">{analytics.totalUsers}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg border">
          <h3 className="text-lg font-semibold mb-2">Male Users</h3>
          <p className="text-3xl font-bold text-green-600">{maleUsers}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg border">
          <h3 className="text-lg font-semibold mb-2">Female Users</h3>
          <p className="text-3xl font-bold text-purple-600">{femaleUsers}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg border">
          <h3 className="text-lg font-semibold mb-2">Recent (30d)</h3>
          <p className="text-3xl font-bold text-orange-600">{analytics.recentUsers || 0}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Gender Distribution Pie Chart */}
        <div className="bg-white p-6 rounded-lg border">
          <h3 className="text-lg font-semibold mb-4">Gender Distribution</h3>
          <div className="h-80 flex items-center justify-center">
            <Pie 
              data={genderData} 
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'bottom',
                  },
                },
              }}
            />
          </div>
        </div>

        {/* User Growth Line Chart */}
        <div className="bg-white p-6 rounded-lg border">
          <h3 className="text-lg font-semibold mb-4">Registration Growth (Last 12 Months)</h3>
          <div className="h-80">
            <Line 
              data={growthData} 
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'top',
                  },
                },
                scales: {
                  y: {
                    beginAtZero: true,
                  },
                },
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}