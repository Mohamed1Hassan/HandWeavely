import { type SchemaTypeDefinition } from 'sanity'
import { productType } from './product'
import order from './order'
import review from './review'
import address from './address'
import { couponType } from './coupon'
import { returnRequestType } from './returnRequest'
import { categoryType } from './category'
import { postType } from './post'

export const schema: { types: SchemaTypeDefinition[] } = {
    types: [
        productType,
        order,
        review,
        address,
        couponType,
        returnRequestType,
        categoryType,
        postType
    ],
}
