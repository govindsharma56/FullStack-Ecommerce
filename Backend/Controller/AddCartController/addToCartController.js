import mongoose from "mongoose";
import AddCart from '../../models/AddCartModel.js'
import Product from '../../models/ProductModel.js'

export const addToCart = async (req, res) => {
      try {
            let { productId } = req.body;
            console.log(productId)
            let product = await Product.findById(productId)
            if (!product) {
                  return res.status(404).json({
                        message: "Product not found"
                  });
            }
            let cart = await AddCart.findOne({
                  productId,
                  userId: req.user.userId
            });
            if (cart) {
                  cart.quantity = cart.quantity + 1
                  await cart.save();
                  return res.status(200).json({ message: "product quantity increase by 1" })
            }

            let newCart = await AddCart.create({
                  userId: req.user.userId,
                  name: product.name,
                  image: product.image,
                  description: product.description,
                  discountPrice: product.discountPrice,
                  productId: product._id,
                  quantity: 1
            });
            return res.status(201).json({message:"product added in cart"});

      }
      catch (error) {
            res.status(500).json({ error: error.message })
      }
}
export let getcart = async (req, res) => {
      try {
            let Cart = await AddCart.find();
            res.status(200).json({ cart: Cart })
      } catch (error) {
            res.status(500).json({ error: error })
      }
}
