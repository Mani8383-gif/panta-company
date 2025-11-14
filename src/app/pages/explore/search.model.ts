export interface carditems{
    id?:number
    products:products[]
      total?: number
        discountedTotal?: number
        userId?: number
        totalProducts?: number
        totalQuantity?: number
}




export interface products{
    id?: number
    title?:string
    price?: number
    quantity?: number
    total?: number
    discountPercentage?: number
    discountedTotal?: number
    thumbnail:string
}