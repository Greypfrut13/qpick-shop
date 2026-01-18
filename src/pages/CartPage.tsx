import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { useCart } from '../context/CartContext';

// Стили для страницы корзины
const PageContainer = styled.main`
    padding: 20px 0;
    min-height: calc(100vh - 160px);
`;

const CartContainer = styled.div`
    max-width: 1110px;
    margin: 0 auto;
    padding: 0 15px;
`;

const Title = styled.h1`
    font-size: 20px;
    font-weight: 600;
    color: #1C1C27;
    margin-bottom: 30px;
`;

const EmptyCart = styled.div`
    text-align: center;
    padding: 50px 0;
    
    p {
        font-size: 18px;
        color: #838383;
        margin-bottom: 20px;
    }
`;

const BackButton = styled(Link)`
    display: inline-block;
    padding: 12px 30px;
    background-color: #FFA542;
    color: white;
    border-radius: 20px;
    font-weight: 600;
    text-decoration: none;
    
    &:hover {
        background-color: #FF7A00;
    }
`;

const CartItemsList = styled.ul`
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-bottom: 30px;
`;

const CartItemContainer = styled.li`
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: white;
    padding: 20px;
    border-radius: 30px;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
`;

const ItemInfo = styled.div`
    display: flex;
    align-items: center;
    gap: 20px;
`;

const ItemImage = styled.img`
    width: 146px;
    height: 136px;
    object-fit: contain;
`;

const ItemDetails = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

const ItemName = styled.h3`
    font-size: 17px;
    font-weight: 600;
    color: #1C1C27;
`;

const ItemPrice = styled.p`
    font-size: 15px;
    font-weight: 600;
    color: #FFA542;
`;

const QuantityControls = styled.div`
    display: flex;
    align-items: center;
    gap: 25px;
`;

const QuantityButton = styled.button`
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: #FFCE7F;
    color: white;
    font-size: 20px;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
    
    &:hover {
        background: #FFA542;
    }
`;

const QuantityDisplay = styled.span`
    font-size: 17px;
    font-weight: 600;
    min-width: 30px;
    text-align: center;
`;

const RemoveButton = styled.button`
    color: #DF6464;
    font-size: 17px;
    font-weight: 500;
    
    &:hover {
        color: #FF0000;
        text-decoration: underline;
    }
`;

const CartSummary = styled.div`
    background: white;
    border-radius: 30px;
    padding: 22px;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
    margin-left: auto;
    width: 350px;
`;

const SummaryRow = styled.div`
    display: flex;
    justify-content: space-between;
    margin-bottom: 15px;
`;

const SummaryLabel = styled.span`
    font-size: 15px;
    font-weight: 600;
    color: #000;
`;

const SummaryValue = styled.span`
    font-size: 15px;
    font-weight: 600;
    color: #000;
`;

const TotalRow = styled(SummaryRow)`
    margin-top: 25px;
    margin-bottom: 0;
`;

const TotalLabel = styled(SummaryLabel)`
    font-size: 17px;
`;

const TotalValue = styled(SummaryValue)`
    font-size: 17px;
    color: #FFA542;
`;

const CheckoutButton = styled.button`
    width: 100%;
    padding: 22px;
    background: #101010;
    color: white;
    border-radius: 20px;
    font-size: 17px;
    font-weight: 600;
    margin-top: 30px;
    
    &:hover {
        background: #FFA542;
    }
`;

const Divider = styled.hr`
    border: none;
    border-top: 1px dashed #DFDFDF;
    margin: 20px 0;
`;

export const CartPage: React.FC = () => {
    const { cartItems, removeFromCart, upgradeQuantity, totalItems, totalPrice } = useCart();

    if (cartItems.length === 0) {
        return (
            <PageContainer>
                <CartContainer>
                    <Title>Корзина</Title>
                    <EmptyCart>
                        <p>Ваша корзина пуста</p>
                        <BackButton to="/">Вернуться к покупкам</BackButton>
                    </EmptyCart>
                </CartContainer>
            </PageContainer>
        );
    }

    return (
        <PageContainer>
            <CartContainer>
                <Title>Корзина</Title>
                
                <div style={{ display: 'flex', gap: '30px' }}>
                    <div style={{ flex: 1 }}>
                        <CartItemsList>
                            {cartItems.map((item) => (
                                <CartItemContainer key={item.id}>
                                    <ItemInfo>
                                        <ItemImage 
                                            src={item.imageUrl} 
                                            alt={item.name}
                                            onError={(e) => {
                                                e.currentTarget.src = '/images/placeholder.png';
                                            }}
                                        />
                                        <ItemDetails>
                                            <ItemName>{item.name}</ItemName>
                                            <ItemPrice>{item.price.toLocaleString('ru-RU')} ₽</ItemPrice>
                                        </ItemDetails>
                                    </ItemInfo>
                                    
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '50px' }}>
                                        <QuantityControls>
                                            <QuantityButton 
                                                onClick={() => upgradeQuantity(item.id, item.quantity - 1)}
                                            >
                                                -
                                            </QuantityButton>
                                            <QuantityDisplay>{item.quantity}</QuantityDisplay>
                                            <QuantityButton 
                                                onClick={() => upgradeQuantity(item.id, item.quantity + 1)}
                                            >
                                                +
                                            </QuantityButton>
                                        </QuantityControls>
                                        
                                        <div style={{ textAlign: 'right' }}>
                                            <ItemPrice style={{ fontSize: '17px' }}>
                                                {(item.price * item.quantity).toLocaleString('ru-RU')} ₽
                                            </ItemPrice>
                                            <RemoveButton onClick={() => removeFromCart(item.id)}>
                                                Удалить
                                            </RemoveButton>
                                        </div>
                                    </div>
                                </CartItemContainer>
                            ))}
                        </CartItemsList>
                        
                        <BackButton to="/" style={{ alignSelf: 'flex-start' }}>
                            ← Назад к покупкам
                        </BackButton>
                    </div>
                    
                    <CartSummary>
                        <SummaryRow>
                            <SummaryLabel>Итого</SummaryLabel>
                            <SummaryValue>{totalItems} товар(а)</SummaryValue>
                        </SummaryRow>
                        <Divider />
                        <TotalRow>
                            <TotalLabel>К оплате</TotalLabel>
                            <TotalValue>{totalPrice.toLocaleString('ru-RU')} ₽</TotalValue>
                        </TotalRow>
                        <CheckoutButton>
                            Перейти к оформлению
                        </CheckoutButton>
                    </CartSummary>
                </div>
            </CartContainer>
        </PageContainer>
    );
};