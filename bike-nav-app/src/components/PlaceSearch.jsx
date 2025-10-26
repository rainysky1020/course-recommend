import { useState } from 'react';

const PlaceSearch = ({ label, onPlaceSelect }) => {
  const [keyword, setKeyword] = useState('');
  const [places, setPlaces] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = () => {
    if (!keyword.trim() || !window.kakao) return;

    setIsSearching(true);
    const ps = new window.kakao.maps.services.Places();

    ps.keywordSearch(keyword, (data, status) => {
      if (status === window.kakao.maps.services.Status.OK) {
        setPlaces(data.slice(0, 5)); // 상위 5개만 표시
      } else {
        setPlaces([]);
      }
      setIsSearching(false);
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleSelectPlace = (place) => {
    setKeyword(place.place_name);
    setPlaces([]);
    onPlaceSelect({
      name: place.place_name,
      address: place.address_name,
      lat: parseFloat(place.y),
      lng: parseFloat(place.x)
    });
  };

  return (
    <div style={{ marginBottom: '10px' }}>
      <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333' }}>
        {label}
      </label>
      <div style={{ display: 'flex', gap: '5px' }}>
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="장소를 검색하세요"
          style={{
            flex: 1,
            padding: '10px',
            border: '2px solid #ddd',
            borderRadius: '4px',
            fontSize: '14px'
          }}
        />
        <button
          onClick={handleSearch}
          disabled={isSearching}
          style={{
            padding: '10px 20px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          {isSearching ? '검색 중...' : '검색'}
        </button>
      </div>
      {places.length > 0 && (
        <ul style={{
          listStyle: 'none',
          padding: 0,
          margin: '5px 0 0 0',
          border: '1px solid #ddd',
          borderRadius: '4px',
          maxHeight: '200px',
          overflowY: 'auto',
          backgroundColor: 'white'
        }}>
          {places.map((place, index) => (
            <li
              key={index}
              onClick={() => handleSelectPlace(place)}
              style={{
                padding: '10px',
                cursor: 'pointer',
                borderBottom: index < places.length - 1 ? '1px solid #eee' : 'none'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#f5f5f5'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'white'}
            >
              <div style={{ fontWeight: 'bold', marginBottom: '3px' }}>{place.place_name}</div>
              <div style={{ fontSize: '12px', color: '#666' }}>{place.address_name}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PlaceSearch;
