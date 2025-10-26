import { useEffect, useRef } from 'react';

const KakaoMap = ({ onMapLoad }) => {
  const mapContainer = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    if (window.kakao && window.kakao.maps) {
      const options = {
        center: new window.kakao.maps.LatLng(37.5665, 126.9780), // 서울 중심
        level: 5
      };

      const map = new window.kakao.maps.Map(mapContainer.current, options);
      mapRef.current = map;

      if (onMapLoad) {
        onMapLoad(map);
      }
    }
  }, [onMapLoad]);

  return (
    <div
      ref={mapContainer}
      style={{
        width: '100%',
        height: '600px',
        borderRadius: '8px',
        overflow: 'hidden'
      }}
    />
  );
};

export default KakaoMap;
