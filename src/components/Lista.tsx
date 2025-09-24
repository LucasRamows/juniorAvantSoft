import { Check, Pencil, Trash } from "lucide-react";
import { useState } from "react";
import formatPrice from "../modules/formatPrice";

const Lista = ({ data, deleteProduct, editProduct }: any) => {
  const [name, setName] = useState(data.name);
  const [price, setPrice] = useState(data.price)
  const [SKU, setSKU] = useState(data.SKU);

  const [is, setIs] = useState(false);

  const editing = (e:any) => {
    e.preventDefault();
    setIs(false);
    const values: any = {};
    if (name != data.name) values.name = name;
    if (price != data.price) values.price = price;
    if (SKU != data.SKU) values.SKU = SKU;
    if(Object.keys(values).length>0)editProduct(data.id, values)
  };
  return (
    <div className="p-2 bg-card rounded-[8px]">
      <div className="flex items-center gap-3">
        <div className="w-full">
          <div className="flex flex-1 text-md text-start gap-3">
            {is ? (
              <>
                <p>Nome:</p>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Digite o nome do produto"
                  className="px-1 rounded-lg border border-gray-300 shadow-sm"
                />
              </>
            ) : (
              <>
                <p>Nome:</p>
                <h1 className="font-bold">{name}</h1>
              </>
            )}
          </div>
          <div className="flex justify-between">
            <div className="max-w-1/2 flex flex-1 text-md text-start gap-3">
              {is ? (
                <>
                  <p>SKU:</p>

                  <input
                    type="text"
                    value={SKU}
                    onChange={(e) => setSKU(e.target.value)}
                    placeholder="Digite o nome do produto"
                    className="px-1 rounded-lg border border-gray-300 shadow-sm"
                  />
                </>
              ) : (
                <>
                  <p>SKU:</p>
                  <p>{SKU}</p>
                </>
              )}
            </div>
            <div className="max-w-1/2 flex flex-1 text-md text-start gap-3">
              <p>Nome Formatado:</p>
              <p>{data.format}</p>
            </div>
          </div>
        </div>

        {is ? (
          <>
            <input
              type="text"
              value={formatPrice(price)}
              onChange={(e) =>
                setPrice(Number(e.target.value.replace(/\D/g, "")) / 100)
              }
              placeholder="Digite o nome do produto"
              className="px-1 rounded-lg border border-gray-300 shadow-sm"
            />
          </>
        ) : (
          <>
            <div className="">
              <p>{formatPrice(data.price)}</p>
            </div>
          </>
        )}

        {is ? (
          <>
            <Check
              onClick={(e) => editing(e)}
              className="w-10 h-10 bg-accent rounded-[8px] p-2 hover:bg-accent/80 transition-colors cursor-pointer"
            />
          </>
        ) : (
          <>
            {" "}
            <Pencil
              onClick={() => setIs(true)}
              className="w-10 h-10 bg-accent rounded-[8px] p-2 hover:bg-accent/80 transition-colors cursor-pointer"
            />
          </>
        )}

        <Trash
          onClick={() => deleteProduct(data.id)}
          className="w-10 h-10 bg-destructive rounded-[8px] p-2 hover:bg-destructive/80 transition-colors cursor-pointer"
        />
      </div>
    </div>
  );
};
export default Lista;
