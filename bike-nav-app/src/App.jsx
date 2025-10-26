import { useState, useRef } from 'react'
import KakaoMap from './components/KakaoMap'
import PlaceSearch from './components/PlaceSearch'
import './App.css'

function App() {
  const [map, setMap] = useState(null);
  const [start, setStart] = useState(null);
  const [end, setEnd] = useState(null);
  const [routeInfo, setRouteInfo] = useState(null);
  const markersRef = useRef([]);
  const polylineRef = useRef(null);

  const clearMarkers = () => {
    markersRef.current.forEach(marker => marker.setMap(null));
    markersRef.current = [];
    if (polylineRef.current) {
      polylineRef.current.setMap(null);
      polylineRef.current = null;
    }
  };

  const addMarker = (position, label) => {
    if (!map) return;

    const marker = new window.kakao.maps.Marker({
      position: new window.kakao.maps.LatLng(position.lat, position.lng),
      map: map
    });

    const infowindow = new window.kakao.maps.InfoWindow({
      content: `<div style="padding:5px;font-size:12px;">${label}</div>`
    });
    infowindow.open(map, marker);

    markersRef.current.push(marker);
  };

  const drawRoute = (start, end) => {
    if (!map) return;

    // 직선 경로 그리기 (실제 자전거 경로 API가 필요하면 별도 API 사용 필요)
    const linePath = [
      new window.kakao.maps.LatLng(start.lat, start.lng),
      new window.kakao.maps.LatLng(end.lat, end.lng)
    ];

    const polyline = new window.kakao.maps.Polyline({
      path: linePath,
      strokeWeight: 5,
      strokeColor: '#4CAF50',
      strokeOpacity: 0.7,
      strokeStyle: 'solid'
    });

    polyline.setMap(map);
    polylineRef.current = polyline;

    // 거리 계산
    const distance = calculateDistance(start.lat, start.lng, end.lat, end.lng);
    const duration = Math.round(distance / 15 * 60); // 자전거 평균 속도 15km/h

    setRouteInfo({
      distance: distance.toFixed(2),
      duration: duration
    });

    // 지도 범위 조정
    const bounds = new window.kakao.maps.LatLngBounds();
    bounds.extend(new window.kakao.maps.LatLng(start.lat, start.lng));
    bounds.extend(new window.kakao.maps.LatLng(end.lat, end.lng));
    map.setBounds(bounds);
  };

  const calculateDistance = (lat1, lng1, lat2, lng2) => {
    const R = 6371; // 지구 반지름 (km)
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const handleStartSelect = (place) => {
    setStart(place);
    clearMarkers();
    addMarker(place, '출발');
    if (end) {
      addMarker(end, '도착');
      drawRoute(place, end);
    } else {
      map.setCenter(new window.kakao.maps.LatLng(place.lat, place.lng));
    }
  };

  const handleEndSelect = (place) => {
    setEnd(place);
    if (start) {
      clearMarkers();
      addMarker(start, '출발');
      addMarker(place, '도착');
      drawRoute(start, place);
    } else {
      clearMarkers();
      addMarker(place, '도착');
      map.setCenter(new window.kakao.maps.LatLng(place.lat, place.lng));
    }
  };

  const handleReset = () => {
    setStart(null);
    setEnd(null);
    setRouteInfo(null);
    clearMarkers();
  };

  return (
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    }}>
      <h1 style={{
        textAlign: 'center',
        color: '#2c3e50',
        marginBottom: '30px',
        fontSize: '28px'
      }}>
        자전거 경로 네비게이션
      </h1>

      <div style={{
        backgroundColor: '#f8f9fa',
        padding: '20px',
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <PlaceSearch
          label="출발지"
          onPlaceSelect={handleStartSelect}
        />

        <PlaceSearch
          label="도착지"
          onPlaceSelect={handleEndSelect}
        />

        {routeInfo && (
          <div style={{
            marginTop: '15px',
            padding: '15px',
            backgroundColor: '#e8f5e9',
            borderRadius: '4px',
            border: '2px solid #4CAF50'
          }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#2e7d32' }}>경로 정보</h3>
            <div style={{ display: 'flex', gap: '20px' }}>
              <div>
                <strong>거리:</strong> {routeInfo.distance} km
              </div>
              <div>
                <strong>예상 시간:</strong> {routeInfo.duration}분
              </div>
            </div>
          </div>
        )}

        <button
          onClick={handleReset}
          style={{
            marginTop: '15px',
            padding: '10px 20px',
            backgroundColor: '#f44336',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            width: '100%'
          }}
        >
          초기화
        </button>
      </div>

      <KakaoMap onMapLoad={setMap} />

      <div style={{
        marginTop: '20px',
        padding: '15px',
        backgroundColor: '#fff3cd',
        borderRadius: '4px',
        fontSize: '14px'
      }}>
        <strong>안내:</strong> Kakao Map API 키를 설정해야 합니다.
        index.html 파일에서 YOUR_APP_KEY를 실제 키로 변경하세요.
        <br />
        <a
          href="https://developers.kakao.com/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: '#0066cc' }}
        >
          Kakao Developers에서 API 키 발급받기
        </a>
      </div>
    </div>
  )
}

export default App
