'use client'
import { CreateProductType } from '@/lib/CreateProduct';
import { ProductType } from '@/lib/products';
import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react'

export const ecommerceApi= createApi({
  reducerPath: 'ecommerceApi',
  baseQuery: fetchBaseQuery({baseUrl: 'https://ishop.cheat.casa/api/v1'}),
  endpoints: (builder)=>({
    // getAllProducts
     getAllProduct: builder.query<ProductType[],void>({
      query: () => `/products`
     }),
    //  getProductByUUid
    getProductByUuid: builder.query<ProductType, string>({
      query: (uuid: string) => ({
        url: `/products/${uuid}`
      })
    }),
    // create Product
    createProduct : builder.mutation<CreateProductType[], { newProduct: CreateProductType }>({
      query: ({ newProduct }) => ({
         url: `/products`,
         method: 'POST',
         headers: {
          'content-type': 'application/json',
          'authentication': `bearer ${process.env.ACCESS_TOEKN}`
         },
         body: newProduct
      })
    })
  })
})

export const {
 useGetAllProductQuery,
 useGetProductByUuidQuery, 
 useCreateProductMutation
} = ecommerceApi;
