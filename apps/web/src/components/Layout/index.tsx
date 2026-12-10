import React, { FC } from 'react';

import Footer from '../Footer';
import Navigation from '../Navigation';
import Container from '../Container';

import { contentStyle, fullWidthContentStyle, headerWrapperStyles } from './styles.css';

interface LayoutProps {
  children: React.ReactNode;
  fullWidth?: boolean;
}

const Layout: FC<LayoutProps> = ({
  children,
  fullWidth = false,
}) => {
  return (
    <Container>
      {/* data-site-header lets pages keep content clear of this sticky bar */}
      <div className={headerWrapperStyles} data-site-header>
        <Navigation />
      </div>

      <div className={fullWidth ? fullWidthContentStyle : contentStyle}>
        {children}
      </div>
      <Footer />
    </Container>
  );
};

export default Layout;
