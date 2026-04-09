import { useState } from 'react'
import api from '../api/api';
import { useNavigate } from 'react-router-dom';

const AddProduct = () => {

    const [formData, setFormData] = useState({
        productName: '',
        price: ''
    })
    const { productName, price } = formData;
    const navigate = useNavigate(); // 페이지 이동을 위한 navigate 함수

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

// 폼 제출 처리 함수
    const handleSubmit = (e) => {
        e.preventDefault(); // 폼 제출 시 페이지 새로고침 방지
        // api 서버에 상품 등록 요청 보내는 함수
        api.post('/products', formData)
            .then(response => {
                alert('상품이 성공적으로 등록되었습니다.'); // 등록 성공 메시지 표시
                console.log('상품 등록 응답:', response.data); // 서버 응답 데이터 로그
                navigate('/products'); // 상품 목록 페이지로 이동
            })
            .catch(error => {
                console.error('상품 등록 중 오류 발생:', error);
                alert('상품 등록 중 오류가 발생했습니다.'); // 오류 메시지 표시
            });
    }

  return (
    <div>       
        <h2>상품 등록</h2>
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="productName">상품명:</label>
                <input 
                    type="text" 
                    name="productName" 
                    value={productName}
                    onChange={handleInputChange}
                    required 
                />
            </div>
            <div>
                <label htmlFor="price">가격:</label>
                <input 
                    type="number" 
                    name="price" 
                    value={price}
                    onChange={handleInputChange}
                    required 
                />
            </div>
            <button type="submit">등록</button>               

        </form>
    </div>
  )
}   

export default AddProduct