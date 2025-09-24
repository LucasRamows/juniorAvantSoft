import { CircleX, Pencil, Trash } from "lucide-react";
import { useState } from "react";
import formatPrice from "../modules/formatPrice";
import api from "../api/api";

const PopUp = ({ close, addProduct, textos }: any) => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [SKU, setSKU] = useState("");
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  const handlerSubmit = async (e: any) => {
    e.preventDefault();
    if (name === "" || SKU === "") {
      setError(true);
      setInterval(() => {
        setError(false);
      }, 3000);
    } else {
      try {
        const newItem = await api.post("/products", {
          name: name,
          price: price,
          SKU: SKU,
        });
        addProduct(newItem);
        console.log("adicionao novo item", newItem);
        setSuccess(true);
        setInterval(() => {
          setSuccess(false);
        }, 3000);
        setName("");
        setPrice(0);
        setSKU("");
      } catch (error) {
        setError(true);
        setInterval(() => {
          setError(false);
        }, 3000);
      }
    }
  };
  return (
    <form
      onSubmit={handlerSubmit}
      className="flex flex-col gap-4 p-6 bg-card rounded-xl w-[28rem]"
      action=""
    >
      {error && <p className="text-center text-destructive">{textos.erro}</p>}
      {success && <p className="text-center text-chart-2">{textos.success}</p>}
      <div className=" flex justify-end items-center gap-3">
        <h1 className="w-full text-center font-bold">{textos.header}</h1>

        <CircleX
          onClick={() => close(false)}
          className="justify-end items-end w-10 h-10 bg-destructive rounded-[8px] p-2 hover:bg-destructive/80 transition-colors cursor-pointer"
        />
      </div>
      <div className="w-full">
        <p className="font-semibold">Nome:</p>
        <input
          type="text"
          value={name}
          onChange={(e) =>
            setName(
              e.target.value.charAt(0).toUpperCase() + e.target.value.slice(1)
            )
          }
          className="w-full px-3 py-2 border rounded-md"
          placeholder="Digite o nome do produto"
          required
        />
      </div>
      <div className="">
        <p className="font-semibold">Preço:</p>
        <input
          type="text"
          value={formatPrice(price)}
          onChange={(e) =>
            setPrice(Number(e.target.value.replace(/\D/g, "")) / 100)
          }
          className="w-full px-3 py-2 border rounded-md"
          placeholder="Digite o valor do produto"
          required
        />
      </div>
      <div className="">
        <p className="font-semibold">SKU:</p>
        <input
          type="text"
          value={SKU}
          onChange={(e) => setSKU(e.target.value)}
          className=" w-full px-3 py-2 border rounded-md"
          placeholder="Digite o SKU do produto"
          required
        />
      </div>
      <button
        type="submit"
        className="w-full px-4 py-2 bg-chart-2 text-white rounded hover:bg-chart-2/80 transition-colors cursor-pointer"
      >
        {textos.btn}
      </button>
    </form>
  );
};
export default PopUp;
