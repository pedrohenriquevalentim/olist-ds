import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Avatar, getInitials } from './Avatar';

const imagem =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><rect width="8" height="8"/></svg>';

describe('Avatar', () => {
  describe('Renderização básica', () => {
    it('renderiza imagem quando src é informado', () => {
      render(<Avatar name="Maria Silva" src={imagem} />);
      const img = screen.getByRole('img', { name: 'Maria Silva' });
      expect(img.tagName).toBe('IMG');
      expect(img).toHaveAttribute('src', imagem);
    });

    it('renderiza iniciais quando não há src', () => {
      render(<Avatar name="Maria Silva" />);
      expect(screen.getByText('MS')).toBeInTheDocument();
    });

    it('usa initials como override', () => {
      render(<Avatar name="Maria Silva" initials="XY" />);
      expect(screen.getByText('XY')).toBeInTheDocument();
      expect(screen.queryByText('MS')).not.toBeInTheDocument();
    });

    it('aplica className externo e atributos nativos', () => {
      const { container } = render(
        <Avatar name="Maria Silva" className="minha-classe" data-testid="av" />,
      );
      const raiz = container.firstElementChild as HTMLElement;
      expect(raiz.classList.contains('minha-classe')).toBe(true);
      expect(screen.getByTestId('av')).toBe(raiz);
    });
  });

  describe('Falha de imagem', () => {
    it('cai para as iniciais quando a imagem falha', () => {
      render(<Avatar name="João Pedro Souza" src="quebrada.png" />);
      fireEvent.error(screen.getByRole('img', { name: 'João Pedro Souza' }));
      expect(screen.getByText('JS')).toBeInTheDocument();
      expect(screen.getByRole('img', { name: 'João Pedro Souza' }).tagName).toBe('SPAN');
    });
  });

  describe('showName', () => {
    it('não exibe o nome por padrão', () => {
      render(<Avatar name="Maria Silva" />);
      expect(screen.queryByText('Maria Silva')).not.toBeInTheDocument();
    });

    it('exibe o nome ao lado quando showName é true', () => {
      render(<Avatar name="Maria Silva" showName />);
      expect(screen.getByText('Maria Silva')).toBeInTheDocument();
    });
  });

  describe('Acessibilidade', () => {
    it('imagem usa alt = name sem showName', () => {
      render(<Avatar name="Maria Silva" src={imagem} />);
      expect(screen.getByRole('img', { name: 'Maria Silva' })).toHaveAttribute('alt', 'Maria Silva');
    });

    it('imagem usa alt vazio com showName', () => {
      const { container } = render(<Avatar name="Maria Silva" src={imagem} showName />);
      expect(container.querySelector('img')).toHaveAttribute('alt', '');
    });

    it('iniciais ficam aria-hidden e o contêiner ganha role="img" com aria-label', () => {
      render(<Avatar name="Maria Silva" />);
      expect(screen.getByText('MS')).toHaveAttribute('aria-hidden', 'true');
      expect(screen.getByRole('img', { name: 'Maria Silva' })).toBeInTheDocument();
    });

    it('com showName e sem imagem não usa role="img" (nome já visível)', () => {
      render(<Avatar name="Maria Silva" showName />);
      expect(screen.queryByRole('img')).not.toBeInTheDocument();
    });

    it('não é focável', () => {
      const { container } = render(<Avatar name="Maria Silva" />);
      expect(container.querySelector('[tabindex]')).toBeNull();
    });
  });

  describe('getInitials', () => {
    it('usa a primeira letra do primeiro e do último nome', () => {
      expect(getInitials('Maria da Silva Santos')).toBe('MS');
    });
    it('usa uma letra para nome único', () => {
      expect(getInitials('maria')).toBe('M');
    });
    it('ignora espaços extras e retorna maiúsculas', () => {
      expect(getInitials('  ana   luiza ')).toBe('AL');
    });
    it('retorna vazio para nome vazio', () => {
      expect(getInitials('   ')).toBe('');
    });
  });
});
