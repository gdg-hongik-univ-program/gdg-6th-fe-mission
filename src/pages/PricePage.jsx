import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Item from '../components/Item';
import { priceSelectedData } from '../data/mockData';
import styles from './PricePage.module.css';

const PricePage = () => {
  // 입력값을 관리하기 위한 상태 (초기값은 mockData의 기준값 사용)
  const [minPrice, setMinPrice] = useState(priceSelectedData.low);
  const [maxPrice, setMaxPrice] = useState(priceSelectedData.high);

  const handleSearch = () => {
    console.log(`가격 검색: ${minPrice}원 ~ ${maxPrice}원`);
    // 실제 필터링 로직은 나중에 추가 가능합니다.
  };

  return (
    <div className={styles.container}>
      <Navbar />
      
      <main className={styles.content}>
        {/* 가격 입력 섹션 */}
        <div className={styles.filterSection}>
          <input 
            type="number" 
            className={styles.priceInput}
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder="최소 가격"
          />
          <input 
            type="number" 
            className={styles.priceInput}
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="최대 가격"
          />
          <button className={styles.searchButton} onClick={handleSearch}>
            검색
          </button>
        </div>

        {/* 결과 리스트 */}
        <div className={styles.itemList}>
          <p className={styles.resultCount}>내 구매 내역</p>
          {priceSelectedData.items.map((item) => (
            <Item key={item.id} item={item} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PricePage;