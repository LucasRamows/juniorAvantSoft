const formatPrice = (price: number) => {
  const formated = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(price);

  return formated;
};

export default formatPrice;
