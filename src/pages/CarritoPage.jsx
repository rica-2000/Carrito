import React from "react";
import { useContext } from "react";
import { CarritoContext } from "../context/CarritoContext";

export const CarritoPage = () => {
	const {
		ListaCompras,
		agregarCompra,
		aumentarCantidad,
		disminuirCantidad,
		eliminarCompra,
	} = useContext(CarritoContext);

	const calcularTotal = () => {
		return ListaCompras.reduce(
			(total, item) => total + item.price * item.cantidad,
			0,
		).toFixed(2);
	};

	const handleImpresion = () => {
		print();
	};

	return (
		<>
			<div className="table-container">
				<table className="table">
					<thead>
						<tr>
							<th scope="col">Imagen</th>
							<th scope="col">Nombre</th>
							<th scope="col">Precio</th>
							<th scope="col">Cantidad</th>
							<th scope="col">Eliminar</th>
						</tr>
					</thead>
					<tbody>
						{ListaCompras.map((compra) => (
							<tr key={compra.id}>
								<td>
									<img
										src={compra.image}
										alt={compra.title}
										style={{
											width: "50px",
											height: "50px",
											objectFit: "contain",
										}}
									/>
								</td>
								<th>{compra.title}</th>
								<td>${compra.price}</td>
								<td>
									<button
										className="btn btn-outline-primary"
										onClick={() => disminuirCantidad(compra.id)}
									>
										-
									</button>
									<button className="btn btn-primary">{compra.cantidad}</button>
									<button
										className="btn btn-outline-primary"
										onClick={() => aumentarCantidad(compra.id)}
									>
										+
									</button>
								</td>
								<td>
									<button
										type="button"
										className="btn btn-danger"
										onClick={() => eliminarCompra(compra.id)}
									>
										Eliminar
									</button>
								</td>
							</tr>
						))}

						<tr className="table-active">
							<td colSpan="3" style={{ textAlign: "right" }}>
								<h5 style={{ margin: 0, fontWeight: "bold" }}>TOTAL:</h5>
							</td>
							<td colSpan="2" style={{ textAlign: "center" }}>
								<h5 style={{ margin: 0, fontWeight: "bold" }}>
									${calcularTotal()}
								</h5>
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<div className="d-grid gap-2 mt-4">
				<button
					className="btn btn-primary btn-lg"
					onClick={handleImpresion}
					disabled={ListaCompras.length < 1}
				>
					COMPRAR
				</button>
			</div>
		</>
	);
};
