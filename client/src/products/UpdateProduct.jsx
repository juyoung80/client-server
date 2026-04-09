import { useEffect, useState } from 'react';
import api from '../api/api';
import { useNavigate, useParams } from 'react-router-dom';

const UpdateProduct = () => {
    const { id } = useParams(); // URL에서 상품 ID를 추출
    const [formData, setFormData] = useState({
        productName: '',
        price: ''
    });
    const { productName, price } = formData;
    const navigate = useNavigate(); // 페이지 이동을 위한 navigate 함수

    useEffect(() => {
        // api 서버에서 상품 상세 정보를 가져오는 함수
        api.get(`/products/${id}`)
            .then(response => {
                const product = response.data;
                setFormData({
                    productName: product.product_name,
                    price: product.price
                }); // 가져온 상품 정보를 폼 데이터 상태에 저장
            })
            .catch(error => {
                console.error('상품 상세 정보를 가져오는 중 오류 발생:', error);
            }); 
    }, [id]); // id가 변경될 때마다 실행

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault()
        // api 서버에 상품 수정 요청 보내는 함수
        api.put(`/products/${id}`, formData)
            .then(() => {
                alert('상품이 성공적으로 수정되었습니다.'); // 수정 성공 메시지 표시
                navigate(`/products/${id}`); // 수정 후 상품 상세 페이지로 이동
            })
            .catch(error => {
                console.error('상품 수정 중 오류 발생:', error);
                alert('상품 수정 중 오류가 발생했습니다.'); // 오류 메시지 표시
            });
    };

    return (
        <div>   
            <h2>상품 수정</h2>
            <form onSubmit={handleSubmit}>
                <div className='pro_area'>
                    <div>
                        <label htmlFor="productName">- 상품명 :</label>
                        <input 
                            type="text" 
                            name="productName" 
                            value={productName}
                            onChange={handleInputChange}
                            required 
                        />
                    </div>
                    <div>
                        <label htmlFor="price">- 가격 :</label>
                        <input 
                            type="number" 
                            name="price" 
                            value={price}
                            onChange={handleInputChange}
                            required 
                        />
                    </div>
                </div>
                <button className='btn btn_update' type="submit">수정</button>
                <button className='btn btn_cancel' type="button" onClick={() => navigate('/products/')}>취소</button>
            </form>
        </div>
    )
} 

export default UpdateProduct