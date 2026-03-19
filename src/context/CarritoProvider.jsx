import { CarritoContext } from "./CarritoContext";
import { useReducer } from "react";
const initialState = [];

const comprasReducer = (state, action) => {
	switch (action.type) {
		case "AGREGAR_COMPRA": {
			const compraExistente = state.find(
				(compra) => compra.id === action.payload.id,
			);
			if (compraExistente) {
				return state.map((compra) =>
					compra.id === action.payload.id
						? { ...compra, cantidad: compra.cantidad + 1 }
						: compra,
				);
			}
			return [...state, { ...action.payload, cantidad: 1 }];
		}
		case "AUMENTAR_CANTIDAD":
			return state.map((compra) =>
				compra.id === action.payload
					? { ...compra, cantidad: compra.cantidad + 1 }
					: compra,
			);
		case "DISMINUIR_CANTIDAD":
			return state.map((compra) =>
				compra.id === action.payload && compra.cantidad > 1
					? { ...compra, cantidad: compra.cantidad - 1 }
					: compra,
			);
		case "ELIMINAR_COMPRA":
			return state.filter((compra) => compra.id !== action.payload);
		default:
			return state;
	}
};

export const CarritoProvider = ({ children }) => {
	const [ListaCompras, dispatch] = useReducer(comprasReducer, initialState);
	const agregarCompra = (compra) => {
		dispatch({ type: "AGREGAR_COMPRA", payload: compra });
	};
	const aumentarCantidad = (id) => {
		dispatch({ type: "AUMENTAR_CANTIDAD", payload: id });
	};
	const disminuirCantidad = (id) => {
		dispatch({ type: "DISMINUIR_CANTIDAD", payload: id });
	};
	const eliminarCompra = (id) => {
		dispatch({ type: "ELIMINAR_COMPRA", payload: id });
	};
	return (
		<CarritoContext.Provider
			value={{
				ListaCompras,
				agregarCompra,
				aumentarCantidad,
				disminuirCantidad,
				eliminarCompra,
			}}
		>
			{children}
		</CarritoContext.Provider>
	);
};
