import { fireEvent, render, screen } from '@testing-library/react';
import PostComment from '.';

describe('Teste para o componente PostComment', () => {
    it('Deve renderizar o componente corretamente', () => {
        render(<PostComment/>);
        expect(screen.getByText('Comentar')).toBeInTheDocument();
    });

    it('Deve inserir dois comentários', () => {
        render(<PostComment/>);

        const campo = screen.getByTestId('comment-textarea');
        const botao = screen.getByTestId('comment-button');

        fireEvent.change(campo, { target: { value: 'Que miniatura incrível!' } });
        fireEvent.click(botao);

        fireEvent.change(campo, { target: { value: 'Onde você comprou?' } });
        fireEvent.click(botao);

        const comentarios = screen.getAllByTestId('comment-element');
        expect(comentarios).toHaveLength(2);
        expect(comentarios[0]).toHaveTextContent('Que miniatura incrível!');
        expect(comentarios[1]).toHaveTextContent('Onde você comprou?');
    });
});
