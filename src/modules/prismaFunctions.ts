//Oi, eu vou centralizar todas as funcões aqui, pensei em por cada uma em um .ts, mas como tem apenas algumas bem simples não é necessario, mas se fosse o caso eu iria criar um arquivo prisma.ts para manter apenas um client do prisma ativo.

import { PrismaClient } from "@prisma/client";
import letterVerification from "./letterVerification";

const prisma = new PrismaClient();

const createProduct = async (name: string, price: number, SKU: string) => {
  if (!name || name.trim() === "") {
    throw new Error("O nome do produto não pode ser vazio")
  }
  if (!price || price < 0) {
    throw new Error("O preço do produto não pode ser vazio e tem que ser maior que 0")
  }
  try {
    const format = letterVerification(name);
    const product = await prisma.products.create({
      data: { name, price, SKU, format },
    });
    console.log("produto criado:", product);
    return product;
  } catch (error) {
    throw new Error("SKU repetido")
  }
};

const getProducts = async () => {
  try {
    const products = await prisma.products.findMany({
      orderBy: { name: "asc" },
    });
    return products;
  } catch (error) {
    throw new Error();
  }
};

const getProduct = async (id: string) => {
  try {
    const product = await prisma.products.findUnique({ where: { id: id } });
    return product;
  } catch (error) {
    throw new Error();
  }
};

const updateProduct = async (
  id: string,
  name?: string,
  price?: number,
  SKU?: string
) => {
  try {
    const values: any = {};
    if (name) values.name = name; values.format=letterVerification(values.name);
    if (price) values.price = price;
    if (SKU) values.SKU = SKU;
    const product = await prisma.products.update({
      where: { id: id },
      data: values,
    });
    return product;
  } catch (error) {
    throw new Error();
  }
};

const deleteProduct = async (id: string) => {
  try {
    const product = await prisma.products.delete({ where: { id: id } });
    return product;
  } catch (error) {
    throw new Error();
  }
};

export { createProduct, getProducts, getProduct, updateProduct, deleteProduct };
