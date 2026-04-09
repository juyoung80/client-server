
import { useEffect, useState } from 'react'
import api from '../api/api';
import { Link } from 'react-router-dom';
import dayjs from 'dayjs';


const ProductList = () => {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        // api 서버에서 상품 목록을 가져오는 함수
        api.get('/products')
            .then(response => {
                setProducts(response.data); // 가져온 상품 목록을 상태에 저장           
            })
            .catch(error => {
                console.error('상품 목록을 가져오는 중 오류 발생:', error);
            });
    }, []); // 빈 배열을 의존성으로 전달하여 컴포넌트가 처음 렌더링될 때만 실행 


    return (
        <div className="product-list">  
            <h2>상품목록</h2>
            <table>
                <thead>
                    <tr>    
                        <th>번호</th>
                        <th>상품명</th>
                        <th>가격</th>  
                        <th>등록일</th>    
                    </tr>
                </thead>
                <tbody>
                    {products.map(product => (
                        <tr key={product.id}>
                            <td>{product.id}</td>   
                            <td>
                                <Link to={`/products/${product.id}`}>
                                    {product.product_name}
                                </Link>
                                </td>
                            <td>{product.price}원</td>
                            <td>{dayjs(product.created_at).format('YYYY-MM-DD HH:mm:ss')}</td>
                        </tr>
                    ))}  
                                  
                </tbody>
            </table>

        </div>
    )
}   

export default ProductList
