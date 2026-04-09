import { Link, useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react'
import api from '../api/api';

const ProductInfo = () => {

    const { id } = useParams(); // URL에서 상품 ID를 추출
    const [product, setProduct] = useState(null); // 상품 정보를 저장할 상태
    const navigate = useNavigate(); // 페이지 이동을 위한 navigate 함수

    useEffect(() => {   
        // api 서버에서 상품 상세 정보를 가져오는 함수
        api.get(`/products/${id}`)
            .then(response => {         
                setProduct(response.data); // 가져온 상품 정보를 상태에 저장
            })
            .catch(error => {
                console.error('상품 상세 정보를 가져오는 중 오류 발생:', error);
            });
    }, [id]); // id가 변경될 때마다 실행    




    return (
        <div>
            <h2>상품 상세 정보</h2>
            {product ? (
                <div className='pro_area'>
                    <p><strong>- 상품명 :</strong> {product.product_name}</p>
                    <p><strong>- 가격 :</strong> {product.price}원</p>
                    <p><strong>- 등록일 :</strong> {product.created_at}</p>
                </div>
            ) : (
                <p>상품 정보를 불러오는 중...</p>
            )}
            <button className='btn' onClick={() => navigate('/products')}>목록</button>
            <button className='btn btn_update' onClick={() => navigate(`/products/update/${id}`)}>수정</button>
            <button className='btn btn_delete' onClick={() => {
                if(window.confirm('정말로 삭제하시겠습니까?')) {    
                api.delete(`/products/${id}`)
                    .then(() => {
                        alert('상품이 성공적으로 삭제되었습니다.'); // 삭제 성공 메시지 표시    
                        navigate('/products'); // 상품 목록 페이지로 이동
                    })
                    .catch(error => {
                        console.error('상품 삭제 중 오류 발생:', error);
                        alert('상품 삭제 중 오류가 발생했습니다.'); // 오류 메시지 표시
                    })
                }   
            }}>삭제</button>
        </div>
    )
}

export default ProductInfo