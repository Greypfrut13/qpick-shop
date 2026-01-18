import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

// Стили для Footer
const FooterContainer = styled.footer`
  margin-top: 20px;
  background: white;
  border-radius: 30px 30px 0 0;
`;

const FooterWrapper = styled.div`
  max-width: 1110px;
  margin: 0 auto;
  padding: 30px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 30px;
  }
`;

const FooterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const FooterTitle = styled.h3`
  font-size: 17px;
  font-weight: 600;
  margin-bottom: 10px;
  color: #101010;
`;

const FooterLink = styled(Link)`
  font-size: 17px;
  font-weight: 400;
  color: #000;
  
  &:hover {
    color: #FFA542;
  }
`;

const LanguageSwitcher = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 35px;
`;

const LanguageButton = styled.button<{ $active: boolean }>`
  font-size: 15px;
  font-weight: ${props => props.$active ? '700' : '500'};
  color: ${props => props.$active ? '#FFA542' : '#101010'};
  
  &:hover {
    color: #FFA542;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 18px;
`;

const SocialLink = styled.a`
  display: inline-block;
  
  &:hover {
    opacity: 0.7;
  }
`;

export const Footer: React.FC = () => {
  const [language, setLanguage] = useState<'ru' | 'eng'>('ru');

  const handleCall = () => {
    window.open('tel:+78005553535', '_self');
  };

  return (
    <FooterContainer>
      <FooterWrapper>
        <FooterSection>
          <Link to="/" className="logo">QPICK</Link>
        </FooterSection>

        <FooterSection>
          <FooterTitle>Меню</FooterTitle>
          <FooterLink to="/favorites">Избранное</FooterLink>
          <FooterLink to="/cart">Корзина</FooterLink>
          <FooterLink to="#" onClick={handleCall}>Контакты</FooterLink>
        </FooterSection>

        <FooterSection>
          <FooterTitle>Сервис</FooterTitle>
          <FooterLink to="/terms">Условия сервиса</FooterLink>
          
          <LanguageSwitcher>
            <img src="/images/icons/internet.svg" alt="Язык" />
            <LanguageButton 
              $active={language === 'ru'} 
              onClick={() => setLanguage('ru')}
            >
              Рус
            </LanguageButton>
            <LanguageButton 
              $active={language === 'eng'} 
              onClick={() => setLanguage('eng')}
            >
              Eng
            </LanguageButton>
          </LanguageSwitcher>
        </FooterSection>

        <FooterSection>
          <FooterTitle>Соцсети</FooterTitle>
          <SocialLinks>
            <SocialLink href="https://vk.com" target="_blank" rel="noopener noreferrer">
              <img src="/images/icons/VK.svg" alt="VK" />
            </SocialLink>
            <SocialLink href="https://telegram.org" target="_blank" rel="noopener noreferrer">
              <img src="/images/icons/Telegram.svg" alt="Telegram" />
            </SocialLink>
            <SocialLink href="https://whatsapp.com" target="_blank" rel="noopener noreferrer">
              <img src="/images/icons/Whatsapp.svg" alt="WhatsApp" />
            </SocialLink>
          </SocialLinks>
        </FooterSection>
      </FooterWrapper>
    </FooterContainer>
  );
};