export interface Perfume{
    id:number,
    nome:string,
    preco:number,
    ml:number,
    marca:{
        id:number,
        nome:string,
        nacionalidade:string
    }
}