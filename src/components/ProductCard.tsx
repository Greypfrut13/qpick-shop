import React from "react";
import styled from "styled-components";
import { Product } from "../types";
import { useCart } from "../context/CartContext";

const CardContainer = styled.article`
    width: 350px;
    height: 407px;
    padding: 15px 20px 26px;
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: #fff;
    border-radius: 16px;
    transition: transform 0.2s, box-shadow 0.2s;
    
    &:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
    }
`;

const ImageContainer = styled.div`
    width: 100%;
    height: 237px;
    display: flex;
    justify-content: center;
    align-items: center;
`;

const ProductImage = styled.img`
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    object-position: center;
`;

const InfoContainer = styled.div`
    width: 100%;
    margin-top: auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto auto;
    align-items: stretch;
    gap: 5px;
`;

const ProductTitle = styled.h4`
    justify-self: start;
    align-self: start;
    font-size: 17px;
    font-weight: 600;
    color: #101010;
`;

const PriceContainer = styled.div`
    justify-self: end;
    align-self: start;
    text-align: right;
`;

const CurrentPrice = styled.p`
    font-size: 17px;
    font-weight: 600;
    color: #FFA542;
`;

const OldPrice = styled.p`
    font-size: 13px;
    font-weight: 600;
    color: #FFCE7F;
    text-decoration: line-through;
`;

const RatingContainer = styled.div`
    justify-self: start;
    align-self: end;
    display: flex;
    align-items: center;
    gap: 10px;
`;

const RatingNumber = styled.span`
    font-size: 17px;
    font-weight: 600;
    color: #838383;
`;

const BuyButton = styled.button`
    justify-self: end;
    align-self: end;
    font-size: 17px;
    font-weight: 600;
    color: #000;
    padding: 5px 15px;
    border-radius: 5px;
    transition: all 0.2s;
    
    &:hover {
        background-color: #FFA542;
        color: white;
    }
`;

interface ProductCardProps {
    product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const { addToCart } = useCart();

    const handleBuyClick = () => {
        addToCart(product);
    };

    return (
        <CardContainer>
            <ImageContainer>
                <ProductImage 
                    src={product.imageUrl} 
                    alt={product.name}
                    onError={(e) => {
                        // Если изображение не загрузилось
                        e.currentTarget.src = '/images/placeholder.png';
                    }}
                />
            </ImageContainer>
            
            <InfoContainer>
                <ProductTitle>{product.name}</ProductTitle>
                
                <PriceContainer>
                    <CurrentPrice>{product.price.toLocaleString('ru-RU')} ₽</CurrentPrice>
                    {product.oldPrice && (
                        <OldPrice>{product.oldPrice.toLocaleString('ru-RU')} ₽</OldPrice>
                    )}
                </PriceContainer>
                
                <RatingContainer>
                    <img src="/images/cards/star.svg" alt="Рейтинг" />
                    <RatingNumber>{product.rating}</RatingNumber>
                </RatingContainer>
                
                <BuyButton onClick={handleBuyClick}>
                    Купить
                </BuyButton>
            </InfoContainer>
        </CardContainer>
    );
};