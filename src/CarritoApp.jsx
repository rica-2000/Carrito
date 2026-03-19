import React from "react";
import { Routes, Route } from "react-router-dom";
import { NavBar } from "./components/NavBar";
import { CarritoPage } from "./pages/CarritoPage";
import { ComprasPage } from "./pages/ComprasPage";
import { ProductProvider } from "./context/ProductProvider";
import { CarritoProvider } from "./context/CarritoProvider";

export const CarritoApp = () => {
	return (
		<ProductProvider>
			<CarritoProvider>
				<NavBar />
				<div className="container mt-4">
					<Routes>
						<Route path="/" element={<ComprasPage />} />
						<Route path="/carrito" element={<CarritoPage />} />
						<Route path="*" element={<h1>404 Not Found</h1>} />
					</Routes>
				</div>
			</CarritoProvider>
		</ProductProvider>
	);
};
