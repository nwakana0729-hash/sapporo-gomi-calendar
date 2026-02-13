import React, { useState, useEffect } from 'react';
import { Bell, Calendar, Trash2, AlertCircle, Clock, CheckCircle, MapPin, Settings, X } from 'lucide-react';

const GarbageReminderApp = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedView, setSelectedView] = useState('today');
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('notifications');
    return saved ? JSON.parse(saved) : false;
  });
  const [notificationPermission, setNotificationPermission] = useState(Notification.permission);
  const [selectedRegion, setSelectedRegion] = useState(() => {
    return localStorage.getItem('selectedRegion') || 'atsubetsu-3';
  });
  const [showSettings, setShowSettings] = useState(false);
  const [notificationTime, setNotificationTime] = useState(() => {
    return localStorage.getItem('notificationTime') || '07:00';
  });

  // 地域別ごみ収集スケジュール定義
  const regionSchedules = {
    'atsubetsu-3': {
      name: '厚別区-❸',
      nameEn: 'Atsubetsu-ku District No.3',
      areas: ['厚別南○丁目', '上野幌○条○丁目', '厚別町上野幌○番地', '大谷地西○丁目、東○丁目', '青葉町1丁目～10丁目、13丁目', '厚別中央1条5丁目・6丁目'],
      phone: {
        collection: '281-8153',
        office: '876-1753',
        business: '211-2916'
      },
      schedule: {
        burnable: {
          days: [1, 4],
          name: '燃やせるごみ',
          nameEn: 'Burnable',
          icon: '🔥',
          color: '#FF6B6B',
          bgColor: '#FFE5E5',
          description: '生ごみ、紙くず、プラスチック製品など'
        },
        nonBurnable: {
          weeks: [1, 3],
          day: 3,
          name: '燃やせないごみ',
          nameEn: 'Non-burnable',
          icon: '🗑️',
          color: '#4ECDC4',
          bgColor: '#E0F7F5',
          description: '金属類、ガラス、陶器など'
        },
        sprayCans: {
          days: [1, 4],
          name: 'スプレー缶類',
          nameEn: 'Spray Cans',
          icon: '🥫',
          color: '#95E1D3',
          bgColor: '#E8F8F5',
          description: '別袋に入れて出してください',
          separate: true
        },
        heatStick: {
          weeks: [1, 3],
          day: 3,
          name: '加熱式たばこ・ライター',
          nameEn: 'Heated Tobacco/Lighters',
          icon: '🔦',
          color: '#F38181',
          bgColor: '#FFE8E8',
          description: '別袋に入れて出してください',
          separate: true
        },
        large: {
          days: [5],
          name: '大型ごみ',
          nameEn: 'Large Items',
          icon: '📦',
          color: '#AA96DA',
          bgColor: '#F0EBFF',
          description: '要予約（2日前16:30まで）TEL:281-8153',
          requiresReservation: true
        }
      }
    },
    'chuo-1': {
      name: '中央区-❶',
      nameEn: 'Chuo-ku District No.1',
      areas: ['中央区役所周辺地域（例）'],
      phone: {
        collection: '281-8153',
        office: '894-1111',
        business: '211-2916'
      },
      schedule: {
        burnable: {
          days: [2, 5],
          name: '燃やせるごみ',
          nameEn: 'Burnable',
          icon: '🔥',
          color: '#FF6B6B',
          bgColor: '#FFE5E5',
          description: '生ごみ、紙くず、プラスチック製品など'
        },
        nonBurnable: {
          weeks: [2, 4],
          day: 3,
          name: '燃やせないごみ',
          nameEn: 'Non-burnable',
          icon: '🗑️',
          color: '#4ECDC4',
          bgColor: '#E0F7F5',
          description: '金属類、ガラス、陶器など'
        },
        sprayCans: {
          days: [2, 5],
          name: 'スプレー缶類',
          nameEn: 'Spray Cans',
          icon: '🥫',
          color: '#95E1D3',
          bgColor: '#E8F8F5',
          description: '別袋に入れて出してください',
          separate: true
        },
        heatStick: {
          weeks: [2, 4],
          day: 3,
          name: '加熱式たばこ・ライター',
          nameEn: 'Heated Tobacco/Lighters',
          icon: '🔦',
          color: '#F38181',
          bgColor: '#FFE8E8',
          description: '別袋に入れて出してください',
          separate: true
        },
        large: {
          days: [5],
          name: '大型ごみ',
          nameEn: 'Large Items',
          icon: '📦',
          color: '#AA96DA',
          bgColor: '#F0EBFF',
          description: '要予約（2日前16:30まで）',
          requiresReservation: true
        }
      }
    },
    'kita-2': {
      name: '北区-❷',
      nameEn: 'Kita-ku District No.2',
      areas: ['北区の一部地域（例）'],
      phone: {
        collection: '281-8153',
        office: '772-5353',
        business: '211-2916'
      },
      schedule: {
        burnable: {
          days: [1, 4],
          name: '燃やせるごみ',
          nameEn: 'Burnable',
          icon: '🔥',
          color: '#FF6B6B',
          bgColor: '#FFE5E5',
          description: '生ごみ、紙くず、プラスチック製品など'
        },
        nonBurnable: {
          weeks: [1, 3],
          day: 4,
          name: '燃やせないごみ',
          nameEn: 'Non-burnable',
          icon: '🗑️',
          color: '#4ECDC4',
          bgColor: '#E0F7F5',
          description: '金属類、ガラス、陶器など'
        },
        sprayCans: {
          days: [1, 4],
          name: 'スプレー缶類',
          nameEn: 'Spray Cans',
          icon: '🥫',
          color: '#95E1D3',
          bgColor: '#E8F8F5',
          description: '別袋に入れて出してください',
          separate: true
        },
        heatStick: {
          weeks: [1, 3],
          day: 4,
          name: '加熱式たばこ・ライター',
          nameEn: 'Heated Tobacco/Lighters',
          icon: '🔦',
          color: '#F38181',
          bgColor: '#FFE8E8',
          description: '別袋に入れて出してください',
          separate: true
        },
        large: {
          days: [5],
          name: '大型ごみ',
          nameEn: 'Large Items',
          icon: '📦',
          color: '#AA96DA',
          bgColor: '#F0EBFF',
          description: '要予約（2日前16:30まで）',
          requiresReservation: true
        }
      }
    }
  };

  const currentRegion = regionSchedules[selectedRegion];
  const garbageSchedule = currentRegion.schedule;

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  // 通知権限の確認と要求
  const requestNotificationPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      setNotificationPermission(permission);
      if (permission === 'granted') {
        setNotifications(true);
        localStorage.setItem('notifications', 'true');
        scheduleNotifications();
      }
    }
  };

  // 通知のスケジューリング
  const scheduleNotifications = () => {
    if (!notifications || notificationPermission !== 'granted') return;

    // 毎日指定時刻にチェック
    const [hour, minute] = notificationTime.split(':').map(Number);
    const now = new Date();
    const scheduledTime = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, minute);
    
    if (scheduledTime < now) {
      scheduledTime.setDate(scheduledTime.getDate() + 1);
    }

    const timeUntilNotification = scheduledTime - now;

    setTimeout(() => {
      checkAndSendNotification();
      setInterval(checkAndSendNotification, 24 * 60 * 60 * 1000); // 24時間ごと
    }, timeUntilNotification);
  };

  // 通知を送信
  const checkAndSendNotification = () => {
    const today = new Date();
    const todayGarbage = getGarbageForDate(today);
    
    if (todayGarbage.length > 0) {
      const garbageNames = todayGarbage.map(g => g.name).join('、');
      new Notification('ごみ収集のお知らせ', {
        body: `今日は${garbageNames}の収集日です`,
        icon: '🗑️',
        badge: '🗑️',
        tag: 'garbage-reminder',
        requireInteraction: false
      });
    }
  };

  // テスト通知を送信
  const sendTestNotification = () => {
    if (notificationPermission === 'granted') {
      new Notification('テスト通知', {
        body: 'この時刻に毎日通知が届きます',
        icon: '🔔',
        tag: 'test-notification'
      });
    }
  };

  useEffect(() => {
    localStorage.setItem('notifications', JSON.stringify(notifications));
    if (notifications && notificationPermission === 'granted') {
      scheduleNotifications();
    }
  }, [notifications, notificationTime]);

  useEffect(() => {
    localStorage.setItem('selectedRegion', selectedRegion);
  }, [selectedRegion]);

  useEffect(() => {
    localStorage.setItem('notificationTime', notificationTime);
  }, [notificationTime]);

  // 日付が第何週かを計算
  const getWeekOfMonth = (date) => {
    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
    const firstDayOfWeek = firstDay.getDay();
    const offsetDate = date.getDate() + firstDayOfWeek - 1;
    return Math.ceil(offsetDate / 7);
  };

  // 指定日のごみ収集予定を取得
  const getGarbageForDate = (date) => {
    const dayOfWeek = date.getDay();
    const weekOfMonth = getWeekOfMonth(date);
    const garbage = [];

    Object.entries(garbageSchedule).forEach(([key, item]) => {
      if (item.days && item.days.includes(dayOfWeek)) {
        garbage.push({ ...item, type: key });
      }
      if (item.day === dayOfWeek && item.weeks && item.weeks.includes(weekOfMonth)) {
        garbage.push({ ...item, type: key });
      }
    });

    return garbage;
  };

  // 今日と明日の収集予定
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  const todayGarbage = getGarbageForDate(today);
  const tomorrowGarbage = getGarbageForDate(tomorrow);

  // カレンダー用：今月のデータ生成
  const generateMonthCalendar = () => {
    const year = currentTime.getFullYear();
    const month = currentTime.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const days = [];

    for (let i = 0; i < firstDay.getDay(); i++) {
      days.push(null);
    }

    for (let i = 1; i <= lastDay.getDate(); i++) {
      const date = new Date(year, month, i);
      days.push({
        date: i,
        fullDate: date,
        garbage: getGarbageForDate(date),
        isToday: date.toDateString() === today.toDateString()
      });
    }

    return days;
  };

  const calendarDays = generateMonthCalendar();
  const weekDays = ['日', '月', '火', '水', '木', '金', '土'];

  // 次回収集日を計算
  const getNextCollection = (type) => {
    const schedule = garbageSchedule[type];
    let checkDate = new Date(today);
    
    for (let i = 0; i < 30; i++) {
      checkDate.setDate(checkDate.getDate() + 1);
      const dayOfWeek = checkDate.getDay();
      const weekOfMonth = getWeekOfMonth(checkDate);
      
      if (schedule.days && schedule.days.includes(dayOfWeek)) {
        return checkDate;
      }
      if (schedule.day === dayOfWeek && schedule.weeks && schedule.weeks.includes(weekOfMonth)) {
        return checkDate;
      }
    }
    return null;
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: '"M PLUS Rounded 1c", "Noto Sans JP", sans-serif',
      padding: '0',
      margin: '0'
    }}>
      {/* ヘッダー */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        padding: '20px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        animation: 'slideDown 0.5s ease-out'
      }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Trash2 size={32} style={{ color: '#667eea' }} />
              <div>
                <h1 style={{ 
                  margin: 0, 
                  fontSize: '24px', 
                  fontWeight: '800',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>
                  ごみ収集カレンダー
                </h1>
                <div style={{ 
                  margin: '4px 0 0 0', 
                  fontSize: '12px', 
                  color: '#666',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}>
                  <MapPin size={14} />
                  {currentRegion.name}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => setShowSettings(true)}
                style={{
                  background: '#f0f0f0',
                  border: 'none',
                  borderRadius: '50%',
                  width: '48px',
                  height: '48px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                <Settings size={24} color="#666" />
              </button>
              <button
                onClick={() => {
                  if (!notifications && notificationPermission !== 'granted') {
                    requestNotificationPermission();
                  } else {
                    setNotifications(!notifications);
                  }
                }}
                style={{
                  background: notifications ? '#667eea' : '#e0e0e0',
                  border: 'none',
                  borderRadius: '50%',
                  width: '48px',
                  height: '48px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: notifications ? '0 4px 12px rgba(102, 126, 234, 0.4)' : 'none'
                }}
              >
                <Bell size={24} color={notifications ? 'white' : '#999'} />
              </button>
            </div>
          </div>
          
          <div style={{ 
            fontSize: '14px', 
            color: '#666', 
            marginTop: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <Clock size={16} />
            {currentTime.toLocaleString('ja-JP', { 
              month: 'long', 
              day: 'numeric',
              weekday: 'short',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </div>
        </div>
      </div>

      {/* 設定モーダル */}
      {showSettings && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          animation: 'fadeIn 0.3s ease-out'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '32px',
            maxWidth: '500px',
            width: '90%',
            maxHeight: '80vh',
            overflow: 'auto',
            animation: 'slideUp 0.3s ease-out',
            position: 'relative'
          }}>
            <button
              onClick={() => setShowSettings(false)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '8px'
              }}
            >
              <X size={24} color="#666" />
            </button>

            <h2 style={{
              margin: '0 0 24px 0',
              fontSize: '24px',
              fontWeight: '700',
              color: '#333'
            }}>
              設定
            </h2>

            {/* 地域選択 */}
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{
                fontSize: '16px',
                fontWeight: '700',
                color: '#333',
                marginBottom: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <MapPin size={20} />
                お住まいの地域
              </h3>
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '12px',
                  border: '2px solid #e0e0e0',
                  fontSize: '14px',
                  cursor: 'pointer',
                  background: 'white'
                }}
              >
                {Object.entries(regionSchedules).map(([key, region]) => (
                  <option key={key} value={key}>
                    {region.name} - {region.areas[0]}
                  </option>
                ))}
              </select>
            </div>

            {/* 通知設定 */}
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{
                fontSize: '16px',
                fontWeight: '700',
                color: '#333',
                marginBottom: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <Bell size={20} />
                通知設定
              </h3>

              {notificationPermission === 'denied' && (
                <div style={{
                  background: '#FFE5E5',
                  padding: '16px',
                  borderRadius: '12px',
                  marginBottom: '16px',
                  fontSize: '13px',
                  color: '#FF6B6B'
                }}>
                  ⚠️ 通知がブロックされています。ブラウザの設定から通知を許可してください。
                </div>
              )}

              {notificationPermission === 'default' && (
                <div style={{
                  background: '#E8F8F5',
                  padding: '16px',
                  borderRadius: '12px',
                  marginBottom: '16px',
                  fontSize: '13px',
                  color: '#4ECDC4'
                }}>
                  ℹ️ 通知を有効にするには、通知アイコンをタップして権限を許可してください。
                </div>
              )}

              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#666',
                  marginBottom: '8px'
                }}>
                  通知時刻
                </label>
                <input
                  type="time"
                  value={notificationTime}
                  onChange={(e) => setNotificationTime(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '12px',
                    border: '2px solid #e0e0e0',
                    fontSize: '14px'
                  }}
                  disabled={notificationPermission !== 'granted'}
                />
              </div>

              {notificationPermission === 'granted' && (
                <button
                  onClick={sendTestNotification}
                  style={{
                    width: '100%',
                    padding: '12px',
                    background: '#667eea',
                    color: 'white',
                    border: 'none',
                    borderRadius: '12px',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => e.target.style.background = '#5568d3'}
                  onMouseLeave={(e) => e.target.style.background = '#667eea'}
                >
                  テスト通知を送信
                </button>
              )}
            </div>

            {/* 対象地域情報 */}
            <div style={{
              background: '#f8f9fa',
              padding: '16px',
              borderRadius: '12px'
            }}>
              <h4 style={{
                fontSize: '14px',
                fontWeight: '700',
                color: '#333',
                marginBottom: '8px'
              }}>
                対象地域
              </h4>
              <div style={{ fontSize: '12px', color: '#666', lineHeight: '1.6' }}>
                {currentRegion.areas.map((area, index) => (
                  <div key={index}>• {area}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* メインコンテンツ */}
      <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
        {/* タブナビゲーション */}
        <div style={{
          display: 'flex',
          gap: '12px',
          marginBottom: '24px',
          background: 'rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(10px)',
          padding: '8px',
          borderRadius: '16px',
          animation: 'fadeIn 0.5s ease-out 0.2s both'
        }}>
          {[
            { id: 'today', label: '今日・明日', icon: AlertCircle },
            { id: 'calendar', label: 'カレンダー', icon: Calendar },
            { id: 'list', label: '一覧', icon: CheckCircle }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedView(tab.id)}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: selectedView === tab.id ? 'white' : 'transparent',
                  border: 'none',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  fontWeight: selectedView === tab.id ? '700' : '500',
                  color: selectedView === tab.id ? '#667eea' : 'white',
                  transition: 'all 0.3s ease',
                  boxShadow: selectedView === tab.id ? '0 4px 12px rgba(0,0,0,0.1)' : 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  fontSize: '14px'
                }}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 今日・明日ビュー */}
        {selectedView === 'today' && (
          <div style={{ animation: 'fadeIn 0.4s ease-out' }}>
            {/* 今日の収集 */}
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '24px',
              marginBottom: '20px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
              animation: 'slideUp 0.5s ease-out 0.3s both'
            }}>
              <h2 style={{
                margin: '0 0 16px 0',
                fontSize: '20px',
                fontWeight: '700',
                color: '#333',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <span style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#FF6B6B',
                  display: 'inline-block',
                  animation: 'pulse 2s infinite'
                }}></span>
                今日の収集
              </h2>
              
              {todayGarbage.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {todayGarbage.map((item, index) => (
                    <div
                      key={index}
                      style={{
                        background: item.bgColor,
                        padding: '16px',
                        borderRadius: '12px',
                        borderLeft: `4px solid ${item.color}`,
                        animation: `slideUp 0.4s ease-out ${0.1 * index}s both`
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontSize: '32px' }}>{item.icon}</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: '700', fontSize: '16px', color: '#333' }}>
                            {item.name}
                          </div>
                          <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                            {item.description}
                          </div>
                          {item.separate && (
                            <div style={{
                              fontSize: '11px',
                              color: item.color,
                              marginTop: '6px',
                              fontWeight: '600'
                            }}>
                              ⚠️ 別袋で出してください
                            </div>
                          )}
                          {item.requiresReservation && (
                            <div style={{
                              fontSize: '11px',
                              color: item.color,
                              marginTop: '6px',
                              fontWeight: '600'
                            }}>
                              📞 事前予約が必要です
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{
                  textAlign: 'center',
                  padding: '32px',
                  color: '#999',
                  fontSize: '14px'
                }}>
                  <div style={{ fontSize: '48px', marginBottom: '12px' }}>😌</div>
                  今日の収集はありません
                </div>
              )}
            </div>

            {/* 明日の収集 */}
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '24px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
              animation: 'slideUp 0.5s ease-out 0.4s both'
            }}>
              <h2 style={{
                margin: '0 0 16px 0',
                fontSize: '20px',
                fontWeight: '700',
                color: '#333',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <span style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#4ECDC4',
                  display: 'inline-block'
                }}></span>
                明日の収集
              </h2>
              
              {tomorrowGarbage.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {tomorrowGarbage.map((item, index) => (
                    <div
                      key={index}
                      style={{
                        background: item.bgColor,
                        padding: '16px',
                        borderRadius: '12px',
                        borderLeft: `4px solid ${item.color}`,
                        opacity: 0.85
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontSize: '32px' }}>{item.icon}</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: '700', fontSize: '16px', color: '#333' }}>
                            {item.name}
                          </div>
                          <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                            {item.description}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{
                  textAlign: 'center',
                  padding: '32px',
                  color: '#999',
                  fontSize: '14px'
                }}>
                  <div style={{ fontSize: '48px', marginBottom: '12px' }}>✨</div>
                  明日の収集はありません
                </div>
              )}
            </div>
          </div>
        )}

        {/* カレンダービュー */}
        {selectedView === 'calendar' && (
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '24px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
            animation: 'fadeIn 0.4s ease-out'
          }}>
            <h2 style={{
              margin: '0 0 20px 0',
              fontSize: '20px',
              fontWeight: '700',
              color: '#333',
              textAlign: 'center'
            }}>
              {currentTime.getFullYear()}年{currentTime.getMonth() + 1}月
            </h2>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)',
              gap: '8px',
              marginBottom: '12px'
            }}>
              {weekDays.map((day, index) => (
                <div
                  key={index}
                  style={{
                    textAlign: 'center',
                    fontSize: '12px',
                    fontWeight: '700',
                    color: index === 0 ? '#FF6B6B' : index === 6 ? '#4ECDC4' : '#999',
                    padding: '8px 0'
                  }}
                >
                  {day}
                </div>
              ))}
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)',
              gap: '8px'
            }}>
              {calendarDays.map((day, index) => (
                <div
                  key={index}
                  style={{
                    aspectRatio: '1',
                    background: day ? (day.isToday ? '#667eea' : '#f8f9fa') : 'transparent',
                    borderRadius: '12px',
                    padding: '6px',
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    color: day?.isToday ? 'white' : '#333',
                    fontWeight: day?.isToday ? '700' : '500',
                    fontSize: '14px',
                    boxShadow: day?.isToday ? '0 4px 12px rgba(102, 126, 234, 0.4)' : 'none',
                    transition: 'all 0.3s ease',
                    cursor: day ? 'pointer' : 'default'
                  }}
                  onMouseEnter={(e) => {
                    if (day && !day.isToday) {
                      e.currentTarget.style.background = '#e9ecef';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (day && !day.isToday) {
                      e.currentTarget.style.background = '#f8f9fa';
                    }
                  }}
                >
                  {day && (
                    <>
                      <div style={{ marginBottom: '4px' }}>{day.date}</div>
                      <div style={{
                        display: 'flex',
                        gap: '2px',
                        flexWrap: 'wrap',
                        justifyContent: 'center'
                      }}>
                        {day.garbage.slice(0, 3).map((item, i) => (
                          <div
                            key={i}
                            style={{
                              width: '6px',
                              height: '6px',
                              borderRadius: '50%',
                              background: day.isToday ? 'white' : item.color
                            }}
                            title={item.name}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>

            <div style={{
              marginTop: '24px',
              padding: '16px',
              background: '#f8f9fa',
              borderRadius: '12px'
            }}>
              <div style={{
                fontSize: '12px',
                fontWeight: '700',
                color: '#666',
                marginBottom: '12px'
              }}>
                凡例
              </div>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '8px'
              }}>
                {Object.entries(garbageSchedule).map(([key, item]) => (
                  <div
                    key={key}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '11px'
                    }}
                  >
                    <div style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      background: item.color,
                      flexShrink: 0
                    }} />
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 一覧ビュー */}
        {selectedView === 'list' && (
          <div style={{ animation: 'fadeIn 0.4s ease-out' }}>
            {Object.entries(garbageSchedule).map(([key, item], index) => {
              const nextDate = getNextCollection(key);
              const daysUntil = nextDate ? Math.ceil((nextDate - today) / (1000 * 60 * 60 * 24)) : null;
              
              return (
                <div
                  key={key}
                  style={{
                    background: 'white',
                    borderRadius: '20px',
                    padding: '24px',
                    marginBottom: '16px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                    animation: `slideUp 0.4s ease-out ${0.1 * index}s both`
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                    <div style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '16px',
                      background: item.bgColor,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '32px',
                      flexShrink: 0
                    }}>
                      {item.icon}
                    </div>
                    
                    <div style={{ flex: 1 }}>
                      <div style={{
                        fontWeight: '700',
                        fontSize: '18px',
                        color: '#333',
                        marginBottom: '8px'
                      }}>
                        {item.name}
                      </div>
                      
                      <div style={{
                        fontSize: '13px',
                        color: '#666',
                        marginBottom: '12px'
                      }}>
                        {item.description}
                      </div>

                      <div style={{
                        background: item.bgColor,
                        padding: '12px',
                        borderRadius: '8px',
                        fontSize: '13px'
                      }}>
                        <div style={{ fontWeight: '600', color: item.color, marginBottom: '6px' }}>
                          📅 収集日
                        </div>
                        <div style={{ color: '#666' }}>
                          {item.days && `毎週${item.days.map(d => weekDays[d]).join('・')}曜日`}
                          {item.weeks && item.day !== undefined && 
                            `第${item.weeks.join('・')}${weekDays[item.day]}曜日`}
                        </div>
                        {nextDate && (
                          <div style={{
                            marginTop: '8px',
                            padding: '8px',
                            background: 'white',
                            borderRadius: '6px',
                            fontWeight: '600',
                            color: item.color
                          }}>
                            次回: {nextDate.getMonth() + 1}月{nextDate.getDate()}日
                            ({weekDays[nextDate.getDay()]})
                            {daysUntil !== null && ` - あと${daysUntil}日`}
                          </div>
                        )}
                      </div>

                      {(item.separate || item.requiresReservation) && (
                        <div style={{
                          marginTop: '12px',
                          padding: '12px',
                          background: '#FFF4E6',
                          borderRadius: '8px',
                          fontSize: '12px',
                          color: '#E67E22',
                          fontWeight: '600'
                        }}>
                          {item.separate && '⚠️ 別袋に入れて出してください'}
                          {item.requiresReservation && '📞 事前予約が必要です（2日前16:30まで）'}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '24px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
              animation: 'slideUp 0.4s ease-out 0.5s both'
            }}>
              <h3 style={{
                margin: '0 0 16px 0',
                fontSize: '16px',
                fontWeight: '700',
                color: '#333'
              }}>
                📞 お問い合わせ
              </h3>
              <div style={{ fontSize: '13px', color: '#666', lineHeight: '1.8' }}>
                <div style={{ marginBottom: '8px' }}>
                  <strong>大型ごみ収集センター</strong><br />
                  TEL: {currentRegion.phone.collection}（9:00～16:30 ※日曜・年末年始除く）
                </div>
                <div style={{ marginBottom: '8px' }}>
                  <strong>清掃事務所</strong><br />
                  TEL: {currentRegion.phone.office}
                </div>
                <div>
                  <strong>業務課</strong><br />
                  TEL: {currentRegion.phone.business}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 通知バナー */}
      {notifications && (todayGarbage.length > 0 || tomorrowGarbage.length > 0) && (
        <div style={{
          position: 'fixed',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '16px 24px',
          borderRadius: '16px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          fontSize: '14px',
          fontWeight: '600',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          maxWidth: '90%',
          animation: 'slideUp 0.5s ease-out',
          zIndex: 1000
        }}>
          <Bell size={20} />
          <span>
            {todayGarbage.length > 0 && `今日は${todayGarbage.map(g => g.name).join('、')}の収集日です`}
            {todayGarbage.length === 0 && tomorrowGarbage.length > 0 && 
              `明日は${tomorrowGarbage.map(g => g.name).join('、')}の収集日です`}
          </span>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@400;500;700;800&family=Noto+Sans+JP:wght@400;500;700&display=swap');
        
        @keyframes slideDown {
          from {
            transform: translateY(-20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        @keyframes slideUp {
          from {
            transform: translateY(20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.2);
          }
        }
        
        * {
          box-sizing: border-box;
        }
        
        body {
          margin: 0;
          padding: 0;
        }
      `}</style>
    </div>
  );
};

export default GarbageReminderApp;