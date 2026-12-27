export type CardColor = 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'danger';

export interface CardItem {
    icon: string;
    title: string;
    text: string;
    color: CardColor;
}
