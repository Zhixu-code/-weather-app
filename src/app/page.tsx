'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Sun, 
  Cloud, 
  CloudRain, 
  Wind, 
  Droplets,
  Thermometer,
  MapPin
} from 'lucide-react';

// 天气类型定义
type WeatherType = 'sunny' | 'cloudy' | 'rainy';

interface WeatherData {
  city: string;
  date: string;
  current: {
    temp: number;
    feelsLike: number;
    description: string;
    weather: WeatherType;
    humidity: number;
    windSpeed: number;
  };
  forecast: Array<{
    day: string;
    weather: WeatherType;
    high: number;
    low: number;
  }>;
}

// 模拟天气数据
const mockWeatherData: WeatherData = {
  city: '北京',
  date: new Date().toLocaleDateString('zh-CN', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric', 
    weekday: 'long' 
  }),
  current: {
    temp: 22,
    feelsLike: 20,
    description: '晴朗',
    weather: 'sunny',
    humidity: 45,
    windSpeed: 12,
  },
  forecast: [
    { day: '明天', weather: 'cloudy', high: 24, low: 18 },
    { day: '后天', weather: 'rainy', high: 20, low: 16 },
    { day: '周三', weather: 'sunny', high: 25, low: 19 },
    { day: '周四', weather: 'cloudy', high: 23, low: 18 },
    { day: '周五', weather: 'sunny', high: 26, low: 20 },
  ],
};

// 天气图标组件
const WeatherIcon = ({ 
  weather, 
  className = '', 
  size = 24 
}: { 
  weather: WeatherType;
  className?: string;
  size?: number;
}) => {
  switch (weather) {
    case 'sunny':
      return <Sun className="text-yellow-400" size={size} />;
    case 'cloudy':
      return <Cloud className="text-gray-400" size={size} />;
    case 'rainy':
      return <CloudRain className="text-blue-400" size={size} />;
    default:
      return <Sun className="text-yellow-400" size={size} />;
  }
};

export default function WeatherPage() {
  const [weather] = useState<WeatherData>(mockWeatherData);
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('zh-CN', { 
        hour: '2-digit', 
        minute: '2-digit' 
      }));
    };
    
    updateTime();
    const timer = setInterval(updateTime, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-800 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* 主卡片 */}
        <div className="mb-6">
          <Card className="bg-white/10 backdrop-blur-lg border-0 shadow-2xl overflow-hidden">
            <CardContent className="p-8">
              {/* 城市和时间 */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2 text-white">
                  <MapPin size={28} />
                  <span className="text-2xl font-bold">{weather.city}</span>
                </div>
                <div className="text-right text-white/90">
                  <div className="text-3xl font-light">{time}</div>
                  <div className="text-sm opacity-80">{weather.date}</div>
                </div>
              </div>

              {/* 当前天气 */}
              <div className="flex flex-col md:flex-row items-center justify-between py-8">
                <div className="flex items-center gap-6 mb-6 md:mb-0">
                  <WeatherIcon weather={weather.current.weather} size={120} />
                  <div className="text-white">
                    <div className="text-8xl font-thin">
                      {weather.current.temp}°
                    </div>
                    <div className="text-xl opacity-90 mt-2">
                      {weather.current.description}
                    </div>
                    <div className="text-sm opacity-70">
                      体感温度 {weather.current.feelsLike}°
                    </div>
                  </div>
                </div>

                {/* 天气详情 */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full md:w-auto">
                  <div className="bg-white/10 rounded-2xl p-4 text-center text-white">
                    <div className="flex justify-center mb-2">
                      <Droplets size={24} />
                    </div>
                    <div className="text-2xl font-semibold">{weather.current.humidity}%</div>
                    <div className="text-xs opacity-70">湿度</div>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-4 text-center text-white">
                    <div className="flex justify-center mb-2">
                      <Wind size={24} />
                    </div>
                    <div className="text-2xl font-semibold">{weather.current.windSpeed} km/h</div>
                    <div className="text-xs opacity-70">风速</div>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-4 text-center text-white col-span-2 md:col-span-1">
                    <div className="flex justify-center mb-2">
                      <Thermometer size={24} />
                    </div>
                    <div className="text-2xl font-semibold">良好</div>
                    <div className="text-xs opacity-70">舒适度</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 未来天气预报 */}
        <Card className="bg-white/10 backdrop-blur-lg border-0 shadow-2xl">
          <CardContent className="p-6">
            <h2 className="text-white text-xl font-semibold mb-6">未来 5 天预报</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {weather.forecast.map((day, index) => (
                <div 
                  key={index}
                  className="bg-white/10 rounded-2xl p-4 text-center text-white hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
                >
                  <div className="text-sm font-medium mb-3">{day.day}</div>
                  <div className="flex justify-center mb-3">
                    <WeatherIcon weather={day.weather} size={40} />
                  </div>
                  <div className="flex justify-center gap-2 text-sm">
                    <span className="font-semibold">{day.high}°</span>
                    <span className="opacity-60">{day.low}°</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
