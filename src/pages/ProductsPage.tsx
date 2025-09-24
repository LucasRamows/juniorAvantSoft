import { useEffect, useState } from "react";
import api from "../api/api";
import Lista from "../components/Lista";
import PopUp from "../components/PopUp";

const textosPopCriar = {
  header: "Criar Novo Produto",
  erro: "Erro! Verifique se todos os campos estao preenchidos.",
  success: "Perfeito! Seu item foi adicionado com sucesso.",
  btn: "Adicionar",
};

const ProductsPage = () => {
  const [popUp, setPopUp] = useState(false);
  const openClose = (value: boolean) => {
    console.log("pop");
    setPopUp(value);
  };
  const [data, setData] = useState<any>([]);

  const editProduct = async (id: string, data: any) => {
    try {
      const result = await api.put(`products/${id}`, data);
      console.log(result);
      window.location.reload();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const data = async () => {
      const response = await api.get("/products");
      setData(response.data);
    };
    data();
  }, []);

  const addProduct = (product: any) => {
    console.log("no set", product);
    setData((prev: any[]) => [...prev, product.data]);
  };

  const deleteProduct = (id: string) => {
    console.log("no delete");

    try {
      const result = api.delete(`products/${id}`);
      setData((prev: any) => prev.filter((item: any) => item.id != id));
      console.log(result);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-5">
      <div className="flex items-center justify-between">
        <h1 className="flex-1 text-xl font-bold text-start">
          Lista de Produtos
        </h1>
        <button
          onClick={() => setPopUp(true)}
          className="w-fit px-4 py-2 bg-chart-2 text-white rounded hover:bg-chart-2/80 transition-colors cursor-pointer"
        >
          Adicionar Produto
        </button>
      </div>
      <hr className="border-t border-gray-200 my-4" />
      {data.length ? (
        <>
          <ul className="p-5 flex flex-col gap-3 overflow-y-auto max-h-[80vh] scrollbar-hide">
            {data
              .sort((a: any, b: any) =>
                a.name.localeCompare(b.name, { sensitivity: "base" })
              )
              .map((product: any) => (
                <Lista
                  data={product}
                  deleteProduct={deleteProduct}
                  editProduct={editProduct}
                  key={product.id}
                />
              ))}
          </ul>
        </>
      ) : (
        <h1>Ainda sem dados! Aperte em Adicionar para por o seu primeiro</h1>
      )}
      {popUp && (
        <div className="fixed inset-0 z-50 bg-foreground/30 flex">
          <div
            className="fixed top-4 right-4"
            onClick={(e) => e.stopPropagation()}
          >
            <PopUp
              addProduct={addProduct}
              close={openClose}
              textos={textosPopCriar}
            />
          </div>
        </div>
      )}
    </div>
  );
};
export default ProductsPage;
