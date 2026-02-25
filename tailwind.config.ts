"use client";

import React from 'react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

const DATA = [{t:1, v:30}, {t:2, v:80}, {t:3, v:40}, {t:4, v:10}, {t:5, v:50}];

export default function SeaBackgroundUI() {
  return (
    /* 【修正のキモ】 
       Tailwindが効いていないので、style属性で直接背景色（深い紺）を指定します。
       これで確実に「白い画面」から脱却できます。
    */
    <div style={{ backgroundColor: '#000d1a', color: '#e2e8f0', minHeight: '100vh', padding: '20px' }}>
      
      <div style={{ maxWidth: '400px', margin: '0 auto' }}>
        
        {/* ヘッダー */}
        <header style={{ paddingBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '8px', height: '8px', backgroundColor: '#22d3ee', borderRadius: '50%' }}></span>
            <span style={{ fontSize: '10px', letterSpacing: '2px', color: '#22d3ee' }}>LIVE DATA</span>
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: '900', margin: '5px 0', color: 'white' }}>稚内漁港</h1>
        </header>

        {/* メインパネル */}
        <div style={{ 
          background: 'linear-gradient(135deg, #001e33 0%, #000d1a 100%)',
          borderRadius: '30px',
          padding: '24px',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)'
        }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div>
              <p style={{ fontSize: '10px', color: '#22d3ee', fontWeight: 'bold' }}>FISHING INDEX</p>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                <span style={{ fontSize: '48px', fontWeight: '900', fontStyle: 'italic', color: 'white' }}>85</span>
                <span style={{ color: '#22d3ee', fontWeight: 'bold' }}>pt</span>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '10px', color: '#94a3b8' }}>TEMP</p>
              <p style={{ fontSize: '20px', color: 'white' }}>12.9°C</p>
            </div>
          </div>

          {/* グラフ部分 */}
          <div style={{ height: '150px', width: '100%', marginBottom: '20px' }}>
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={DATA}>
                  <Area type="monotone" dataKey="v" stroke="#22d3ee" strokeWidth={3} fill="#22d3ee" fillOpacity={0.2} />
                </AreaChart>
             </ResponsiveContainer>
          </div>

          {/* スペック表 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '9px', color: '#64748b' }}>WIND</p>
              <p style={{ fontSize: '16px', fontWeight: 'bold' }}>2.6m/s</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '9px', color: '#64748b' }}>WAVE</p>
              <p style={{ fontSize: '16px', fontWeight: 'bold' }}>0.8m</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '9px', color: '#64748b' }}>PRESS</p>
              <p style={{ fontSize: '14px', fontWeight: 'bold' }}>1012hPa</p>
            </div>
          </div>
        </div>

        {/* 警告 */}
        <div style={{ 
          marginTop: '20px', 
          padding: '12px', 
          backgroundColor: 'rgba(127, 29, 29, 0.3)', 
          borderRadius: '12px', 
          border: '1px solid rgba(220, 38, 38, 0.3)',
          fontSize: '11px',
          color: '#f87171'
        }}>
          ⚠️ 潮位の急激な変化を検知しました。
        </div>

      </div>
    </div>
  );
}