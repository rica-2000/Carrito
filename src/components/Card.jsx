import React, { useState } from "react";
import "../styles/card.css";

export const Card = ({
	title,
	description,
	imagen,
	precio,
	id,
	cantidad,
	handleAgregarCompra,
	handleAumentarCantidad,
	handleDisminuirCantidad,
	handleEliminarCompra,
}) => {
	const clickAgregar = () => {
		handleAgregarCompra({
			title,
			description,
			image: imagen,
			price: precio,
			id,
		});
	};
	const clickQuitar = () => {
		handleEliminarCompra(id);
	};
	return (
		<div className="tarjeta">
			<div className="tarjeta-imagen-box">
				<img src={imagen} alt={title} className="tarjeta-imagen" />
			</div>
			<div className="tarjeta-contenido">
				<h3 className="tarjeta-titulo">{title}</h3>
				<p className="tarjeta-descripcion">{description}</p>
				<p className="tarjeta-precio">${precio}</p>

				{cantidad > 0 ? (
					<div className="tarjeta-acciones-container">
						<div className="tarjeta-cantidad-control">
							<button
								onClick={() => handleDisminuirCantidad(id)}
								className="boton-control"
							>
								-
							</button>
							<span className="cantidad-texto">{cantidad}</span>
							<button
								onClick={() => handleAumentarCantidad(id)}
								className="boton-control"
							>
								+
							</button>
						</div>
						<button
							type="button"
							className="boton-quitar mt-2"
							onClick={clickQuitar}
						>
							Quitar
						</button>
					</div>
				) : (
					<button
						type="button"
						className="boton-agregar"
						onClick={clickAgregar}
					>
						Agregar al carrito
					</button>
				)}
			</div>
		</div>
	);
};
