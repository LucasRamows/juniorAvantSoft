import express from "express";
import { createProduct, deleteProduct, getProduct, getProducts, updateProduct } from "../modules/prismaFunctions";

const router = express.Router();

router.use(express.json());

router.post("/products", async (req, res) => {
  try {
    const data = req.body;
    const product = await createProduct(data.name, data.price, data.SKU);
    return res.status(200).json(product);
  } catch (error:any) {
    return res.status(500).json({ error: error.message })
  }
});

router.get("/products", async (req, res) => {
  try {
    const product = await getProducts();
    return res.status(200).json(product);
  } catch (error) {
    return res.status(500).json({ error });
  }
});

router.get("/products/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const product = await getProduct(id);
    return res.status(200).json(product);
  } catch (error) {
    return res.status(500).json({ error });
  }
});


router.put("/products/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body
    const product = await updateProduct(id, data.name, data.price, data.SKU);
    return res.status(200).json(product);
  } catch (error) {
    return res.status(400).json({ error });
  }
});

router.delete("/products/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const product = await deleteProduct(id);
    return res.status(200).json(product);
  } catch (error) {
    return res.status(500).json({ error });
  }
});


export default router;
