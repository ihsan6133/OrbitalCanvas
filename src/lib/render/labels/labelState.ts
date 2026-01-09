export interface LabelState {
    id: string;
    text: string;
    x: number;
    y: number;
    visible: boolean;
    priority: number;

    size: {width: number, height: number}
}