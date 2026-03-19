import React from "react";
import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import { CarritoContext } from "../context/CarritoContext";
import { Card } from "../components/Card";

export const ComprasPage = () => {
	const { compras } = useContext(ProductContext);
	const {
		ListaCompras,
		agregarCompra,
		aumentarCantidad,
		disminuirCantidad,
		eliminarCompra,
	} = useContext(CarritoContext);
	const handleAgregarCompra = (compra) => {
		const compraExistente = ListaCompras.find((item) => item.id === compra.id);
		if (!compraExistente) {
			agregarCompra(compra);
		}
	};
	const handleAumentarCantidad = (id) => {
		const compraExistente = ListaCompras.find((compra) => compra.id === id);
		if (compraExistente) {
			aumentarCantidad(id);
		}
	};
	const handleDisminuirCantidad = (id) => {
		const compraExistente = ListaCompras.find((compra) => compra.id === id);
		if (compraExistente) {
			disminuirCantidad(id);
		}
	};
	const handleEliminarCompra = (id) => {
		const compraExistente = ListaCompras.find((compra) => compra.id === id);
		if (compraExistente) {
			eliminarCompra(id);
		}
	};
	return (
		<>
			<h1>Compras: </h1>
			<hr />
			<div className="container">
				<div className="row">
					{compras.map((compra) => {
						const cantidad =
							ListaCompras.find((item) => item.id === compra.id)?.cantidad || 0;
						return (
							<div key={compra.id} className="col-12 col-md-6 col-lg-4 mb-4">
								<Card
									id={compra.id}
									title={compra.title}
									description={compra.description}
									imagen={compra.image}
									precio={compra.price}
									cantidad={cantidad}
									handleAgregarCompra={handleAgregarCompra}
									handleAumentarCantidad={handleAumentarCantidad}
									handleDisminuirCantidad={handleDisminuirCantidad}
									handleEliminarCompra={handleEliminarCompra}
								/>
							</div>
						);
					})}
				</div>
			</div>
		</>
	);
};
