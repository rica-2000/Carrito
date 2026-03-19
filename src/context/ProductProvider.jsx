import { ProductContext } from "./ProductContext";
import { useState, useEffect } from "react";

export const ProductProvider = ({ children }) => {
	const [compras, setCompras] = useState([]);
	const fetchCompras = async () => {
		try {
			const response = await fetch("https://fakestoreapi.com/products");
			const data = await response.json();
			console.log(data);
			setCompras(data);
		} catch (error) {
			console.error("Error fetching compras:", error);
		}
	};

	useEffect(() => {
		fetchCompras();
	}, []);
	return (
		<ProductContext.Provider value={{ compras }}>
			{children}
		</ProductContext.Provider>
	);
};
