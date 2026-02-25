"use client";

import React, { useState, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, ReferenceLine, CartesianGrid, BarChart, Bar, Cell, LabelList } from 'recharts';

const OKINAWA_SPOTS = [
  { 
    id: 1, name: "那覇一文字", fish: ["タマン", "ガーラ", "トカジャー"], 
    wind: "4.2", dir: "北北東",
    // スポット固有のデータ
    data: [
      {t: "00", v: 60, s: 20}, {t: "03", v: 30, s: 15}, {t: "06", v: 120, s: 85}, 
      {t: "09", v: 182, s: 70}, {t: "12", v: 110, s: 40}, {t: "15", v: 39, s: 95},
      {t: "18", v: 120, s: 80}, {t: "21", v: 187, s: 60}, {t: "23", v: 150, s: 30}
    ]
  },
  { 
    id: 2, name: "熱田漁港", fish: ["チヌ", "シルイチャー", "ミーバイ"], 
    wind: "2.8", dir: "東",
    data: [
      {t: "00", v: 55, s: 40}, {t: "03", v: 25, s: 30}, {t: "06", v: 110, s: 60}, 
      {t: "09", v: 170, s: 55}, {t: "12", v: 105, s: 30}, {t: "15", v: 45, s: 78},
      {t: "18", v: 115, s: 85}, {t: "21", v: 180, s: 50}, {t: "23", v: 140, s: 40}
    ]
  },
  { 
    id: 3, name: "都屋漁港", fish: ["チヌ", "イラブチャー", "カーエー"], 
    wind: "5.1", dir: "北東",
    data: [
      {t: "00", v: 65, s: 10}, {t: "03", v: 40, s: 10}, {t: "06", v: 130, s: 45}, 
      {t: "09", v: 190, s: 60}, {t: "12", v: 120, s: 20}, {t: "15", v: 35, s: 65},
      {t: "18", v: 125, s: 75}, {t: "21", v: 195, s: 90}, {t: "23", v: 160, s: 50}
    ]
  },
  { 
    id: 4, name: "本部イカダ", fish: ["グルクマ", "サヨリ", "シルイチャー"], 
    wind: "1.5", dir: "北",
    data: [
      {t: "00", v: 50, s: 30}, {t: "03", v: 20, s: 25}, {t: "06", v: 100, s: 70}, 
      {t: "09", v: 160, s: 85}, {t: "12", v: 95, s: 50}, {t: "15", v: 40, s: 85},
      {t: "18", v: 110, s: 65}, {t: "21", v: 175, s: 45}, {t: "23", v: 130, s: 35}
    ]
  },
  { 
    id: 5, name: "海中道路", fish: ["シルイチャー", "チヌ", "カマス"], 
    wind: "6.0", dir: "北北東",
    data: [
      {t: "00", v: 70, s: 15}, {t: "03", v: 45, s: 10}, {t: "06", v: 140, s: 35}, 
      {t: "09", v: 200, s: 40}, {t: "12", v: 130, s: 25}, {t: "15", v: 30, s: 55},
      {t: "18", v: 135, s: 70}, {t: "21", v: 205, s: 80}, {t: "23", v: 170, s: 60}
    ]
  },
];

export default function IntegratedOkinawaBI() {
  const [activeSpot, setActiveSpot] = useState(OKINAWA_SPOTS[0]);
  const currentHour = "15";

  // 現在時刻のスコアと潮位を取得
  const currentStatus = useMemo(() => {
    return activeSpot.data.find(d => d.t === currentHour) || activeSpot.data[0];
  }, [activeSpot]);

  return (
    <div style={{ backgroundColor: '#000d1a', minHeight: '100vh', padding: '20px', color: 'white', fontFamily: 'sans-serif', overflowX: 'hidden' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* スポット選択 */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '30px', overflowX: 'auto', paddingBottom: '10px', scrollbarWidth: 'none' }}>
          {OKINAWA_SPOTS.map(s => (
            <button key={s.id} onClick={() => setActiveSpot(s)} style={{
              padding: '12px 24px', borderRadius: '14px', border: 'none', whiteSpace: 'nowrap',
              backgroundColor: activeSpot.id === s.id ? '#22d3ee' : 'rgba(34, 211, 238, 0.1)',
              color: activeSpot.id === s.id ? '#000d1a' : '#22d3ee',
              fontSize: '15px', fontWeight: 'bold', cursor: 'pointer', transition: '0.3s'
            }}>{s.name}</button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          
          {/* 左：TIDE LEVEL */}
          <div style={{ background: 'linear-gradient(145deg, #001e33 0%, #000d1a 100%)', borderRadius: '30px', padding: '30px', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div>
                <h2 style={{ fontSize: '12px', color: '#64748b', margin: '0 0 5px 0' }}>TIDE LEVEL</h2>
                <span style={{ fontSize: '48px', fontWeight: '900', color: '#22d3ee' }}>{currentStatus.v}</span><span style={{color: '#22d3ee', marginLeft: '5px'}}>cm</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '12px', color: '#64748b', margin: 0 }}>WIND</p>
                <p style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>{activeSpot.dir} {activeSpot.wind}m/s</p>
              </div>
            </div>
            <div style={{ height: '300px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activeSpot.data} margin={{ left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="t" tick={{fill: '#475569', fontSize: 11}} axisLine={false} />
                  <YAxis domain={[0, 220]} tick={{fill: '#22d3ee', fontSize: 10}} axisLine={false} />
                  <ReferenceLine x={currentHour} stroke="#ef4444" strokeWidth={2} />
                  <Area type="monotone" dataKey="v" stroke="#22d3ee" strokeWidth={4} fill="rgba(34, 211, 238, 0.2)" animationDuration={500} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 右：HOURLY FISH SCORE */}
          <div style={{ background: 'linear-gradient(145deg, #001e33 0%, #000d1a 100%)', borderRadius: '30px', padding: '30px', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ marginBottom: '20px' }}>
              <h2 style={{ fontSize: '12px', color: '#64748b', margin: '0 0 5px 0' }}>FISH SCORE</h2>
              <span style={{ fontSize: '48px', fontWeight: '900', color: '#ffffff' }}>{currentStatus.s}</span><span style={{color: '#64748b', marginLeft: '5px'}}>pt</span>
            </div>
            <div style={{ height: '300px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activeSpot.data} margin={{ top: 20, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="t" tick={{fill: '#475569', fontSize: 11}} axisLine={false} />
                  <YAxis domain={[0, 100]} tick={{fill: '#818cf8', fontSize: 10}} axisLine={false} />
                  <Bar dataKey="s" radius={[6, 6, 0, 0]} animationDuration={500}>
                    <LabelList dataKey="s" position="top" fill="#22d3ee" fontSize={11} fontWeight="bold" />
                    {activeSpot.data.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.t === currentHour ? '#ef4444' : '#22d3ee'} 
                        fillOpacity={entry.t === currentHour ? 1 : 0.3}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* ターゲット表示 */}
        <div style={{ marginTop: '20px', padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <span style={{ fontSize: '12px', color: '#64748b', marginRight: '10px' }}>TARGETS:</span>
          {activeSpot.fish.map(f => (
            <span key={f} style={{ backgroundColor: '#001e33', padding: '6px 16px', borderRadius: '30px', border: '1px solid #22d3ee44', fontSize: '14px', fontWeight: 'bold' }}>{f}</span>
          ))}
        </div>

      </div>
    </div>
  );
}