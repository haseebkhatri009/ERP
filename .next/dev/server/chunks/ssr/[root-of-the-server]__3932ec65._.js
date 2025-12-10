module.exports = [
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/process [external] (process, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("process", () => require("process"));

module.exports = mod;
}),
"[externals]/tls [external] (tls, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/os [external] (os, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("os", () => require("os"));

module.exports = mod;
}),
"[externals]/net [external] (net, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/http2 [external] (http2, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http2", () => require("http2"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/dns [external] (dns, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("dns", () => require("dns"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[externals]/buffer [external] (buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),
"[project]/lib/firebase.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "auth",
    ()=>auth,
    "db",
    ()=>db,
    "rtdb",
    ()=>rtdb
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$app$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/app/dist/index.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/app/dist/esm/index.esm.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$auth$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/auth/dist/index.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$node$2d$esm$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/auth/dist/node-esm/index.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/index.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.node.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$database$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/database/dist/index.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/database/dist/node-esm/index.node.esm.js [app-ssr] (ecmascript)");
;
;
;
;
const firebaseConfig = {
    apiKey: "AIzaSyBM5rntDSQ5GGJ89Iw3rzR3xerEbcW60mg",
    authDomain: "erp1-18d05.firebaseapp.com",
    projectId: "erp1-18d05",
    storageBucket: "erp1-18d05.firebasestorage.app",
    messagingSenderId: "328613037832",
    appId: "1:328613037832:web:1fc916dfe14c9817e94ebd",
    databaseURL: "https://erp1-18d05-default-rtdb.firebaseio.com",
    measurementId: "G-X5XCHZM53D"
};
const app = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["initializeApp"])(firebaseConfig);
const auth = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$node$2d$esm$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getAuth"])(app);
const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getFirestore"])(app);
const rtdb = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDatabase"])(app);
}),
"[project]/lib/firebase-service.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addCustomer",
    ()=>addCustomer,
    "addProduct",
    ()=>addProduct,
    "createInvoice",
    ()=>createInvoice,
    "deleteCustomer",
    ()=>deleteCustomer,
    "deleteInvoice",
    ()=>deleteInvoice,
    "deleteProduct",
    ()=>deleteProduct,
    "getCustomers",
    ()=>getCustomers,
    "getInvoices",
    ()=>getInvoices,
    "getProducts",
    ()=>getProducts,
    "getStoreProfile",
    ()=>getStoreProfile,
    "updateCustomer",
    ()=>updateCustomer,
    "updateInvoice",
    ()=>updateInvoice,
    "updateProduct",
    ()=>updateProduct,
    "updateStoreProfile",
    ()=>updateStoreProfile
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$database$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/database/dist/index.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/database/dist/node-esm/index.node.esm.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/firebase.ts [app-ssr] (ecmascript)");
;
;
const getStoreProfile = async (userId)=>{
    try {
        const profileRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ref"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rtdb"], `storeProfiles/${userId}`);
        const snapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["get"])(profileRef);
        if (snapshot.exists()) {
            return snapshot.val();
        }
        return null;
    } catch (error) {
        console.error('[v0] Error getting store profile:', error);
        throw error;
    }
};
const updateStoreProfile = async (userId, profile)=>{
    try {
        const profileRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ref"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rtdb"], `storeProfiles/${userId}`);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["update"])(profileRef, {
            ...profile,
            userId,
            updatedAt: Date.now()
        });
        console.log('[v0] Store profile updated');
    } catch (error) {
        console.error('[v0] Error updating store profile:', error);
        throw error;
    }
};
const addCustomer = async (customer)=>{
    try {
        const customersRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ref"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rtdb"], `customers/${customer.userId}`);
        const newCustomerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["push"])(customersRef);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["update"])(newCustomerRef, {
            name: customer.name,
            phone: customer.phone || '',
            location: customer.location || '',
            area: customer.area || '',
            zipCode: customer.zipCode || '',
            userId: customer.userId,
            createdAt: Date.now()
        });
        console.log('[v0] Customer added:', newCustomerRef.key);
        return {
            id: newCustomerRef.key,
            ...customer
        };
    } catch (error) {
        console.error('[v0] Error adding customer:', error);
        throw error;
    }
};
const getCustomers = async (userId)=>{
    try {
        const customersRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ref"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rtdb"], `customers/${userId}`);
        const snapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["get"])(customersRef);
        const customers = [];
        if (snapshot.exists()) {
            const data = snapshot.val();
            Object.keys(data).forEach((key)=>{
                customers.push({
                    id: key,
                    ...data[key]
                });
            });
        }
        console.log('[v0] Fetched customers:', customers.length);
        return customers;
    } catch (error) {
        console.error('[v0] Error getting customers:', error);
        throw error;
    }
};
const updateCustomer = async (userId, customerId, customer)=>{
    try {
        const customerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ref"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rtdb"], `customers/${userId}/${customerId}`);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["update"])(customerRef, customer);
        console.log('[v0] Customer updated:', customerId);
    } catch (error) {
        console.error('[v0] Error updating customer:', error);
        throw error;
    }
};
const deleteCustomer = async (userId, customerId)=>{
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["remove"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ref"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rtdb"], `customers/${userId}/${customerId}`));
        console.log('[v0] Customer deleted:', customerId);
    } catch (error) {
        console.error('[v0] Error deleting customer:', error);
        throw error;
    }
};
const addProduct = async (product, userEmail)=>{
    try {
        if (!product.name) {
            throw new Error('Product name is required');
        }
        const productsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ref"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rtdb"], `products/${product.userId}`);
        const newProductRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["push"])(productsRef);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["update"])(newProductRef, {
            name: product.name,
            barcode: product.barcode || '',
            serialNumber: product.serialNumber || '',
            sellPrice: Number(product.sellPrice || 0),
            buyPrice: Number(product.buyPrice || 0),
            quantity: Number(product.quantity || 0),
            userId: product.userId,
            userEmail: userEmail || 'unknown',
            createdAt: Date.now()
        });
        console.log('[v0] Product added with ID:', newProductRef.key);
        return {
            id: newProductRef.key,
            ...product
        };
    } catch (error) {
        console.error('[v0] Error adding product:', error);
        throw error;
    }
};
const getProducts = async (userId)=>{
    try {
        const productsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ref"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rtdb"], `products/${userId}`);
        const snapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["get"])(productsRef);
        const products = [];
        if (snapshot.exists()) {
            const data = snapshot.val();
            Object.keys(data).forEach((key)=>{
                products.push({
                    id: key,
                    ...data[key]
                });
            });
        }
        console.log('[v0] Fetched products:', products.length);
        return products;
    } catch (error) {
        console.error('[v0] Error getting products:', error);
        throw error;
    }
};
const updateProduct = async (userId, productId, product)=>{
    try {
        const productRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ref"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rtdb"], `products/${userId}/${productId}`);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["update"])(productRef, {
            ...product,
            updatedAt: Date.now()
        });
        console.log('[v0] Product updated:', productId);
    } catch (error) {
        console.error('[v0] Error updating product:', error);
        throw error;
    }
};
const deleteProduct = async (userId, productId)=>{
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["remove"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ref"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rtdb"], `products/${userId}/${productId}`));
        console.log('[v0] Product deleted:', productId);
    } catch (error) {
        console.error('[v0] Error deleting product:', error);
        throw error;
    }
};
const createInvoice = async (invoice, userEmail)=>{
    try {
        const invoicesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ref"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rtdb"], `invoices/${invoice.userId}`);
        const newInvoiceRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["push"])(invoicesRef);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["update"])(newInvoiceRef, {
            invoiceNumber: invoice.invoiceNumber,
            items: invoice.items,
            totalAmount: invoice.totalAmount,
            discountPercent: invoice.discountPercent || 0,
            status: invoice.status,
            userId: invoice.userId,
            userEmail: userEmail || 'unknown',
            customerId: invoice.customerId || '',
            customerName: invoice.customerName || '',
            createdAt: Date.now()
        });
        for (const item of invoice.items){
            try {
                const productRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ref"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rtdb"], `products/${invoice.userId}/${item.productId}`);
                const productSnap = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["get"])(productRef);
                if (productSnap.exists()) {
                    const currentProduct = productSnap.val();
                    const newQuantity = currentProduct.quantity - item.quantity;
                    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["update"])(productRef, {
                        quantity: Math.max(0, newQuantity)
                    });
                    console.log('[v0] Updated stock for product:', item.productId, 'New quantity:', newQuantity);
                }
            } catch (err) {
                console.error('[v0] Error updating product stock:', err);
            }
        }
        console.log('[v0] Invoice created:', newInvoiceRef.key);
        return {
            id: newInvoiceRef.key,
            ...invoice
        };
    } catch (error) {
        console.error('[v0] Error creating invoice:', error);
        throw error;
    }
};
const getInvoices = async (userId)=>{
    try {
        const invoicesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ref"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rtdb"], `invoices/${userId}`);
        const snapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["get"])(invoicesRef);
        const invoices = [];
        if (snapshot.exists()) {
            const data = snapshot.val();
            Object.keys(data).forEach((key)=>{
                invoices.push({
                    id: key,
                    ...data[key]
                });
            });
        }
        console.log('[v0] Fetched invoices:', invoices.length);
        return invoices;
    } catch (error) {
        console.error('[v0] Error getting invoices:', error);
        throw error;
    }
};
const updateInvoice = async (userId, invoiceId, invoice)=>{
    try {
        const invoiceRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ref"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rtdb"], `invoices/${userId}/${invoiceId}`);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["update"])(invoiceRef, invoice);
        console.log('[v0] Invoice updated:', invoiceId);
    } catch (error) {
        console.error('[v0] Error updating invoice:', error);
        throw error;
    }
};
const deleteInvoice = async (userId, invoiceId)=>{
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["remove"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$database$2f$dist$2f$node$2d$esm$2f$index$2e$node$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ref"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rtdb"], `invoices/${userId}/${invoiceId}`));
        console.log('[v0] Invoice deleted:', invoiceId);
    } catch (error) {
        console.error('[v0] Error deleting invoice:', error);
        throw error;
    }
};
}),
"[project]/lib/utils.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-ssr] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
}),
"[project]/components/ui/button.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button,
    "buttonVariants",
    ()=>buttonVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-slot/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cva"])("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", {
    variants: {
        variant: {
            default: 'bg-primary text-primary-foreground hover:bg-primary/90',
            destructive: 'bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
            outline: 'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
            secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
            ghost: 'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
            link: 'text-primary underline-offset-4 hover:underline'
        },
        size: {
            default: 'h-9 px-4 py-2 has-[>svg]:px-3',
            sm: 'h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5',
            lg: 'h-10 rounded-md px-6 has-[>svg]:px-4',
            icon: 'size-9',
            'icon-sm': 'size-8',
            'icon-lg': 'size-10'
        }
    },
    defaultVariants: {
        variant: 'default',
        size: 'default'
    }
});
function Button({ className, variant, size, asChild = false, ...props }) {
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Slot"] : 'button';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        "data-slot": "button",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])(buttonVariants({
            variant,
            size,
            className
        })),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/button.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/components/ui/input.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Input",
    ()=>Input
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
;
;
function Input({ className, type, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
        type: type,
        "data-slot": "input",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm', 'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]', 'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/input.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/components/ui/card.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Card",
    ()=>Card,
    "CardAction",
    ()=>CardAction,
    "CardContent",
    ()=>CardContent,
    "CardDescription",
    ()=>CardDescription,
    "CardFooter",
    ()=>CardFooter,
    "CardHeader",
    ()=>CardHeader,
    "CardTitle",
    ()=>CardTitle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
;
;
function Card({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
function CardHeader({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-header",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
function CardTitle({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-title",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('leading-none font-semibold', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
function CardDescription({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-description",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('text-muted-foreground text-sm', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
function CardAction({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-action",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('col-start-2 row-span-2 row-start-1 self-start justify-self-end', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 53,
        columnNumber: 5
    }, this);
}
function CardContent({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-content",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('px-6', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 66,
        columnNumber: 5
    }, this);
}
function CardFooter({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-footer",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('flex items-center px-6 [.border-t]:pt-6', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 76,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/components/ui/table.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Table",
    ()=>Table,
    "TableBody",
    ()=>TableBody,
    "TableCaption",
    ()=>TableCaption,
    "TableCell",
    ()=>TableCell,
    "TableFooter",
    ()=>TableFooter,
    "TableHead",
    ()=>TableHead,
    "TableHeader",
    ()=>TableHeader,
    "TableRow",
    ()=>TableRow
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
function Table({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "table-container",
        className: "relative w-full overflow-x-auto",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
            "data-slot": "table",
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('w-full caption-bottom text-sm', className),
            ...props
        }, void 0, false, {
            fileName: "[project]/components/ui/table.tsx",
            lineNumber: 13,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ui/table.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
function TableHeader({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
        "data-slot": "table-header",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('[&_tr]:border-b', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/table.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
function TableBody({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
        "data-slot": "table-body",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('[&_tr:last-child]:border-0', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/table.tsx",
        lineNumber: 34,
        columnNumber: 5
    }, this);
}
function TableFooter({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tfoot", {
        "data-slot": "table-footer",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('bg-muted/50 border-t font-medium [&>tr]:last:border-b-0', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/table.tsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
function TableRow({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
        "data-slot": "table-row",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/table.tsx",
        lineNumber: 57,
        columnNumber: 5
    }, this);
}
function TableHead({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
        "data-slot": "table-head",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/table.tsx",
        lineNumber: 70,
        columnNumber: 5
    }, this);
}
function TableCell({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
        "data-slot": "table-cell",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/table.tsx",
        lineNumber: 83,
        columnNumber: 5
    }, this);
}
function TableCaption({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("caption", {
        "data-slot": "table-caption",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('text-muted-foreground mt-4 text-sm', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/table.tsx",
        lineNumber: 99,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/components/ui/dialog.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Dialog",
    ()=>Dialog,
    "DialogClose",
    ()=>DialogClose,
    "DialogContent",
    ()=>DialogContent,
    "DialogDescription",
    ()=>DialogDescription,
    "DialogFooter",
    ()=>DialogFooter,
    "DialogHeader",
    ()=>DialogHeader,
    "DialogOverlay",
    ()=>DialogOverlay,
    "DialogPortal",
    ()=>DialogPortal,
    "DialogTitle",
    ()=>DialogTitle,
    "DialogTrigger",
    ()=>DialogTrigger
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-dialog/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__XIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as XIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
function Dialog({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Root"], {
        "data-slot": "dialog",
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 12,
        columnNumber: 10
    }, this);
}
function DialogTrigger({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Trigger"], {
        "data-slot": "dialog-trigger",
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 18,
        columnNumber: 10
    }, this);
}
function DialogPortal({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Portal"], {
        "data-slot": "dialog-portal",
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 33,
        columnNumber: 10
    }, this);
}
function DialogClose({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Close"], {
        "data-slot": "dialog-close",
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 39,
        columnNumber: 10
    }, this);
}
function DialogOverlay({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Overlay"], {
        "data-slot": "dialog-overlay",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 47,
        columnNumber: 5
    }, this);
}
function DialogContent({ className, children, showCloseButton = true, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(DialogPortal, {
        "data-slot": "dialog-portal",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(DialogOverlay, {}, void 0, false, {
                fileName: "[project]/components/ui/dialog.tsx",
                lineNumber: 68,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Content"], {
                "data-slot": "dialog-content",
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg', className),
                ...props,
                children: [
                    children,
                    showCloseButton && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Close"], {
                        "data-slot": "dialog-close",
                        className: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__XIcon$3e$__["XIcon"], {}, void 0, false, {
                                fileName: "[project]/components/ui/dialog.tsx",
                                lineNumber: 83,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sr-only",
                                children: "Close"
                            }, void 0, false, {
                                fileName: "[project]/components/ui/dialog.tsx",
                                lineNumber: 84,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ui/dialog.tsx",
                        lineNumber: 79,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ui/dialog.tsx",
                lineNumber: 69,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 67,
        columnNumber: 5
    }, this);
}
function DialogHeader({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "dialog-header",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('flex flex-col gap-2 text-center sm:text-left', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 94,
        columnNumber: 5
    }, this);
}
function DialogFooter({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "dialog-footer",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 104,
        columnNumber: 5
    }, this);
}
function DialogTitle({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Title"], {
        "data-slot": "dialog-title",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('text-lg leading-none font-semibold', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 120,
        columnNumber: 5
    }, this);
}
function DialogDescription({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Description"], {
        "data-slot": "dialog-description",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('text-muted-foreground text-sm', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 133,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/components/sidebar.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Sidebar",
    ()=>Sidebar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$auth$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/auth/dist/index.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$node$2d$esm$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/auth/dist/node-esm/index.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/firebase.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$dashboard$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutDashboard$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layout-dashboard.js [app-ssr] (ecmascript) <export default as LayoutDashboard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/package.js [app-ssr] (ecmascript) <export default as Package>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$warehouse$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Warehouse$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/warehouse.js [app-ssr] (ecmascript) <export default as Warehouse>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-text.js [app-ssr] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user.js [app-ssr] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.js [app-ssr] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/log-out.js [app-ssr] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.js [app-ssr] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/sweetalert2/dist/sweetalert2.esm.all.js [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
;
function Sidebar() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isScrollingDown, setIsScrollingDown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let lastScrollTop = 0;
        const handleScroll = ()=>{
            const scrollTop = window.scrollY;
            setIsScrollingDown(scrollTop > 10);
            lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
        };
        window.addEventListener('scroll', handleScroll, {
            passive: true
        });
        return ()=>window.removeEventListener('scroll', handleScroll);
    }, []);
    const handleLogout = async ()=>{
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
            title: 'Logout?',
            text: 'Are you sure you want to logout?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#000000',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, logout'
        });
        if (result.isConfirmed) {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$node$2d$esm$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["signOut"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["auth"]);
            await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                title: 'Logged Out!',
                text: 'You have been logged out successfully',
                icon: 'success',
                confirmButtonColor: '#000000'
            });
            router.push('/login');
        }
    };
    const navItems = [
        {
            label: 'Dashboard',
            href: '/',
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$dashboard$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutDashboard$3e$__["LayoutDashboard"]
        },
        {
            label: 'Products',
            href: '/products',
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"]
        },
        {
            label: 'Stock',
            href: '/stock',
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$warehouse$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Warehouse$3e$__["Warehouse"]
        },
        {
            label: 'Invoices',
            href: '/invoices',
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"]
        },
        {
            label: 'Customers',
            href: '/customers',
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"]
        },
        {
            label: 'Profile',
            href: '/profile',
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"]
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>setIsOpen(!isOpen),
                className: `md:hidden fixed top-4 left-4 z-50 p-2 hover:bg-gray-100 rounded-lg bg-white border border-gray-200 transition-all duration-300 ${isScrollingDown ? 'opacity-0 pointer-events-none' : 'opacity-100'}`,
                style: {
                    position: 'fixed',
                    top: '16px',
                    left: '16px'
                },
                children: isOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                    className: "w-6 h-6"
                }, void 0, false, {
                    fileName: "[project]/components/sidebar.tsx",
                    lineNumber: 72,
                    columnNumber: 19
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                    className: "w-6 h-6"
                }, void 0, false, {
                    fileName: "[project]/components/sidebar.tsx",
                    lineNumber: 72,
                    columnNumber: 47
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/sidebar.tsx",
                lineNumber: 65,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: `fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200 flex flex-col transition-transform duration-300 z-30 ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-6 border-b border-gray-200",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-2xl font-bold text-black",
                                children: "Next ERP"
                            }, void 0, false, {
                                fileName: "[project]/components/sidebar.tsx",
                                lineNumber: 79,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs text-gray-600 mt-1",
                                children: "Business Management"
                            }, void 0, false, {
                                fileName: "[project]/components/sidebar.tsx",
                                lineNumber: 80,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/sidebar.tsx",
                        lineNumber: 78,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "space-y-2 px-4 py-6 flex-1",
                        children: navItems.map((item)=>{
                            const Icon = item.icon;
                            const isActive = pathname === item.href;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: item.href,
                                onClick: ()=>setIsOpen(false),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: isActive ? 'default' : 'ghost',
                                    className: `w-full justify-start gap-3 text-base transition-all duration-300 ${isActive ? 'bg-black text-white hover:bg-gray-900' : 'text-gray-700 hover:bg-gray-100'}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                            className: "w-5 h-5"
                                        }, void 0, false, {
                                            fileName: "[project]/components/sidebar.tsx",
                                            lineNumber: 97,
                                            columnNumber: 19
                                        }, this),
                                        item.label
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/sidebar.tsx",
                                    lineNumber: 89,
                                    columnNumber: 17
                                }, this)
                            }, item.href, false, {
                                fileName: "[project]/components/sidebar.tsx",
                                lineNumber: 88,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/components/sidebar.tsx",
                        lineNumber: 83,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-4 border-t border-gray-200",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            onClick: handleLogout,
                            variant: "outline",
                            className: "w-full justify-start gap-2 text-gray-700 border-gray-300 hover:bg-red-50 hover:text-red-600",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                                    className: "w-4 h-4"
                                }, void 0, false, {
                                    fileName: "[project]/components/sidebar.tsx",
                                    lineNumber: 111,
                                    columnNumber: 13
                                }, this),
                                "Logout"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/sidebar.tsx",
                            lineNumber: 106,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/sidebar.tsx",
                        lineNumber: 105,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/sidebar.tsx",
                lineNumber: 75,
                columnNumber: 7
            }, this),
            isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "md:hidden fixed inset-0 bg-black/50 z-20",
                onClick: ()=>setIsOpen(false)
            }, void 0, false, {
                fileName: "[project]/components/sidebar.tsx",
                lineNumber: 118,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}
}),
"[project]/app/products/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// "use client";
// import { useEffect, useState } from "react";
// import { useAuthState } from "react-firebase-hooks/auth";
// import { auth } from "@/lib/firebase";
// import {
//   getProducts,
//   addProduct,
//   updateProduct,
//   deleteProduct,
//   Product,
// } from "@/lib/firebase-service";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Sidebar } from "@/components/sidebar";
// import { Plus, Edit2, Trash2, Barcode } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import Swal from "sweetalert2";
// export default function ProductsPage() {
//   const [user] = useAuthState(auth);
//   const { toast } = useToast();
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [open, setOpen] = useState(false);
//   const [editingId, setEditingId] = useState<string | null>(null);
//   const [formData, setFormData] = useState({
//     name: "",
//     barcode: "",
//     serialNumber: "",
//     sellPrice: "",
//     buyPrice: "",
//   });
//   useEffect(() => {
//     const fetchProducts = async () => {
//       if (!user) return;
//       try {
//         const data = await getProducts(user.uid);
//         setProducts(data);
//         console.log("[v0] Products loaded:", data.length);
//       } catch (error) {
//         console.error("[v0] Error fetching products:", error);
//         toast({
//           title: "Error",
//           description: "Failed to load products",
//           variant: "destructive",
//         });
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchProducts();
//   }, [user, toast]);
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!user) return;
//     if (
//       !formData.name ||
//       !formData.barcode ||
//       !formData.sellPrice ||
//       !formData.buyPrice
//     ) {
//       toast({
//         title: "Error",
//         description: "Please fill all required fields",
//         variant: "destructive",
//       });
//       return;
//     }
//     try {
//       const productData = {
//         name: formData.name,
//         barcode: formData.barcode,
//         serialNumber: formData.serialNumber,
//         sellPrice: Number(formData.sellPrice),
//         buyPrice: Number(formData.buyPrice),
//         quantity: 0,
//         userId: user.uid,
//       };
//       if (editingId) {
//         await updateProduct(user.uid, editingId, productData);
//         setProducts(
//           products.map((p) =>
//             p.id === editingId ? { ...p, ...productData } : p
//           )
//         );
//         await Swal.fire({
//           title: "Success!",
//           text: "Product updated successfully",
//           icon: "success",
//           confirmButtonColor: "#000000",
//         });
//       } else {
//         const newProduct = await addProduct(
//           productData,
//           user.email || undefined
//         );
//         setProducts([...products, newProduct as Product]);
//         await Swal.fire({
//           title: "Success!",
//           text: "Product added successfully",
//           icon: "success",
//           confirmButtonColor: "#000000",
//         });
//       }
//       setFormData({
//         name: "",
//         barcode: "",
//         serialNumber: "",
//         sellPrice: "",
//         buyPrice: "",
//       });
//       setEditingId(null);
//       setOpen(false);
//     } catch (error) {
//       console.error("[v0] Error saving product:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to save product",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };
//   const handleEdit = (product: Product) => {
//     setFormData({
//       name: product.name,
//       barcode: product.barcode || "",
//       serialNumber: product.serialNumber || "",
//       sellPrice:
//         product.sellPrice?.toString() || product.price?.toString() || "",
//       buyPrice: product.buyPrice?.toString() || "",
//     });
//     setEditingId(product.id || null);
//     setOpen(true);
//   };
//   const handleDelete = async (productId: string) => {
//     if (!user) return;
//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "This product will be deleted permanently.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, delete it!",
//     });
//     if (!result.isConfirmed) return;
//     try {
//       await deleteProduct(user.uid, productId);
//       setProducts(products.filter((p) => p.id !== productId));
//       await Swal.fire({
//         title: "Deleted!",
//         text: "Product has been deleted.",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error deleting product:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to delete product",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };
//   return (
//     <div className="flex h-screen bg-white">
//       <Sidebar />
//       <main className="flex-1 md:ml-64 overflow-auto pt-16 md:pt-0 min-h-screen">
//         <div className="p-4 md:p-8 max-w-7xl mx-auto">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
//             <div>
//               <h1 className="text-2xl md:text-4xl font-bold text-black mb-2">
//                 Products Catalog
//               </h1>
//               <p className="text-gray-600 text-sm md:text-base">
//                 Add and manage your products
//               </p>
//             </div>
//             <Dialog open={open} onOpenChange={setOpen}>
//               <DialogTrigger asChild>
//                 <Button
//                   onClick={() => {
//                     setEditingId(null);
//                     setFormData({
//                       name: "",
//                       barcode: "",
//                       serialNumber: "",
//                       sellPrice: "",
//                       buyPrice: "",
//                     });
//                   }}
//                   className="bg-black hover:bg-gray-900 text-white border-0 w-full md:w-auto"
//                 >
//                   <Plus className="w-5 h-5 mr-2" />
//                   Add Product
//                 </Button>
//               </DialogTrigger>
//               <DialogContent className="bg-white border-gray-300 text-black w-full md:max-w-md">
//                 <DialogHeader>
//                   <DialogTitle className="text-xl text-black">
//                     {editingId ? "Edit Product" : "Add New Product"}
//                   </DialogTitle>
//                 </DialogHeader>
//                 <form onSubmit={handleSubmit} className="space-y-4">
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Product Name *
//                     </label>
//                     <Input
//                       placeholder="e.g., Super Biscuit"
//                       value={formData.name}
//                       onChange={(e) =>
//                         setFormData({ ...formData, name: e.target.value })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Barcode *
//                     </label>
//                     <Input
//                       placeholder="e.g., 123456789"
//                       value={formData.barcode}
//                       onChange={(e) =>
//                         setFormData({ ...formData, barcode: e.target.value })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Serial Number (Optional)
//                     </label>
//                     <Input
//                       placeholder="e.g., SKU123"
//                       value={formData.serialNumber}
//                       onChange={(e) =>
//                         setFormData({
//                           ...formData,
//                           serialNumber: e.target.value,
//                         })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                     />
//                   </div>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                     <div>
//                       <label className="text-sm text-gray-700 mb-1 block">
//                         Buy Price (PKR) *
//                       </label>
//                       <Input
//                         type="number"
//                         placeholder="5000"
//                         value={formData.buyPrice}
//                         onChange={(e) =>
//                           setFormData({ ...formData, buyPrice: e.target.value })
//                         }
//                         className="bg-white border-gray-300 text-black placeholder-gray-400"
//                         required
//                         step="0.01"
//                         min="0"
//                       />
//                     </div>
//                     <div>
//                       <label className="text-sm text-gray-700 mb-1 block">
//                         Sell Price (PKR) *
//                       </label>
//                       <Input
//                         type="number"
//                         placeholder="7500"
//                         value={formData.sellPrice}
//                         onChange={(e) =>
//                           setFormData({
//                             ...formData,
//                             sellPrice: e.target.value,
//                           })
//                         }
//                         className="bg-white border-gray-300 text-black placeholder-gray-400"
//                         required
//                         step="0.01"
//                         min="0"
//                       />
//                     </div>
//                   </div>
//                   <Button
//                     type="submit"
//                     className="w-full bg-black hover:bg-gray-900 text-white border-0"
//                   >
//                     {editingId ? "Update Product" : "Create Product"}
//                   </Button>
//                 </form>
//               </DialogContent>
//             </Dialog>
//           </div>
//           {loading ? (
//             <div className="flex justify-center items-center h-64">
//               <div className="text-gray-600">Loading products...</div>
//             </div>
//           ) : products.length === 0 ? (
//             <Card className="bg-gray-50 border-gray-200">
//               <CardContent className="pt-12 text-center">
//                 <Barcode className="w-12 h-12 text-gray-400 mx-auto mb-4" />
//                 <p className="text-gray-600">
//                   No products yet. Add your first product to get started.
//                 </p>
//               </CardContent>
//             </Card>
//           ) : (
//             <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
//               <Table>
//                 <TableHeader className="bg-gray-100 border-b border-gray-200">
//                   <TableRow>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Product Name
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden sm:table-cell">
//                       Barcode
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden md:table-cell">
//                       Serial
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Buy Price
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Sell Price
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Margin %
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden lg:table-cell">
//                       Added By
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Actions
//                     </TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {products.map((product) => {
//                     const sellPrice = product.sellPrice || product.price || 0;
//                     const buyPrice = product.buyPrice || 0;
//                     const margin =
//                       buyPrice > 0
//                         ? (((sellPrice - buyPrice) / buyPrice) * 100).toFixed(1)
//                         : 0;
//                     return (
//                       <TableRow
//                         key={product.id}
//                         className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
//                       >
//                         <TableCell className="text-black font-medium text-xs md:text-sm">
//                           {product.name}
//                         </TableCell>
//                         <TableCell className="text-gray-600 font-mono hidden sm:table-cell text-xs">
//                           {product.barcode}
//                         </TableCell>
//                         <TableCell className="text-gray-600 hidden md:table-cell text-xs">
//                           {product.serialNumber || "-"}
//                         </TableCell>
//                         <TableCell className="text-black text-xs md:text-sm">
//                           PKR {buyPrice.toLocaleString()}
//                         </TableCell>
//                         <TableCell className="text-black font-semibold text-xs md:text-sm">
//                           PKR {sellPrice.toLocaleString()}
//                         </TableCell>
//                         {/* <TableCell className={margin > 0 ? 'text-green-700 font-semibold text-xs md:text-sm' : 'text-black text-xs md:text-sm'}>{margin}%</TableCell> */}
//                         <TableCell
//                           className={
//                             Number(margin) > 0
//                               ? "text-green-700 font-semibold text-xs md:text-sm"
//                               : "text-black text-xs md:text-sm"
//                           }
//                         >
//                           {margin}%
//                         </TableCell>
//                         <TableCell className="text-gray-600 text-xs hidden lg:table-cell">
//                           {product.userEmail}
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex gap-1 md:gap-2">
//                             <Button
//                               size="sm"
//                               variant="outline"
//                               onClick={() => handleEdit(product)}
//                               className="border-gray-300 hover:bg-gray-100 hover:text-black p-1 h-8 w-8"
//                             >
//                               <Edit2 className="w-4 h-4" />
//                             </Button>
//                             <Button
//                               size="sm"
//                               variant="destructive"
//                               onClick={() => handleDelete(product.id!)}
//                               className="bg-red-50 hover:bg-red-100 border-0 text-red-600 p-1 h-8 w-8"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </Button>
//                           </div>
//                         </TableCell>
//                       </TableRow>
//                     );
//                   })}
//                 </TableBody>
//               </Table>
//             </div>
//           )}
//         </div>
//       </main>
//     </div>
//   );
// }
//correct without mobile mode form
//   "use client";
// import { useEffect, useState } from "react";
// import { useAuthState } from "react-firebase-hooks/auth";
// import { auth } from "@/lib/firebase";
// import {
//   getProducts,
//   addProduct,
//   updateProduct,
//   deleteProduct,
//   updateStoreProfile,
//   Product,
// } from "@/lib/firebase-service";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Sidebar } from "@/components/sidebar";
// import { Plus, Edit2, Trash2, Barcode, Package } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import Swal from "sweetalert2";
// export default function ProductsPage() {
//   const [user] = useAuthState(auth);
//   const { toast } = useToast();
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [open, setOpen] = useState(false);
//   const [stockOpen, setStockOpen] = useState(false);
//   const [editingId, setEditingId] = useState<string | null>(null);
//   const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
//   const [formData, setFormData] = useState({
//     name: "",
//     barcode: "",
//     serialNumber: "",
//     sellPrice: "",
//     buyPrice: "",
//   });
//   const [stockQuantity, setStockQuantity] = useState("0");
//   const [stockAction, setStockAction] = useState<'add' | 'set'>('add');
//   const [totalBuyValue, setTotalBuyValue] = useState<number>(0);
//   const [totalSellValue, setTotalSellValue] = useState<number>(0);
//   useEffect(() => {
//     const fetchProducts = async () => {
//       if (!user) return;
//       try {
//         const data = await getProducts(user.uid);
//         setProducts(data);
//         console.log("[v0] Products loaded:", data.length);
//         // Calculate totals with stock multiplication
//         const buyTotal = data.reduce((sum, product) => {
//           const buyPrice = product.buyPrice || 0;
//           const quantity = product.quantity || 0;
//           return sum + (buyPrice * quantity);
//         }, 0);
//         const sellTotal = data.reduce((sum, product) => {
//           const sellPrice = product.sellPrice || product.price || 0;
//           const quantity = product.quantity || 0;
//           return sum + (sellPrice * quantity);
//         }, 0);
//         setTotalBuyValue(buyTotal);
//         setTotalSellValue(sellTotal);
//         // Save to database
//         try {
//           await updateStoreProfile(user.uid, {
//             totalBuyValue: buyTotal,
//             totalSellValue: sellTotal
//           });
//           console.log('[v0] Total values saved to database');
//         } catch (err) {
//           console.error('[v0] Failed to update total values:', err);
//         }
//       } catch (error) {
//         console.error("[v0] Error fetching products:", error);
//         toast({
//           title: "Error",
//           description: "Failed to load products",
//           variant: "destructive",
//         });
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchProducts();
//   }, [user, toast]);
//   // Recalculate and save totals whenever products change
//   const recalcAndSaveTotals = async (productsList: Product[]) => {
//     const buyTotal = productsList.reduce((sum, product) => {
//       const buyPrice = product.buyPrice || 0;
//       const quantity = product.quantity || 0;
//       return sum + (buyPrice * quantity);
//     }, 0);
//     const sellTotal = productsList.reduce((sum, product) => {
//       const sellPrice = product.sellPrice || product.price || 0;
//       const quantity = product.quantity || 0;
//       return sum + (sellPrice * quantity);
//     }, 0);
//     setTotalBuyValue(buyTotal);
//     setTotalSellValue(sellTotal);
//     if (!user) return;
//     try {
//       await updateStoreProfile(user.uid, {
//         totalBuyValue: buyTotal,
//         totalSellValue: sellTotal
//       });
//     } catch (err) {
//       console.error('[v0] Error saving total values:', err);
//     }
//   };
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!user) return;
//     if (
//       !formData.name ||
//       !formData.barcode ||
//       !formData.sellPrice ||
//       !formData.buyPrice
//     ) {
//       toast({
//         title: "Error",
//         description: "Please fill all required fields",
//         variant: "destructive",
//       });
//       return;
//     }
//     try {
//       const productData = {
//         name: formData.name,
//         barcode: formData.barcode,
//         serialNumber: formData.serialNumber,
//         sellPrice: Number(formData.sellPrice),
//         buyPrice: Number(formData.buyPrice),
//         quantity: 0,
//         userId: user.uid,
//       };
//       let updatedProducts: Product[];
//       if (editingId) {
//         await updateProduct(user.uid, editingId, productData);
//         updatedProducts = products.map((p) =>
//           p.id === editingId ? { ...p, ...productData } : p
//         );
//         setProducts(updatedProducts);
//         await Swal.fire({
//           title: "Success!",
//           text: "Product updated successfully",
//           icon: "success",
//           confirmButtonColor: "#000000",
//         });
//       } else {
//         const newProduct = await addProduct(
//           productData,
//           user.email || undefined
//         );
//         updatedProducts = [...products, newProduct as Product];
//         setProducts(updatedProducts);
//         await Swal.fire({
//           title: "Success!",
//           text: "Product added successfully",
//           icon: "success",
//           confirmButtonColor: "#000000",
//         });
//       }
//       // Recalculate and save totals
//       await recalcAndSaveTotals(updatedProducts);
//       setFormData({
//         name: "",
//         barcode: "",
//         serialNumber: "",
//         sellPrice: "",
//         buyPrice: "",
//       });
//       setEditingId(null);
//       setOpen(false);
//     } catch (error) {
//       console.error("[v0] Error saving product:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to save product",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };
//   const handleEdit = (product: Product) => {
//     setFormData({
//       name: product.name,
//       barcode: product.barcode || "",
//       serialNumber: product.serialNumber || "",
//       sellPrice:
//         product.sellPrice?.toString() || product.price?.toString() || "",
//       buyPrice: product.buyPrice?.toString() || "",
//     });
//     setEditingId(product.id || null);
//     setOpen(true);
//   };
//   const handleDelete = async (productId: string) => {
//     if (!user) return;
//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "This product will be deleted permanently.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, delete it!",
//     });
//     if (!result.isConfirmed) return;
//     try {
//       await deleteProduct(user.uid, productId);
//       const updatedProducts = products.filter((p) => p.id !== productId);
//       setProducts(updatedProducts);
//       // Recalculate and save totals
//       await recalcAndSaveTotals(updatedProducts);
//       await Swal.fire({
//         title: "Deleted!",
//         text: "Product has been deleted.",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error deleting product:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to delete product",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };
//   const handleStockUpdate = async () => {
//     if (!user || !selectedProduct || stockQuantity === "" || Number(stockQuantity) < 0) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid quantity",
//         variant: "destructive"
//       });
//       return;
//     }
//     try {
//       const currentQty = selectedProduct.quantity || 0;
//       const qtyChange = Number(stockQuantity);
//       let newQuantity;
//       if (stockAction === 'add') {
//         newQuantity = currentQty + qtyChange;
//       } else {
//         // Set action - directly set the quantity
//         newQuantity = qtyChange;
//       }
//       if (newQuantity < 0) {
//         toast({
//           title: "Error",
//           description: "Stock cannot be negative",
//           variant: "destructive"
//         });
//         return;
//       }
//       // Prepare updated product object
//       const updatedProduct: Product = {
//         ...selectedProduct,
//         quantity: newQuantity,
//         buyPrice: selectedProduct.buyPrice || 0,
//         sellPrice: selectedProduct.sellPrice || selectedProduct.price || 0,
//       };
//       // Update product in Firebase
//       await updateProduct(user.uid, selectedProduct.id!, updatedProduct);
//       // Update local state
//       const updatedProducts = products.map(p =>
//         p.id === selectedProduct.id ? updatedProduct : p
//       );
//       setProducts(updatedProducts);
//       // Recalculate and save total inventory value
//       await recalcAndSaveTotals(updatedProducts);
//       toast({
//         title: "Success",
//         description: `Stock ${stockAction === 'add' ? 'added' : 'set'} successfully. New quantity: ${newQuantity}`
//       });
//       setStockOpen(false);
//       setStockQuantity("0");
//       setSelectedProduct(null);
//     } catch (error) {
//       console.error("[v0] Error updating stock:", error);
//       toast({
//         title: "Error",
//         description: "Failed to update stock",
//         variant: "destructive"
//       });
//     }
//   };
//   const openStockDialog = (product: Product, action: 'add' | 'set') => {
//     setSelectedProduct(product);
//     setStockAction(action);
//     setStockQuantity(action === 'add' ? '0' : (product.quantity || 0).toString());
//     setStockOpen(true);
//   };
//   const closeStockDialog = () => {
//     setStockOpen(false);
//     setSelectedProduct(null);
//     setStockQuantity("0");
//   };
//   return (
//     <div className="flex h-screen bg-white">
//       <Sidebar />
//       <main className="flex-1 md:ml-64 overflow-auto pt-16 md:pt-0 min-h-screen">
//         <div className="p-4 md:p-8 max-w-7xl mx-auto">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
//             <div>
//               <h1 className="text-2xl md:text-4xl font-bold text-black mb-2">
//                 Products Catalog
//               </h1>
//               <p className="text-gray-600 text-sm md:text-base">
//                 Add and manage your products
//               </p>
//             </div>
//             <Dialog open={open} onOpenChange={setOpen}>
//               <DialogTrigger asChild>
//                 <Button
//                   onClick={() => {
//                     setEditingId(null);
//                     setFormData({
//                       name: "",
//                       barcode: "",
//                       serialNumber: "",
//                       sellPrice: "",
//                       buyPrice: "",
//                     });
//                   }}
//                   className="bg-black hover:bg-gray-900 text-white border-0 w-full md:w-auto"
//                 >
//                   <Plus className="w-5 h-5 mr-2" />
//                   Add Product
//                 </Button>
//               </DialogTrigger>
//               <DialogContent className="bg-white border-gray-300 text-black w-full md:max-w-md">
//                 <DialogHeader>
//                   <DialogTitle className="text-xl text-black">
//                     {editingId ? "Edit Product" : "Add New Product"}
//                   </DialogTitle>
//                 </DialogHeader>
//                 <form onSubmit={handleSubmit} className="space-y-4">
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Product Name *
//                     </label>
//                     <Input
//                       placeholder="e.g., Super Biscuit"
//                       value={formData.name}
//                       onChange={(e) =>
//                         setFormData({ ...formData, name: e.target.value })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Barcode *
//                     </label>
//                     <Input
//                       placeholder="e.g., 123456789"
//                       value={formData.barcode}
//                       onChange={(e) =>
//                         setFormData({ ...formData, barcode: e.target.value })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Serial Number (Optional)
//                     </label>
//                     <Input
//                       placeholder="e.g., SKU123"
//                       value={formData.serialNumber}
//                       onChange={(e) =>
//                         setFormData({
//                           ...formData,
//                           serialNumber: e.target.value,
//                         })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                     />
//                   </div>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                     <div>
//                       <label className="text-sm text-gray-700 mb-1 block">
//                         Buy Price (PKR) *
//                       </label>
//                       <Input
//                         type="number"
//                         placeholder="5000"
//                         value={formData.buyPrice}
//                         onChange={(e) =>
//                           setFormData({ ...formData, buyPrice: e.target.value })
//                         }
//                         className="bg-white border-gray-300 text-black placeholder-gray-400"
//                         required
//                         step="0.01"
//                         min="0"
//                       />
//                     </div>
//                     <div>
//                       <label className="text-sm text-gray-700 mb-1 block">
//                         Sell Price (PKR) *
//                       </label>
//                       <Input
//                         type="number"
//                         placeholder="7500"
//                         value={formData.sellPrice}
//                         onChange={(e) =>
//                           setFormData({
//                             ...formData,
//                             sellPrice: e.target.value,
//                           })
//                         }
//                         className="bg-white border-gray-300 text-black placeholder-gray-400"
//                         required
//                         step="0.01"
//                         min="0"
//                       />
//                     </div>
//                   </div>
//                   <Button
//                     type="submit"
//                     className="w-full bg-black hover:bg-gray-900 text-white border-0"
//                   >
//                     {editingId ? "Update Product" : "Create Product"}
//                   </Button>
//                 </form>
//               </DialogContent>
//             </Dialog>
//           </div>
//           {/* Total Value Summary Cards */}
//           {products.length > 0 && (
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
//               <Card className="bg-white border-gray-200">
//                 <CardContent className="p-4">
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <p className="text-sm font-medium text-gray-600">Total Buy Value</p>
//                       <p className="text-2xl font-bold text-blue-600">PKR {totalBuyValue.toLocaleString()}</p>
//                       <p className="text-xs text-gray-500 mt-1">(Buy Price × Stock)</p>
//                     </div>
//                     <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
//                       <span className="text-blue-600 font-bold">B</span>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//               <Card className="bg-white border-gray-200">
//                 <CardContent className="p-4">
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <p className="text-sm font-medium text-gray-600">Total Sell Value</p>
//                       <p className="text-2xl font-bold text-green-600">PKR {totalSellValue.toLocaleString()}</p>
//                       <p className="text-xs text-gray-500 mt-1">(Sell Price × Stock)</p>
//                     </div>
//                     <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
//                       <span className="text-green-600 font-bold">S</span>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>
//           )}
//           {loading ? (
//             <div className="flex justify-center items-center h-64">
//               <div className="text-gray-600">Loading products...</div>
//             </div>
//           ) : products.length === 0 ? (
//             <Card className="bg-gray-50 border-gray-200">
//               <CardContent className="pt-12 text-center">
//                 <Barcode className="w-12 h-12 text-gray-400 mx-auto mb-4" />
//                 <p className="text-gray-600">
//                   No products yet. Add your first product to get started.
//                 </p>
//               </CardContent>
//             </Card>
//           ) : (
//             <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
//               <Table>
//                 <TableHeader className="bg-gray-100 border-b border-gray-200">
//                   <TableRow>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Product Name
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden sm:table-cell">
//                       Barcode
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden md:table-cell">
//                       Serial
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Stock
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Buy Price
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Sell Price
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Buy Value
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Sell Value
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Margin %
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden lg:table-cell">
//                       Added By
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Actions
//                     </TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {products.map((product) => {
//                     const sellPrice = product.sellPrice || product.price || 0;
//                     const buyPrice = product.buyPrice || 0;
//                     const stock = product.quantity || 0;
//                     const buyValue = buyPrice * stock;
//                     const sellValue = sellPrice * stock;
//                     const marginValue = buyPrice > 0 ? ((sellPrice - buyPrice) / buyPrice * 100) : 0;
//                     const margin = marginValue.toFixed(1);
//                     return (
//                       <TableRow
//                         key={product.id}
//                         className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
//                       >
//                         <TableCell className="text-black font-medium text-xs md:text-sm">
//                           {product.name}
//                         </TableCell>
//                         <TableCell className="text-gray-600 font-mono hidden sm:table-cell text-xs">
//                           {product.barcode}
//                         </TableCell>
//                         <TableCell className="text-gray-600 hidden md:table-cell text-xs">
//                           {product.serialNumber || "-"}
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex items-center gap-2">
//                             <span className={`px-2 py-1 rounded text-xs font-semibold ${
//                               stock > 10 ? 'bg-green-100 text-green-700' :
//                               stock > 0 ? 'bg-yellow-100 text-yellow-700' :
//                               'bg-red-100 text-red-700'
//                             }`}>
//                               {stock}
//                             </span>
//                             <Button
//                               size="sm"
//                               variant="outline"
//                               onClick={() => openStockDialog(product, 'set')}
//                               className="border-gray-300 hover:bg-gray-100 hover:text-black p-1 h-6 w-6"
//                               title="Adjust Stock"
//                             >
//                               <Package className="w-3 h-3" />
//                             </Button>
//                           </div>
//                         </TableCell>
//                         <TableCell className="text-black text-xs md:text-sm">
//                           PKR {buyPrice.toLocaleString()}
//                         </TableCell>
//                         <TableCell className="text-black font-semibold text-xs md:text-sm">
//                           PKR {sellPrice.toLocaleString()}
//                         </TableCell>
//                         <TableCell className="text-blue-600 font-semibold text-xs md:text-sm">
//                           PKR {buyValue.toLocaleString()}
//                         </TableCell>
//                         <TableCell className="text-green-600 font-semibold text-xs md:text-sm">
//                           PKR {sellValue.toLocaleString()}
//                         </TableCell>
//                         <TableCell
//                           className={
//                             marginValue > 0
//                               ? "text-green-700 font-semibold text-xs md:text-sm"
//                               : marginValue < 0
//                               ? "text-red-700 font-semibold text-xs md:text-sm"
//                               : "text-black text-xs md:text-sm"
//                           }
//                         >
//                           {margin}%
//                         </TableCell>
//                         <TableCell className="text-gray-600 text-xs hidden lg:table-cell">
//                           {product.userEmail}
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex gap-1 md:gap-2">
//                             <Button
//                               size="sm"
//                               variant="outline"
//                               onClick={() => handleEdit(product)}
//                               className="border-gray-300 hover:bg-gray-100 hover:text-black p-1 h-8 w-8"
//                             >
//                               <Edit2 className="w-4 h-4" />
//                             </Button>
//                             <Button
//                               size="sm"
//                               variant="destructive"
//                               onClick={() => handleDelete(product.id!)}
//                               className="bg-red-50 hover:bg-red-100 border-0 text-red-600 p-1 h-8 w-8"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </Button>
//                           </div>
//                         </TableCell>
//                       </TableRow>
//                     );
//                   })}
//                 </TableBody>
//               </Table>
//             </div>
//           )}
//           {/* Stock Update Dialog */}
//           <Dialog open={stockOpen} onOpenChange={closeStockDialog}>
//             <DialogContent className="bg-white border-gray-300 text-black w-full md:max-w-md">
//               <DialogHeader>
//                 <DialogTitle className="text-xl text-black">
//                   {stockAction === 'add' ? 'Add Stock' : 'Set Stock'} - {selectedProduct?.name}
//                 </DialogTitle>
//               </DialogHeader>
//               <div className="space-y-4">
//                 <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
//                   <p className="text-sm text-gray-700">
//                     Current Stock: <span className="font-semibold">{selectedProduct?.quantity || 0}</span>
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm text-gray-700 mb-2 block">
//                     {stockAction === 'add' ? 'Quantity to Add' : 'Set Stock To'}
//                   </label>
//                   <Input
//                     type="number"
//                     placeholder="0"
//                     value={stockQuantity}
//                     onChange={(e) => setStockQuantity(e.target.value)}
//                     className="bg-white border-gray-300 text-black placeholder-gray-400"
//                     min="0"
//                   />
//                 </div>
//                 {stockAction === 'add' && (
//                   <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
//                     <p className="text-sm text-blue-700">
//                       New stock will be: <span className="font-semibold">
//                         {(selectedProduct?.quantity || 0) + Number(stockQuantity)}
//                       </span>
//                     </p>
//                   </div>
//                 )}
//                 <div className="flex gap-2">
//                   <Button
//                     onClick={handleStockUpdate}
//                     className="flex-1 bg-black hover:bg-gray-900 text-white border-0"
//                   >
//                     {stockAction === 'add' ? 'Add Stock' : 'Set Stock'}
//                   </Button>
//                   <Button
//                     onClick={() => openStockDialog(selectedProduct!, 'add')}
//                     variant="outline"
//                     className="flex-1 border-gray-300"
//                   >
//                     {stockAction === 'add' ? 'Set Stock' : 'Add Stock'}
//                   </Button>
//                 </div>
//               </div>
//             </DialogContent>
//           </Dialog>
//         </div>
//       </main>
//     </div>
//   );
// }
// all correct without barcode optional
// "use client";
// import { useEffect, useState } from "react";
// import { useAuthState } from "react-firebase-hooks/auth";
// import { auth } from "@/lib/firebase";
// import {
//   getProducts,
//   addProduct,
//   updateProduct,
//   deleteProduct,
//   updateStoreProfile,
//   Product,
// } from "@/lib/firebase-service";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Sidebar } from "@/components/sidebar";
// import { Plus, Edit2, Trash2, Barcode, Package } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import Swal from "sweetalert2";
// export default function ProductsPage() {
//   const [user] = useAuthState(auth);
//   const { toast } = useToast();
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [open, setOpen] = useState(false);
//   const [stockOpen, setStockOpen] = useState(false);
//   const [editingId, setEditingId] = useState<string | null>(null);
//   const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
//   const [formData, setFormData] = useState({
//     name: "",
//     barcode: "",
//     serialNumber: "",
//     sellPrice: "",
//     buyPrice: "",
//   });
//   const [stockQuantity, setStockQuantity] = useState("0");
//   const [stockAction, setStockAction] = useState<'add' | 'set'>('add');
//   const [totalBuyValue, setTotalBuyValue] = useState<number>(0);
//   const [totalSellValue, setTotalSellValue] = useState<number>(0);
//   const [isMobile, setIsMobile] = useState(false);
//   // Detect mobile device and handle keyboard
//   useEffect(() => {
//     const checkMobile = () => {
//       setIsMobile(window.innerWidth < 768);
//     };
//     checkMobile();
//     window.addEventListener('resize', checkMobile);
//     // Handle keyboard show/hide on mobile
//     const handleResize = () => {
//       if (window.innerHeight < 500) {
//         // Keyboard is open
//         document.body.style.overflow = 'hidden';
//       } else {
//         // Keyboard is closed
//         document.body.style.overflow = 'auto';
//       }
//     };
//     window.addEventListener('resize', handleResize);
//     return () => {
//       window.removeEventListener('resize', checkMobile);
//       window.removeEventListener('resize', handleResize);
//       document.body.style.overflow = 'auto';
//     };
//   }, []);
//   useEffect(() => {
//     const fetchProducts = async () => {
//       if (!user) return;
//       try {
//         const data = await getProducts(user.uid);
//         setProducts(data);
//         console.log("[v0] Products loaded:", data.length);
//         // Calculate totals with stock multiplication
//         const buyTotal = data.reduce((sum, product) => {
//           const buyPrice = product.buyPrice || 0;
//           const quantity = product.quantity || 0;
//           return sum + (buyPrice * quantity);
//         }, 0);
//         const sellTotal = data.reduce((sum, product) => {
//           const sellPrice = product.sellPrice || product.price || 0;
//           const quantity = product.quantity || 0;
//           return sum + (sellPrice * quantity);
//         }, 0);
//         setTotalBuyValue(buyTotal);
//         setTotalSellValue(sellTotal);
//         // Save to database
//         try {
//           await updateStoreProfile(user.uid, {
//             totalBuyValue: buyTotal,
//             totalSellValue: sellTotal
//           });
//           console.log('[v0] Total values saved to database');
//         } catch (err) {
//           console.error('[v0] Failed to update total values:', err);
//         }
//       } catch (error) {
//         console.error("[v0] Error fetching products:", error);
//         toast({
//           title: "Error",
//           description: "Failed to load products",
//           variant: "destructive",
//         });
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchProducts();
//   }, [user, toast]);
//   // Recalculate and save totals whenever products change
//   const recalcAndSaveTotals = async (productsList: Product[]) => {
//     const buyTotal = productsList.reduce((sum, product) => {
//       const buyPrice = product.buyPrice || 0;
//       const quantity = product.quantity || 0;
//       return sum + (buyPrice * quantity);
//     }, 0);
//     const sellTotal = productsList.reduce((sum, product) => {
//       const sellPrice = product.sellPrice || product.price || 0;
//       const quantity = product.quantity || 0;
//       return sum + (sellPrice * quantity);
//     }, 0);
//     setTotalBuyValue(buyTotal);
//     setTotalSellValue(sellTotal);
//     if (!user) return;
//     try {
//       await updateStoreProfile(user.uid, {
//         totalBuyValue: buyTotal,
//         totalSellValue: sellTotal
//       });
//     } catch (err) {
//       console.error('[v0] Error saving total values:', err);
//     }
//   };
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!user) return;
//     if (
//       !formData.name ||
//       !formData.barcode ||
//       !formData.sellPrice ||
//       !formData.buyPrice
//     ) {
//       toast({
//         title: "Error",
//         description: "Please fill all required fields",
//         variant: "destructive",
//       });
//       return;
//     }
//     try {
//       const productData = {
//         name: formData.name,
//         barcode: formData.barcode,
//         serialNumber: formData.serialNumber,
//         sellPrice: Number(formData.sellPrice),
//         buyPrice: Number(formData.buyPrice),
//         quantity: 0,
//         userId: user.uid,
//       };
//       let updatedProducts: Product[];
//       if (editingId) {
//         await updateProduct(user.uid, editingId, productData);
//         updatedProducts = products.map((p) =>
//           p.id === editingId ? { ...p, ...productData } : p
//         );
//         setProducts(updatedProducts);
//         await Swal.fire({
//           title: "Success!",
//           text: "Product updated successfully",
//           icon: "success",
//           confirmButtonColor: "#000000",
//         });
//       } else {
//         const newProduct = await addProduct(
//           productData,
//           user.email || undefined
//         );
//         updatedProducts = [...products, newProduct as Product];
//         setProducts(updatedProducts);
//         await Swal.fire({
//           title: "Success!",
//           text: "Product added successfully",
//           icon: "success",
//           confirmButtonColor: "#000000",
//         });
//       }
//       // Recalculate and save totals
//       await recalcAndSaveTotals(updatedProducts);
//       setFormData({
//         name: "",
//         barcode: "",
//         serialNumber: "",
//         sellPrice: "",
//         buyPrice: "",
//       });
//       setEditingId(null);
//       setOpen(false);
//     } catch (error) {
//       console.error("[v0] Error saving product:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to save product",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };
//   const handleEdit = (product: Product) => {
//     setFormData({
//       name: product.name,
//       barcode: product.barcode || "",
//       serialNumber: product.serialNumber || "",
//       sellPrice:
//         product.sellPrice?.toString() || product.price?.toString() || "",
//       buyPrice: product.buyPrice?.toString() || "",
//     });
//     setEditingId(product.id || null);
//     setOpen(true);
//   };
//   const handleDelete = async (productId: string) => {
//     if (!user) return;
//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "This product will be deleted permanently.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, delete it!",
//     });
//     if (!result.isConfirmed) return;
//     try {
//       await deleteProduct(user.uid, productId);
//       const updatedProducts = products.filter((p) => p.id !== productId);
//       setProducts(updatedProducts);
//       // Recalculate and save totals
//       await recalcAndSaveTotals(updatedProducts);
//       await Swal.fire({
//         title: "Deleted!",
//         text: "Product has been deleted.",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error deleting product:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to delete product",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };
//   const handleStockUpdate = async () => {
//     if (!user || !selectedProduct || stockQuantity === "" || Number(stockQuantity) < 0) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid quantity",
//         variant: "destructive"
//       });
//       return;
//     }
//     try {
//       const currentQty = selectedProduct.quantity || 0;
//       const qtyChange = Number(stockQuantity);
//       let newQuantity;
//       if (stockAction === 'add') {
//         newQuantity = currentQty + qtyChange;
//       } else {
//         // Set action - directly set the quantity
//         newQuantity = qtyChange;
//       }
//       if (newQuantity < 0) {
//         toast({
//           title: "Error",
//           description: "Stock cannot be negative",
//           variant: "destructive"
//         });
//         return;
//       }
//       // Prepare updated product object
//       const updatedProduct: Product = {
//         ...selectedProduct,
//         quantity: newQuantity,
//         buyPrice: selectedProduct.buyPrice || 0,
//         sellPrice: selectedProduct.sellPrice || selectedProduct.price || 0,
//       };
//       // Update product in Firebase
//       await updateProduct(user.uid, selectedProduct.id!, updatedProduct);
//       // Update local state
//       const updatedProducts = products.map(p =>
//         p.id === selectedProduct.id ? updatedProduct : p
//       );
//       setProducts(updatedProducts);
//       // Recalculate and save total inventory value
//       await recalcAndSaveTotals(updatedProducts);
//       toast({
//         title: "Success",
//         description: `Stock ${stockAction === 'add' ? 'added' : 'set'} successfully. New quantity: ${newQuantity}`
//       });
//       setStockOpen(false);
//       setStockQuantity("0");
//       setSelectedProduct(null);
//     } catch (error) {
//       console.error("[v0] Error updating stock:", error);
//       toast({
//         title: "Error",
//         description: "Failed to update stock",
//         variant: "destructive"
//       });
//     }
//   };
//   const openStockDialog = (product: Product, action: 'add' | 'set') => {
//     setSelectedProduct(product);
//     setStockAction(action);
//     setStockQuantity(action === 'add' ? '0' : (product.quantity || 0).toString());
//     setStockOpen(true);
//   };
//   const closeStockDialog = () => {
//     setStockOpen(false);
//     setSelectedProduct(null);
//     setStockQuantity("0");
//   };
//   return (
//     <div className="flex h-screen bg-white">
//       <Sidebar />
//       <main className="flex-1 md:ml-64 overflow-auto pt-16 md:pt-0 min-h-screen">
//         <div className="p-4 md:p-8 max-w-7xl mx-auto">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
//             <div>
//               <h1 className="text-2xl md:text-4xl font-bold text-black mb-2">
//                 Products Catalog
//               </h1>
//               <p className="text-gray-600 text-sm md:text-base">
//                 Add and manage your products
//               </p>
//             </div>
//             <Dialog open={open} onOpenChange={setOpen}>
//               <DialogTrigger asChild>
//                 <Button
//                   onClick={() => {
//                     setEditingId(null);
//                     setFormData({
//                       name: "",
//                       barcode: "",
//                       serialNumber: "",
//                       sellPrice: "",
//                       buyPrice: "",
//                     });
//                   }}
//                   className="bg-black hover:bg-gray-900 text-white border-0 w-full md:w-auto"
//                 >
//                   <Plus className="w-5 h-5 mr-2" />
//                   Add Product
//                 </Button>
//               </DialogTrigger>
//               {/* <DialogContent className={`bg-white border-gray-300 text-black w-full max-w-md ${isMobile ? 'max-h-[80vh] overflow-y-auto fixed bottom-0 rounded-t-2xl rounded-b-none' : ''}`}> */}
//               <DialogContent className={`bg-white border-gray-300 text-black w-full max-w-md ${isMobile ? 'max-h-[80vh] overflow-y-auto fixed top-66 rounded-lg' : ''}`}>
//                 <DialogHeader className={isMobile ? 'sticky top-0 bg-white pt-4 pb-2 border-b border-gray-200' : ''}>
//                   <DialogTitle className="text-xl text-black">
//                     {editingId ? "Edit Product" : "Add New Product"}
//                   </DialogTitle>
//                 </DialogHeader>
//                 <form onSubmit={handleSubmit} className={`space-y-4 ${isMobile ? 'pb-4' : ''}`}>
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Product Name *
//                     </label>
//                     <Input
//                       placeholder="e.g., Super Biscuit"
//                       value={formData.name}
//                       onChange={(e) =>
//                         setFormData({ ...formData, name: e.target.value })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Barcode *
//                     </label>
//                     <Input
//                       placeholder="e.g., 123456789"
//                       value={formData.barcode}
//                       onChange={(e) =>
//                         setFormData({ ...formData, barcode: e.target.value })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Serial Number (Optional)
//                     </label>
//                     <Input
//                       placeholder="e.g., SKU123"
//                       value={formData.serialNumber}
//                       onChange={(e) =>
//                         setFormData({
//                           ...formData,
//                           serialNumber: e.target.value,
//                         })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                     />
//                   </div>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                     <div>
//                       <label className="text-sm text-gray-700 mb-1 block">
//                         Buy Price (PKR) *
//                       </label>
//                       <Input
//                         type="number"
//                         placeholder="5000"
//                         value={formData.buyPrice}
//                         onChange={(e) =>
//                           setFormData({ ...formData, buyPrice: e.target.value })
//                         }
//                         className="bg-white border-gray-300 text-black placeholder-gray-400"
//                         required
//                         step="0.01"
//                         min="0"
//                       />
//                     </div>
//                     <div>
//                       <label className="text-sm text-gray-700 mb-1 block">
//                         Sell Price (PKR) *
//                       </label>
//                       <Input
//                         type="number"
//                         placeholder="7500"
//                         value={formData.sellPrice}
//                         onChange={(e) =>
//                           setFormData({
//                             ...formData,
//                             sellPrice: e.target.value,
//                           })
//                         }
//                         className="bg-white border-gray-300 text-black placeholder-gray-400"
//                         required
//                         step="0.01"
//                         min="0"
//                       />
//                     </div>
//                   </div>
//                   <Button
//                     type="submit"
//                     className={`w-full bg-black hover:bg-gray-900 text-white border-0 ${isMobile ? 'sticky bottom-0' : ''}`}
//                   >
//                     {editingId ? "Update Product" : "Create Product"}
//                   </Button>
//                 </form>
//               </DialogContent>
//             </Dialog>
//           </div>
//           {/* Total Value Summary Cards */}
//           {products.length > 0 && (
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
//               <Card className="bg-white border-gray-200">
//                 <CardContent className="p-4">
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <p className="text-sm font-medium text-gray-600">Total Buy Value</p>
//                       <p className="text-2xl font-bold text-blue-600">PKR {totalBuyValue.toLocaleString()}</p>
//                       <p className="text-xs text-gray-500 mt-1">(Buy Price × Stock)</p>
//                     </div>
//                     <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
//                       <span className="text-blue-600 font-bold">B</span>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//               <Card className="bg-white border-gray-200">
//                 <CardContent className="p-4">
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <p className="text-sm font-medium text-gray-600">Total Sell Value</p>
//                       <p className="text-2xl font-bold text-green-600">PKR {totalSellValue.toLocaleString()}</p>
//                       <p className="text-xs text-gray-500 mt-1">(Sell Price × Stock)</p>
//                     </div>
//                     <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
//                       <span className="text-green-600 font-bold">S</span>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>
//           )}
//           {loading ? (
//             <div className="flex justify-center items-center h-64">
//               <div className="text-gray-600">Loading products...</div>
//             </div>
//           ) : products.length === 0 ? (
//             <Card className="bg-gray-50 border-gray-200">
//               <CardContent className="pt-12 text-center">
//                 <Barcode className="w-12 h-12 text-gray-400 mx-auto mb-4" />
//                 <p className="text-gray-600">
//                   No products yet. Add your first product to get started.
//                 </p>
//               </CardContent>
//             </Card>
//           ) : (
//             <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
//               <Table>
//                 <TableHeader className="bg-gray-100 border-b border-gray-200">
//                   <TableRow>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Product Name
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden sm:table-cell">
//                       Barcode
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden md:table-cell">
//                       Serial
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Stock
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Buy Price
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Sell Price
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Buy Value
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Sell Value
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Margin %
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden lg:table-cell">
//                       Added By
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Actions
//                     </TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {products.map((product) => {
//                     const sellPrice = product.sellPrice || product.price || 0;
//                     const buyPrice = product.buyPrice || 0;
//                     const stock = product.quantity || 0;
//                     const buyValue = buyPrice * stock;
//                     const sellValue = sellPrice * stock;
//                     const marginValue = buyPrice > 0 ? ((sellPrice - buyPrice) / buyPrice * 100) : 0;
//                     const margin = marginValue.toFixed(1);
//                     return (
//                       <TableRow
//                         key={product.id}
//                         className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
//                       >
//                         <TableCell className="text-black font-medium text-xs md:text-sm">
//                           {product.name}
//                         </TableCell>
//                         <TableCell className="text-gray-600 font-mono hidden sm:table-cell text-xs">
//                           {product.barcode}
//                         </TableCell>
//                         <TableCell className="text-gray-600 hidden md:table-cell text-xs">
//                           {product.serialNumber || "-"}
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex items-center gap-2">
//                             <span className={`px-2 py-1 rounded text-xs font-semibold ${
//                               stock > 10 ? 'bg-green-100 text-green-700' :
//                               stock > 0 ? 'bg-yellow-100 text-yellow-700' :
//                               'bg-red-100 text-red-700'
//                             }`}>
//                               {stock}
//                             </span>
//                             <Button
//                               size="sm"
//                               variant="outline"
//                               onClick={() => openStockDialog(product, 'set')}
//                               className="border-gray-300 hover:bg-gray-100 hover:text-black p-1 h-6 w-6"
//                               title="Adjust Stock"
//                             >
//                               <Package className="w-3 h-3" />
//                             </Button>
//                           </div>
//                         </TableCell>
//                         <TableCell className="text-black text-xs md:text-sm">
//                           PKR {buyPrice.toLocaleString()}
//                         </TableCell>
//                         <TableCell className="text-black font-semibold text-xs md:text-sm">
//                           PKR {sellPrice.toLocaleString()}
//                         </TableCell>
//                         <TableCell className="text-blue-600 font-semibold text-xs md:text-sm">
//                           PKR {buyValue.toLocaleString()}
//                         </TableCell>
//                         <TableCell className="text-green-600 font-semibold text-xs md:text-sm">
//                           PKR {sellValue.toLocaleString()}
//                         </TableCell>
//                         <TableCell
//                           className={
//                             marginValue > 0
//                               ? "text-green-700 font-semibold text-xs md:text-sm"
//                               : marginValue < 0
//                               ? "text-red-700 font-semibold text-xs md:text-sm"
//                               : "text-black text-xs md:text-sm"
//                           }
//                         >
//                           {margin}%
//                         </TableCell>
//                         <TableCell className="text-gray-600 text-xs hidden lg:table-cell">
//                           {product.userEmail}
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex gap-1 md:gap-2">
//                             <Button
//                               size="sm"
//                               variant="outline"
//                               onClick={() => handleEdit(product)}
//                               className="border-gray-300 hover:bg-gray-100 hover:text-black p-1 h-8 w-8"
//                             >
//                               <Edit2 className="w-4 h-4" />
//                             </Button>
//                             <Button
//                               size="sm"
//                               variant="destructive"
//                               onClick={() => handleDelete(product.id!)}
//                               className="bg-red-50 hover:bg-red-100 border-0 text-red-600 p-1 h-8 w-8"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </Button>
//                           </div>
//                         </TableCell>
//                       </TableRow>
//                     );
//                   })}
//                 </TableBody>
//               </Table>
//             </div>
//           )}
//           {/* Stock Update Dialog */}
//           <Dialog open={stockOpen} onOpenChange={closeStockDialog}>
//             <DialogContent className={`bg-white border-gray-300 text-black w-full max-w-md ${isMobile ? 'max-h-[80vh] overflow-y-auto fixed bottom-0 rounded-t-2xl rounded-b-none' : ''}`}>
//               <DialogHeader className={isMobile ? 'sticky top-0 bg-white pt-4 pb-2 border-b border-gray-200' : ''}>
//                 <DialogTitle className="text-xl text-black">
//                   {stockAction === 'add' ? 'Add Stock' : 'Set Stock'} - {selectedProduct?.name}
//                 </DialogTitle>
//               </DialogHeader>
//               <div className={`space-y-4 ${isMobile ? 'pb-4' : ''}`}>
//                 <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
//                   <p className="text-sm text-gray-700">
//                     Current Stock: <span className="font-semibold">{selectedProduct?.quantity || 0}</span>
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm text-gray-700 mb-2 block">
//                     {stockAction === 'add' ? 'Quantity to Add' : 'Set Stock To'}
//                   </label>
//                   <Input
//                     type="number"
//                     placeholder="0"
//                     value={stockQuantity}
//                     onChange={(e) => setStockQuantity(e.target.value)}
//                     className="bg-white border-gray-300 text-black placeholder-gray-400"
//                     min="0"
//                   />
//                 </div>
//                 {stockAction === 'add' && (
//                   <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
//                     <p className="text-sm text-blue-700">
//                       New stock will be: <span className="font-semibold">
//                         {(selectedProduct?.quantity || 0) + Number(stockQuantity)}
//                       </span>
//                     </p>
//                   </div>
//                 )}
//                 <div className="flex gap-2">
//                   <Button
//                     onClick={handleStockUpdate}
//                     className={`flex-1 bg-black hover:bg-gray-900 text-white border-0 ${isMobile ? 'sticky bottom-0' : ''}`}
//                   >
//                     {stockAction === 'add' ? 'Add Stock' : 'Set Stock'}
//                   </Button>
//                   <Button
//                     onClick={() => openStockDialog(selectedProduct!, 'add')}
//                     variant="outline"
//                     className="flex-1 border-gray-300"
//                   >
//                     {stockAction === 'add' ? 'Set Stock' : 'Add Stock'}
//                   </Button>
//                 </div>
//               </div>
//             </DialogContent>
//           </Dialog>
//         </div>
//       </main>
//     </div>
//   );
// }
//correct code without react toaster
// "use client";
// import { useEffect, useState } from "react";
// import { useAuthState } from "react-firebase-hooks/auth";
// import { auth } from "@/lib/firebase";
// import {
//   getProducts,
//   addProduct,
//   updateProduct,
//   deleteProduct,
//   updateStoreProfile,
//   Product,
// } from "@/lib/firebase-service";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Sidebar } from "@/components/sidebar";
// import { Plus, Edit2, Trash2, Barcode, Package } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import Swal from "sweetalert2";
// export default function ProductsPage() {
//   const [user] = useAuthState(auth);
//   const { toast } = useToast();
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [open, setOpen] = useState(false);
//   const [stockOpen, setStockOpen] = useState(false);
//   const [editingId, setEditingId] = useState<string | null>(null);
//   const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
//   const [formData, setFormData] = useState({
//     name: "",
//     barcode: "",
//     serialNumber: "",
//     sellPrice: "",
//     buyPrice: "",
//   });
//   const [stockQuantity, setStockQuantity] = useState("0");
//   const [stockAction, setStockAction] = useState<"add" | "set">("add");
//   const [totalBuyValue, setTotalBuyValue] = useState<number>(0);
//   const [totalSellValue, setTotalSellValue] = useState<number>(0);
//   const [isMobile, setIsMobile] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   // Detect mobile device and handle keyboard
//   useEffect(() => {
//     const checkMobile = () => {
//       setIsMobile(window.innerWidth < 768);
//     };
//     checkMobile();
//     window.addEventListener("resize", checkMobile);
//     // Handle keyboard show/hide on mobile
//     const handleResize = () => {
//       if (window.innerHeight < 500) {
//         // Keyboard is open
//         document.body.style.overflow = "hidden";
//       } else {
//         // Keyboard is closed
//         document.body.style.overflow = "auto";
//       }
//     };
//     window.addEventListener("resize", handleResize);
//     return () => {
//       window.removeEventListener("resize", checkMobile);
//       window.removeEventListener("resize", handleResize);
//       document.body.style.overflow = "auto";
//     };
//   }, []);
//   useEffect(() => {
//     const fetchProducts = async () => {
//       if (!user) return;
//       try {
//         const data = await getProducts(user.uid);
//         setProducts(data);
//         console.log("[v0] Products loaded:", data.length);
//         // Calculate totals with stock multiplication
//         const buyTotal = data.reduce((sum, product) => {
//           const buyPrice = product.buyPrice || 0;
//           const quantity = product.quantity || 0;
//           return sum + buyPrice * quantity;
//         }, 0);
//         const sellTotal = data.reduce((sum, product) => {
//           const sellPrice = product.sellPrice || product.price || 0;
//           const quantity = product.quantity || 0;
//           return sum + sellPrice * quantity;
//         }, 0);
//         setTotalBuyValue(buyTotal);
//         setTotalSellValue(sellTotal);
//         // Save to database
//         try {
//           await updateStoreProfile(user.uid, {
//             totalBuyValue: buyTotal,
//             totalSellValue: sellTotal,
//           });
//           console.log("[v0] Total values saved to database");
//         } catch (err) {
//           console.error("[v0] Failed to update total values:", err);
//         }
//       } catch (error) {
//         console.error("[v0] Error fetching products:", error);
//         toast({
//           title: "Error",
//           description: "Failed to load products",
//           variant: "destructive",
//         });
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchProducts();
//   }, [user, toast]);
//   // Recalculate and save totals whenever products change
//   const recalcAndSaveTotals = async (productsList: Product[]) => {
//     const buyTotal = productsList.reduce((sum, product) => {
//       const buyPrice = product.buyPrice || 0;
//       const quantity = product.quantity || 0;
//       return sum + buyPrice * quantity;
//     }, 0);
//     const sellTotal = productsList.reduce((sum, product) => {
//       const sellPrice = product.sellPrice || product.price || 0;
//       const quantity = product.quantity || 0;
//       return sum + sellPrice * quantity;
//     }, 0);
//     setTotalBuyValue(buyTotal);
//     setTotalSellValue(sellTotal);
//     if (!user) return;
//     try {
//       await updateStoreProfile(user.uid, {
//         totalBuyValue: buyTotal,
//         totalSellValue: sellTotal,
//       });
//     } catch (err) {
//       console.error("[v0] Error saving total values:", err);
//     }
//   };
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!user || isSubmitting) return;
//     if (!formData.name || !formData.sellPrice || !formData.buyPrice) {
//       toast({
//         title: "Error",
//         description: "Please fill all required fields",
//         variant: "destructive",
//       });
//       return;
//     }
//     setIsSubmitting(true);
//     try {
//       const productData = {
//         name: formData.name,
//         barcode: formData.barcode || "",
//         serialNumber: formData.serialNumber,
//         sellPrice: Number(formData.sellPrice),
//         buyPrice: Number(formData.buyPrice),
//         quantity: 0,
//         userId: user.uid,
//       };
//       let updatedProducts: Product[];
//       if (editingId) {
//         await updateProduct(user.uid, editingId, productData);
//         updatedProducts = products.map((p) =>
//           p.id === editingId ? { ...p, ...productData } : p
//         );
//         setProducts(updatedProducts);
//         // Auto close SweetAlert after 2 seconds
//         Swal.fire({
//           title: "Success!",
//           text: "Product updated successfully",
//           icon: "success",
//           confirmButtonColor: "#000000",
//           timer: 2000,
//           showConfirmButton: false,
//         });
//       } else {
//         const newProduct = await addProduct(
//           productData,
//           user.email || undefined
//         );
//         updatedProducts = [...products, newProduct as Product];
//         setProducts(updatedProducts);
//         // Auto close SweetAlert after 2 seconds
//         Swal.fire({
//           title: "Success!",
//           text: "Product added successfully",
//           icon: "success",
//           confirmButtonColor: "#000000",
//           timer: 2000,
//           showConfirmButton: false,
//         });
//       }
//       // Recalculate and save totals
//       await recalcAndSaveTotals(updatedProducts);
//       setFormData({
//         name: "",
//         barcode: "",
//         serialNumber: "",
//         sellPrice: "",
//         buyPrice: "",
//       });
//       setEditingId(null);
//       setOpen(false);
//     } catch (error) {
//       console.error("[v0] Error saving product:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to save product",
//         icon: "error",
//         confirmButtonColor: "#000000",
//         timer: 3000,
//         showConfirmButton: false,
//       });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };
//   const handleEdit = (product: Product) => {
//     setFormData({
//       name: product.name,
//       barcode: product.barcode || "",
//       serialNumber: product.serialNumber || "",
//       sellPrice:
//         product.sellPrice?.toString() || product.price?.toString() || "",
//       buyPrice: product.buyPrice?.toString() || "",
//     });
//     setEditingId(product.id || null);
//     setOpen(true);
//   };
//   const handleDelete = async (productId: string) => {
//     if (!user) return;
//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "This product will be deleted permanently.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, delete it!",
//     });
//     if (!result.isConfirmed) return;
//     try {
//       await deleteProduct(user.uid, productId);
//       const updatedProducts = products.filter((p) => p.id !== productId);
//       setProducts(updatedProducts);
//       // Recalculate and save totals
//       await recalcAndSaveTotals(updatedProducts);
//       // Auto close SweetAlert after 2 seconds
//       Swal.fire({
//         title: "Deleted!",
//         text: "Product has been deleted.",
//         icon: "success",
//         confirmButtonColor: "#000000",
//         timer: 2000,
//         showConfirmButton: false,
//       });
//     } catch (error) {
//       console.error("[v0] Error deleting product:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to delete product",
//         icon: "error",
//         confirmButtonColor: "#000000",
//         timer: 3000,
//         showConfirmButton: false,
//       });
//     }
//   };
//   const handleStockUpdate = async () => {
//     if (
//       !user ||
//       !selectedProduct ||
//       stockQuantity === "" ||
//       Number(stockQuantity) < 0
//     ) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid quantity",
//         variant: "destructive",
//       });
//       return;
//     }
//     try {
//       const currentQty = selectedProduct.quantity || 0;
//       const qtyChange = Number(stockQuantity);
//       let newQuantity;
//       if (stockAction === "add") {
//         newQuantity = currentQty + qtyChange;
//       } else {
//         // Set action - directly set the quantity
//         newQuantity = qtyChange;
//       }
//       if (newQuantity < 0) {
//         toast({
//           title: "Error",
//           description: "Stock cannot be negative",
//           variant: "destructive",
//         });
//         return;
//       }
//       // Prepare updated product object
//       const updatedProduct: Product = {
//         ...selectedProduct,
//         quantity: newQuantity,
//         buyPrice: selectedProduct.buyPrice || 0,
//         sellPrice: selectedProduct.sellPrice || selectedProduct.price || 0,
//       };
//       // Update product in Firebase
//       await updateProduct(user.uid, selectedProduct.id!, updatedProduct);
//       // Update local state
//       const updatedProducts = products.map((p) =>
//         p.id === selectedProduct.id ? updatedProduct : p
//       );
//       setProducts(updatedProducts);
//       // Recalculate and save total inventory value
//       await recalcAndSaveTotals(updatedProducts);
//       toast({
//         title: "Success",
//         description: `Stock ${
//           stockAction === "add" ? "added" : "set"
//         } successfully. New quantity: ${newQuantity}`,
//       });
//       setStockOpen(false);
//       setStockQuantity("0");
//       setSelectedProduct(null);
//     } catch (error) {
//       console.error("[v0] Error updating stock:", error);
//       toast({
//         title: "Error",
//         description: "Failed to update stock",
//         variant: "destructive",
//       });
//     }
//   };
//   const openStockDialog = (product: Product, action: "add" | "set") => {
//     setSelectedProduct(product);
//     setStockAction(action);
//     setStockQuantity(
//       action === "add" ? "0" : (product.quantity || 0).toString()
//     );
//     setStockOpen(true);
//   };
//   const closeStockDialog = () => {
//     setStockOpen(false);
//     setSelectedProduct(null);
//     setStockQuantity("0");
//   };
//   return (
//     <div className="flex h-screen bg-white">
//       <Sidebar />
//       <main className="flex-1 md:ml-64 overflow-auto pt-16 md:pt-0 min-h-screen">
//         <div className="p-4 md:p-8 max-w-7xl mx-auto">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
//             <div>
//               <h1 className="text-2xl md:text-4xl font-bold text-black mb-2">
//                 Products Catalog
//               </h1>
//               <p className="text-gray-600 text-sm md:text-base">
//                 Add and manage your products
//               </p>
//             </div>
//             <Dialog open={open} onOpenChange={setOpen}>
//               <DialogTrigger asChild>
//                 <Button
//                   onClick={() => {
//                     setEditingId(null);
//                     setFormData({
//                       name: "",
//                       barcode: "",
//                       serialNumber: "",
//                       sellPrice: "",
//                       buyPrice: "",
//                     });
//                   }}
//                   className="bg-black hover:bg-gray-900 text-white border-0 w-full md:w-auto"
//                 >
//                   <Plus className="w-5 h-5 mr-2" />
//                   Add Product
//                 </Button>
//               </DialogTrigger>
//               {/* <DialogContent className={`bg-white border-gray-300 text-black w-full max-w-md ${isMobile ? 'max-h-[80vh] overflow-y-auto fixed top-4 rounded-lg' : ''}`}> */}
//               <DialogContent
//                 className={`bg-white border-gray-300 text-black w-full max-w-md ${
//                   isMobile
//                     ? "max-h-[80vh] overflow-y-auto fixed top-4 left-1/2 -translate-x-1/2 translate-y-0 rounded-lg"
//                     : ""
//                 }`}
//               >
//                 <DialogHeader
//                   className={
//                     isMobile
//                       ? "sticky top-0 bg-white pt-4 pb-2 border-b border-gray-200"
//                       : ""
//                   }
//                 >
//                   <DialogTitle className="text-xl text-black">
//                     {editingId ? "Edit Product" : "Add New Product"}
//                   </DialogTitle>
//                 </DialogHeader>
//                 <form
//                   onSubmit={handleSubmit}
//                   className={`space-y-4 ${isMobile ? "pb-4" : ""}`}
//                 >
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Product Name *
//                     </label>
//                     <Input
//                       placeholder="e.g., Super Biscuit"
//                       value={formData.name}
//                       onChange={(e) =>
//                         setFormData({ ...formData, name: e.target.value })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                       required
//                     />
//                   </div>
//                   {/* <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Barcode (Optional)
//                     </label>
//                     <Input
//                       placeholder="e.g., 123456789"
//                       value={formData.barcode}
//                       onChange={(e) =>
//                         setFormData({ ...formData, barcode: e.target.value })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                     />
//                   </div> */}
//                   <div>
//                     <label className="text-sm text-gray-700 mb-1 block">
//                       Serial Number (Optional)
//                     </label>
//                     <Input
//                       placeholder="e.g., SKU123"
//                       value={formData.serialNumber}
//                       onChange={(e) =>
//                         setFormData({
//                           ...formData,
//                           serialNumber: e.target.value,
//                         })
//                       }
//                       className="bg-white border-gray-300 text-black placeholder-gray-400"
//                     />
//                   </div>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                     <div>
//                       <label className="text-sm text-gray-700 mb-1 block">
//                         Buy Price (PKR) *
//                       </label>
//                       <Input
//                         type="number"
//                         placeholder="5000"
//                         value={formData.buyPrice}
//                         onChange={(e) =>
//                           setFormData({ ...formData, buyPrice: e.target.value })
//                         }
//                         className="bg-white border-gray-300 text-black placeholder-gray-400"
//                         required
//                         step="0.01"
//                         min="0"
//                       />
//                     </div>
//                     <div>
//                       <label className="text-sm text-gray-700 mb-1 block">
//                         Sell Price (PKR) *
//                       </label>
//                       <Input
//                         type="number"
//                         placeholder="7500"
//                         value={formData.sellPrice}
//                         onChange={(e) =>
//                           setFormData({
//                             ...formData,
//                             sellPrice: e.target.value,
//                           })
//                         }
//                         className="bg-white border-gray-300 text-black placeholder-gray-400"
//                         required
//                         step="0.01"
//                         min="0"
//                       />
//                     </div>
//                   </div>
//                   <Button
//                     type="submit"
//                     disabled={isSubmitting}
//                     className={`w-full bg-black hover:bg-gray-900 text-white border-0 ${
//                       isMobile ? "sticky bottom-0" : ""
//                     } ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""}`}
//                   >
//                     {isSubmitting
//                       ? "Saving..."
//                       : editingId
//                       ? "Update Product"
//                       : "Create Product"}
//                   </Button>
//                 </form>
//               </DialogContent>
//             </Dialog>
//           </div>
//           {/* Total Value Summary Cards */}
//           {products.length > 0 && (
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
//               <Card className="bg-white border-gray-200">
//                 <CardContent className="p-4">
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <p className="text-sm font-medium text-gray-600">
//                         Total Buy Value
//                       </p>
//                       <p className="text-2xl font-bold text-blue-600">
//                         PKR {totalBuyValue.toLocaleString()}
//                       </p>
//                       <p className="text-xs text-gray-500 mt-1">
//                         (Buy Price × Stock)
//                       </p>
//                     </div>
//                     <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
//                       <span className="text-blue-600 font-bold">B</span>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//               <Card className="bg-white border-gray-200">
//                 <CardContent className="p-4">
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <p className="text-sm font-medium text-gray-600">
//                         Total Sell Value
//                       </p>
//                       <p className="text-2xl font-bold text-green-600">
//                         PKR {totalSellValue.toLocaleString()}
//                       </p>
//                       <p className="text-xs text-gray-500 mt-1">
//                         (Sell Price × Stock)
//                       </p>
//                     </div>
//                     <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
//                       <span className="text-green-600 font-bold">S</span>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>
//           )}
//           {loading ? (
//             <div className="flex justify-center items-center h-64">
//               <div className="text-gray-600">Loading products...</div>
//             </div>
//           ) : products.length === 0 ? (
//             <Card className="bg-gray-50 border-gray-200">
//               <CardContent className="pt-12 text-center">
//                 <Barcode className="w-12 h-12 text-gray-400 mx-auto mb-4" />
//                 <p className="text-gray-600">
//                   No products yet. Add your first product to get started.
//                 </p>
//               </CardContent>
//             </Card>
//           ) : (
//             <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
//               <Table>
//                 <TableHeader className="bg-gray-100 border-b border-gray-200">
//                   <TableRow>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Product Name
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden sm:table-cell">
//                       Barcode
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden md:table-cell">
//                       Serial
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Stock
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Buy Price
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Sell Price
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Buy Value
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Sell Value
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Margin %
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden lg:table-cell">
//                       Added By
//                     </TableHead>
//                     <TableHead className="text-black font-semibold text-xs md:text-sm">
//                       Actions
//                     </TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {products.map((product) => {
//                     const sellPrice = product.sellPrice || product.price || 0;
//                     const buyPrice = product.buyPrice || 0;
//                     const stock = product.quantity || 0;
//                     const buyValue = buyPrice * stock;
//                     const sellValue = sellPrice * stock;
//                     const marginValue =
//                       buyPrice > 0
//                         ? ((sellPrice - buyPrice) / buyPrice) * 100
//                         : 0;
//                     const margin = marginValue.toFixed(1);
//                     return (
//                       <TableRow
//                         key={product.id}
//                         className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
//                       >
//                         <TableCell className="text-black font-medium text-xs md:text-sm">
//                           {product.name}
//                         </TableCell>
//                         <TableCell className="text-gray-600 font-mono hidden sm:table-cell text-xs">
//                           {product.barcode || "-"}
//                         </TableCell>
//                         <TableCell className="text-gray-600 hidden md:table-cell text-xs">
//                           {product.serialNumber || "-"}
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex items-center gap-2">
//                             <span
//                               className={`px-2 py-1 rounded text-xs font-semibold ${
//                                 stock > 10
//                                   ? "bg-green-100 text-green-700"
//                                   : stock > 0
//                                   ? "bg-yellow-100 text-yellow-700"
//                                   : "bg-red-100 text-red-700"
//                               }`}
//                             >
//                               {stock}
//                             </span>
//                             <Button
//                               size="sm"
//                               variant="outline"
//                               onClick={() => openStockDialog(product, "set")}
//                               className="border-gray-300 hover:bg-gray-100 hover:text-black p-1 h-6 w-6"
//                               title="Adjust Stock"
//                             >
//                               <Package className="w-3 h-3" />
//                             </Button>
//                           </div>
//                         </TableCell>
//                         <TableCell className="text-black text-xs md:text-sm">
//                           PKR {buyPrice.toLocaleString()}
//                         </TableCell>
//                         <TableCell className="text-black font-semibold text-xs md:text-sm">
//                           PKR {sellPrice.toLocaleString()}
//                         </TableCell>
//                         <TableCell className="text-blue-600 font-semibold text-xs md:text-sm">
//                           PKR {buyValue.toLocaleString()}
//                         </TableCell>
//                         <TableCell className="text-green-600 font-semibold text-xs md:text-sm">
//                           PKR {sellValue.toLocaleString()}
//                         </TableCell>
//                         <TableCell
//                           className={
//                             marginValue > 0
//                               ? "text-green-700 font-semibold text-xs md:text-sm"
//                               : marginValue < 0
//                               ? "text-red-700 font-semibold text-xs md:text-sm"
//                               : "text-black text-xs md:text-sm"
//                           }
//                         >
//                           {margin}%
//                         </TableCell>
//                         <TableCell className="text-gray-600 text-xs hidden lg:table-cell">
//                           {product.userEmail}
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex gap-1 md:gap-2">
//                             <Button
//                               size="sm"
//                               variant="outline"
//                               onClick={() => handleEdit(product)}
//                               className="border-gray-300 hover:bg-gray-100 hover:text-black p-1 h-8 w-8"
//                             >
//                               <Edit2 className="w-4 h-4" />
//                             </Button>
//                             <Button
//                               size="sm"
//                               variant="destructive"
//                               onClick={() => handleDelete(product.id!)}
//                               className="bg-red-50 hover:bg-red-100 border-0 text-red-600 p-1 h-8 w-8"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </Button>
//                           </div>
//                         </TableCell>
//                       </TableRow>
//                     );
//                   })}
//                 </TableBody>
//               </Table>
//             </div>
//           )}
//           {/* Stock Update Dialog */}
//           <Dialog open={stockOpen} onOpenChange={closeStockDialog}>
//             <DialogContent
//               className={`bg-white border-gray-300 text-black w-full max-w-md
//     ${
//       isMobile
//         ? "max-h-[80vh] overflow-y-auto fixed top-4 left-1/2 -translate-x-1/2 translate-y-0 rounded-lg"
//         : ""
//     }`}
//             >
//               <DialogHeader
//                 className={
//                   isMobile
//                     ? "sticky top-0 bg-white pt-4 pb-2 border-b border-gray-200"
//                     : ""
//                 }
//               >
//                 <DialogTitle className="text-xl text-black">
//                   {stockAction === "add" ? "Add Stock" : "Set Stock"} -{" "}
//                   {selectedProduct?.name}
//                 </DialogTitle>
//               </DialogHeader>
//               <div className={`space-y-4 ${isMobile ? "pb-4" : ""}`}>
//                 <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
//                   <p className="text-sm text-gray-700">
//                     Current Stock:{" "}
//                     <span className="font-semibold">
//                       {selectedProduct?.quantity || 0}
//                     </span>
//                   </p>
//                 </div>
//                 <div>
//                   <label className="text-sm text-gray-700 mb-2 block">
//                     {stockAction === "add" ? "Quantity to Add" : "Set Stock To"}
//                   </label>
//                   <Input
//                     type="number"
//                     placeholder="0"
//                     value={stockQuantity}
//                     onChange={(e) => setStockQuantity(e.target.value)}
//                     className="bg-white border-gray-300 text-black placeholder-gray-400"
//                     min="0"
//                   />
//                 </div>
//                 {stockAction === "add" && (
//                   <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
//                     <p className="text-sm text-blue-700">
//                       New stock will be:{" "}
//                       <span className="font-semibold">
//                         {(selectedProduct?.quantity || 0) +
//                           Number(stockQuantity)}
//                       </span>
//                     </p>
//                   </div>
//                 )}
//                 <div className="flex gap-2">
//                   <Button
//                     onClick={handleStockUpdate}
//                     className={`flex-1 bg-black hover:bg-gray-900 text-white border-0 ${
//                       isMobile ? "sticky bottom-0" : ""
//                     }`}
//                   >
//                     {stockAction === "add" ? "Add Stock" : "Set Stock"}
//                   </Button>
//                   <Button
//                     onClick={() =>
//                       openStockDialog(
//                         selectedProduct!,
//                         stockAction === "add" ? "set" : "add"
//                       )
//                     }
//                     variant="outline"
//                     className="flex-1 border-gray-300"
//                   >
//                     {stockAction === "add" ? "Set Stock" : "Add Stock"}
//                   </Button>
//                 </div>
//               </div>
//             </DialogContent>
//           </Dialog>
//         </div>
//       </main>
//     </div>
//   );
// }
__turbopack_context__.s([
    "default",
    ()=>ProductsPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$firebase$2d$hooks$2f$auth$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-firebase-hooks/auth/dist/index.esm.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/firebase.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/firebase-service.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/input.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/card.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/table.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/dialog.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$sidebar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/sidebar.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/plus.js [app-ssr] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pen$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Edit2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/pen.js [app-ssr] (ecmascript) <export default as Edit2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-ssr] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$barcode$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Barcode$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/barcode.js [app-ssr] (ecmascript) <export default as Barcode>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/package.js [app-ssr] (ecmascript) <export default as Package>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$toastify$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-toastify/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/sweetalert2/dist/sweetalert2.esm.all.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
function ProductsPage() {
    const [user] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$firebase$2d$hooks$2f$auth$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAuthState"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["auth"]);
    const [products, setProducts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [stockOpen, setStockOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [editingId, setEditingId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [selectedProduct, setSelectedProduct] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [formData, setFormData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        name: "",
        barcode: "",
        serialNumber: "",
        sellPrice: "",
        buyPrice: ""
    });
    const [stockQuantity, setStockQuantity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("0");
    const [stockAction, setStockAction] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("add");
    const [totalBuyValue, setTotalBuyValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [totalSellValue, setTotalSellValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [isMobile, setIsMobile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isSubmitting, setIsSubmitting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // Detect mobile device and handle keyboard
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const checkMobile = ()=>{
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener("resize", checkMobile);
        // Handle keyboard show/hide on mobile
        const handleResize = ()=>{
            if (window.innerHeight < 500) {
                // Keyboard is open
                document.body.style.overflow = "hidden";
            } else {
                // Keyboard is closed
                document.body.style.overflow = "auto";
            }
        };
        window.addEventListener("resize", handleResize);
        return ()=>{
            window.removeEventListener("resize", checkMobile);
            window.removeEventListener("resize", handleResize);
            document.body.style.overflow = "auto";
        };
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const fetchProducts = async ()=>{
            if (!user) return;
            try {
                const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getProducts"])(user.uid);
                setProducts(data);
                console.log("[v0] Products loaded:", data.length);
                // Calculate totals with stock multiplication
                const buyTotal = data.reduce((sum, product)=>{
                    const buyPrice = product.buyPrice || 0;
                    const quantity = product.quantity || 0;
                    return sum + buyPrice * quantity;
                }, 0);
                const sellTotal = data.reduce((sum, product)=>{
                    const sellPrice = product.sellPrice || product.price || 0;
                    const quantity = product.quantity || 0;
                    return sum + sellPrice * quantity;
                }, 0);
                setTotalBuyValue(buyTotal);
                setTotalSellValue(sellTotal);
                // Save to database
                try {
                    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["updateStoreProfile"])(user.uid, {
                        totalBuyValue: buyTotal,
                        totalSellValue: sellTotal
                    });
                    console.log("[v0] Total values saved to database");
                } catch (err) {
                    console.error("[v0] Failed to update total values:", err);
                }
            } catch (error) {
                console.error("[v0] Error fetching products:", error);
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$toastify$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].error("Failed to load products");
            } finally{
                setLoading(false);
            }
        };
        fetchProducts();
    }, [
        user
    ]);
    // Recalculate and save totals whenever products change
    const recalcAndSaveTotals = async (productsList)=>{
        const buyTotal = productsList.reduce((sum, product)=>{
            const buyPrice = product.buyPrice || 0;
            const quantity = product.quantity || 0;
            return sum + buyPrice * quantity;
        }, 0);
        const sellTotal = productsList.reduce((sum, product)=>{
            const sellPrice = product.sellPrice || product.price || 0;
            const quantity = product.quantity || 0;
            return sum + sellPrice * quantity;
        }, 0);
        setTotalBuyValue(buyTotal);
        setTotalSellValue(sellTotal);
        if (!user) return;
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["updateStoreProfile"])(user.uid, {
                totalBuyValue: buyTotal,
                totalSellValue: sellTotal
            });
        } catch (err) {
            console.error("[v0] Error saving total values:", err);
        }
    };
    const handleSubmit = async (e)=>{
        e.preventDefault();
        if (!user || isSubmitting) return;
        if (!formData.name || !formData.sellPrice || !formData.buyPrice) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$toastify$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].error("Please fill all required fields");
            return;
        }
        setIsSubmitting(true);
        try {
            const productData = {
                name: formData.name,
                barcode: formData.barcode || "",
                serialNumber: formData.serialNumber,
                sellPrice: Number(formData.sellPrice),
                buyPrice: Number(formData.buyPrice),
                quantity: 0,
                userId: user.uid
            };
            let updatedProducts;
            if (editingId) {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["updateProduct"])(user.uid, editingId, productData);
                updatedProducts = products.map((p)=>p.id === editingId ? {
                        ...p,
                        ...productData
                    } : p);
                setProducts(updatedProducts);
                // Auto close SweetAlert after 2 seconds
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                    title: "Success!",
                    text: "Product updated successfully",
                    icon: "success",
                    confirmButtonColor: "#000000",
                    timer: 2000,
                    showConfirmButton: false
                });
            } else {
                const newProduct = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addProduct"])(productData, user.email || undefined);
                updatedProducts = [
                    ...products,
                    newProduct
                ];
                setProducts(updatedProducts);
                // Auto close SweetAlert after 2 seconds
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                    title: "Success!",
                    text: "Product added successfully",
                    icon: "success",
                    confirmButtonColor: "#000000",
                    timer: 2000,
                    showConfirmButton: false
                });
            }
            // Recalculate and save totals
            await recalcAndSaveTotals(updatedProducts);
            setFormData({
                name: "",
                barcode: "",
                serialNumber: "",
                sellPrice: "",
                buyPrice: ""
            });
            setEditingId(null);
            setOpen(false);
        } catch (error) {
            console.error("[v0] Error saving product:", error);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                title: "Error!",
                text: "Failed to save product",
                icon: "error",
                confirmButtonColor: "#000000",
                timer: 3000,
                showConfirmButton: false
            });
        } finally{
            setIsSubmitting(false);
        }
    };
    const handleEdit = (product)=>{
        setFormData({
            name: product.name,
            barcode: product.barcode || "",
            serialNumber: product.serialNumber || "",
            sellPrice: product.sellPrice?.toString() || product.price?.toString() || "",
            buyPrice: product.buyPrice?.toString() || ""
        });
        setEditingId(product.id || null);
        setOpen(true);
    };
    const handleDelete = async (productId)=>{
        if (!user) return;
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
            title: "Are you sure?",
            text: "This product will be deleted permanently.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#000000",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        });
        if (!result.isConfirmed) return;
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deleteProduct"])(user.uid, productId);
            const updatedProducts = products.filter((p)=>p.id !== productId);
            setProducts(updatedProducts);
            // Recalculate and save totals
            await recalcAndSaveTotals(updatedProducts);
            // Auto close SweetAlert after 2 seconds
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                title: "Deleted!",
                text: "Product has been deleted.",
                icon: "success",
                confirmButtonColor: "#000000",
                timer: 2000,
                showConfirmButton: false
            });
        } catch (error) {
            console.error("[v0] Error deleting product:", error);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                title: "Error!",
                text: "Failed to delete product",
                icon: "error",
                confirmButtonColor: "#000000",
                timer: 3000,
                showConfirmButton: false
            });
        }
    };
    const handleStockUpdate = async ()=>{
        if (!user || !selectedProduct || stockQuantity === "" || Number(stockQuantity) < 0) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$toastify$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].error("Please enter a valid quantity");
            return;
        }
        try {
            const currentQty = selectedProduct.quantity || 0;
            const qtyChange = Number(stockQuantity);
            let newQuantity;
            if (stockAction === "add") {
                newQuantity = currentQty + qtyChange;
            } else {
                // Set action - directly set the quantity
                newQuantity = qtyChange;
            }
            if (newQuantity < 0) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$toastify$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].error("Stock cannot be negative");
                return;
            }
            // Prepare updated product object
            const updatedProduct = {
                ...selectedProduct,
                quantity: newQuantity,
                buyPrice: selectedProduct.buyPrice || 0,
                sellPrice: selectedProduct.sellPrice || selectedProduct.price || 0
            };
            // Update product in Firebase
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["updateProduct"])(user.uid, selectedProduct.id, updatedProduct);
            // Update local state
            const updatedProducts = products.map((p)=>p.id === selectedProduct.id ? updatedProduct : p);
            setProducts(updatedProducts);
            // Recalculate and save total inventory value
            await recalcAndSaveTotals(updatedProducts);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$toastify$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].success(`Stock ${stockAction === "add" ? "added" : "set"} successfully. New quantity: ${newQuantity}`);
            setStockOpen(false);
            setStockQuantity("0");
            setSelectedProduct(null);
        } catch (error) {
            console.error("[v0] Error updating stock:", error);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$toastify$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].error("Failed to update stock");
        }
    };
    const openStockDialog = (product, action)=>{
        setSelectedProduct(product);
        setStockAction(action);
        setStockQuantity(action === "add" ? "0" : (product.quantity || 0).toString());
        setStockOpen(true);
    };
    const closeStockDialog = ()=>{
        setStockOpen(false);
        setSelectedProduct(null);
        setStockQuantity("0");
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex h-screen bg-white",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$sidebar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Sidebar"], {}, void 0, false, {
                fileName: "[project]/app/products/page.tsx",
                lineNumber: 3204,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "flex-1 md:ml-64 overflow-auto pt-16 md:pt-0 min-h-screen",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-4 md:p-8 max-w-7xl mx-auto",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            className: "text-2xl md:text-4xl font-bold text-black mb-2",
                                            children: "Products Catalog"
                                        }, void 0, false, {
                                            fileName: "[project]/app/products/page.tsx",
                                            lineNumber: 3209,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-gray-600 text-sm md:text-base",
                                            children: "Add and manage your products"
                                        }, void 0, false, {
                                            fileName: "[project]/app/products/page.tsx",
                                            lineNumber: 3212,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/products/page.tsx",
                                    lineNumber: 3208,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Dialog"], {
                                    open: open,
                                    onOpenChange: setOpen,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogTrigger"], {
                                            asChild: true,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                onClick: ()=>{
                                                    setEditingId(null);
                                                    setFormData({
                                                        name: "",
                                                        barcode: "",
                                                        serialNumber: "",
                                                        sellPrice: "",
                                                        buyPrice: ""
                                                    });
                                                },
                                                className: "bg-black hover:bg-gray-900 text-white border-0 w-full md:w-auto",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                        className: "w-5 h-5 mr-2"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/products/page.tsx",
                                                        lineNumber: 3231,
                                                        columnNumber: 19
                                                    }, this),
                                                    "Add Product"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/products/page.tsx",
                                                lineNumber: 3218,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/products/page.tsx",
                                            lineNumber: 3217,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogContent"], {
                                            className: `bg-white border-gray-300 text-black w-full max-w-md ${isMobile ? "max-h-[80vh] overflow-y-auto fixed top-4 left-1/2 -translate-x-1/2 translate-y-0 rounded-lg" : ""}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogHeader"], {
                                                    className: isMobile ? "sticky top-0 bg-white pt-4 pb-2 border-b border-gray-200" : "",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogTitle"], {
                                                        className: "text-xl text-black",
                                                        children: editingId ? "Edit Product" : "Add New Product"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/products/page.tsx",
                                                        lineNumber: 3249,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/products/page.tsx",
                                                    lineNumber: 3242,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                                    onSubmit: handleSubmit,
                                                    className: `space-y-4 ${isMobile ? "pb-4" : ""}`,
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                    className: "text-sm text-gray-700 mb-1 block",
                                                                    children: "Product Name *"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/products/page.tsx",
                                                                    lineNumber: 3258,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                                                    placeholder: "e.g., Super Biscuit",
                                                                    value: formData.name,
                                                                    onChange: (e)=>setFormData({
                                                                            ...formData,
                                                                            name: e.target.value
                                                                        }),
                                                                    className: "bg-white border-gray-300 text-black placeholder-gray-400",
                                                                    required: true
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/products/page.tsx",
                                                                    lineNumber: 3261,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/products/page.tsx",
                                                            lineNumber: 3257,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                    className: "text-sm text-gray-700 mb-1 block",
                                                                    children: "Serial Number (Optional)"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/products/page.tsx",
                                                                    lineNumber: 3272,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                                                    placeholder: "e.g., SKU123",
                                                                    value: formData.serialNumber,
                                                                    onChange: (e)=>setFormData({
                                                                            ...formData,
                                                                            serialNumber: e.target.value
                                                                        }),
                                                                    className: "bg-white border-gray-300 text-black placeholder-gray-400"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/products/page.tsx",
                                                                    lineNumber: 3275,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/products/page.tsx",
                                                            lineNumber: 3271,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "text-sm text-gray-700 mb-1 block",
                                                                            children: "Buy Price (PKR) *"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/products/page.tsx",
                                                                            lineNumber: 3289,
                                                                            columnNumber: 23
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                                                            type: "number",
                                                                            placeholder: "5000",
                                                                            value: formData.buyPrice,
                                                                            onChange: (e)=>setFormData({
                                                                                    ...formData,
                                                                                    buyPrice: e.target.value
                                                                                }),
                                                                            className: "bg-white border-gray-300 text-black placeholder-gray-400",
                                                                            required: true,
                                                                            step: "0.01",
                                                                            min: "0"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/products/page.tsx",
                                                                            lineNumber: 3292,
                                                                            columnNumber: 23
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/products/page.tsx",
                                                                    lineNumber: 3288,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "text-sm text-gray-700 mb-1 block",
                                                                            children: "Sell Price (PKR) *"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/products/page.tsx",
                                                                            lineNumber: 3306,
                                                                            columnNumber: 23
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                                                            type: "number",
                                                                            placeholder: "7500",
                                                                            value: formData.sellPrice,
                                                                            onChange: (e)=>setFormData({
                                                                                    ...formData,
                                                                                    sellPrice: e.target.value
                                                                                }),
                                                                            className: "bg-white border-gray-300 text-black placeholder-gray-400",
                                                                            required: true,
                                                                            step: "0.01",
                                                                            min: "0"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/products/page.tsx",
                                                                            lineNumber: 3309,
                                                                            columnNumber: 23
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/products/page.tsx",
                                                                    lineNumber: 3305,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/products/page.tsx",
                                                            lineNumber: 3287,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                            type: "submit",
                                                            disabled: isSubmitting,
                                                            className: `w-full bg-black hover:bg-gray-900 text-white border-0 ${isMobile ? "sticky bottom-0" : ""} ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""}`,
                                                            children: isSubmitting ? "Saving..." : editingId ? "Update Product" : "Create Product"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/products/page.tsx",
                                                            lineNumber: 3326,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/products/page.tsx",
                                                    lineNumber: 3253,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/products/page.tsx",
                                            lineNumber: 3235,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/products/page.tsx",
                                    lineNumber: 3216,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/products/page.tsx",
                            lineNumber: 3207,
                            columnNumber: 11
                        }, this),
                        products.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 md:grid-cols-2 gap-4 mb-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                                    className: "bg-white border-gray-200",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                                        className: "p-4",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between items-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm font-medium text-gray-600",
                                                            children: "Total Buy Value"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/products/page.tsx",
                                                            lineNumber: 3351,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-2xl font-bold text-blue-600",
                                                            children: [
                                                                "PKR ",
                                                                totalBuyValue.toLocaleString()
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/products/page.tsx",
                                                            lineNumber: 3354,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs text-gray-500 mt-1",
                                                            children: "(Buy Price × Stock)"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/products/page.tsx",
                                                            lineNumber: 3357,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/products/page.tsx",
                                                    lineNumber: 3350,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-blue-600 font-bold",
                                                        children: "B"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/products/page.tsx",
                                                        lineNumber: 3362,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/products/page.tsx",
                                                    lineNumber: 3361,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/products/page.tsx",
                                            lineNumber: 3349,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/products/page.tsx",
                                        lineNumber: 3348,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/products/page.tsx",
                                    lineNumber: 3347,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                                    className: "bg-white border-gray-200",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                                        className: "p-4",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between items-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm font-medium text-gray-600",
                                                            children: "Total Sell Value"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/products/page.tsx",
                                                            lineNumber: 3372,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-2xl font-bold text-green-600",
                                                            children: [
                                                                "PKR ",
                                                                totalSellValue.toLocaleString()
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/products/page.tsx",
                                                            lineNumber: 3375,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs text-gray-500 mt-1",
                                                            children: "(Sell Price × Stock)"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/products/page.tsx",
                                                            lineNumber: 3378,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/products/page.tsx",
                                                    lineNumber: 3371,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-10 h-10 bg-green-100 rounded-full flex items-center justify-center",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-green-600 font-bold",
                                                        children: "S"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/products/page.tsx",
                                                        lineNumber: 3383,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/products/page.tsx",
                                                    lineNumber: 3382,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/products/page.tsx",
                                            lineNumber: 3370,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/products/page.tsx",
                                        lineNumber: 3369,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/products/page.tsx",
                                    lineNumber: 3368,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/products/page.tsx",
                            lineNumber: 3346,
                            columnNumber: 13
                        }, this),
                        loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex justify-center items-center h-64",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-gray-600",
                                children: "Loading products..."
                            }, void 0, false, {
                                fileName: "[project]/app/products/page.tsx",
                                lineNumber: 3393,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/products/page.tsx",
                            lineNumber: 3392,
                            columnNumber: 13
                        }, this) : products.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                            className: "bg-gray-50 border-gray-200",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                                className: "pt-12 text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$barcode$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Barcode$3e$__["Barcode"], {
                                        className: "w-12 h-12 text-gray-400 mx-auto mb-4"
                                    }, void 0, false, {
                                        fileName: "[project]/app/products/page.tsx",
                                        lineNumber: 3398,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-gray-600",
                                        children: "No products yet. Add your first product to get started."
                                    }, void 0, false, {
                                        fileName: "[project]/app/products/page.tsx",
                                        lineNumber: 3399,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/products/page.tsx",
                                lineNumber: 3397,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/products/page.tsx",
                            lineNumber: 3396,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "overflow-x-auto rounded-lg border border-gray-200 bg-white",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Table"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHeader"], {
                                        className: "bg-gray-100 border-b border-gray-200",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableRow"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                    className: "text-black font-semibold text-xs md:text-sm",
                                                    children: "Product Name"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/products/page.tsx",
                                                    lineNumber: 3409,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                    className: "text-black font-semibold text-xs md:text-sm hidden sm:table-cell",
                                                    children: "Barcode"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/products/page.tsx",
                                                    lineNumber: 3412,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                    className: "text-black font-semibold text-xs md:text-sm hidden md:table-cell",
                                                    children: "Serial"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/products/page.tsx",
                                                    lineNumber: 3415,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                    className: "text-black font-semibold text-xs md:text-sm",
                                                    children: "Stock"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/products/page.tsx",
                                                    lineNumber: 3418,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                    className: "text-black font-semibold text-xs md:text-sm",
                                                    children: "Buy Price"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/products/page.tsx",
                                                    lineNumber: 3421,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                    className: "text-black font-semibold text-xs md:text-sm",
                                                    children: "Sell Price"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/products/page.tsx",
                                                    lineNumber: 3424,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                    className: "text-black font-semibold text-xs md:text-sm",
                                                    children: "Buy Value"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/products/page.tsx",
                                                    lineNumber: 3427,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                    className: "text-black font-semibold text-xs md:text-sm",
                                                    children: "Sell Value"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/products/page.tsx",
                                                    lineNumber: 3430,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                    className: "text-black font-semibold text-xs md:text-sm",
                                                    children: "Margin %"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/products/page.tsx",
                                                    lineNumber: 3433,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                    className: "text-black font-semibold text-xs md:text-sm hidden lg:table-cell",
                                                    children: "Added By"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/products/page.tsx",
                                                    lineNumber: 3436,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                    className: "text-black font-semibold text-xs md:text-sm",
                                                    children: "Actions"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/products/page.tsx",
                                                    lineNumber: 3439,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/products/page.tsx",
                                            lineNumber: 3408,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/products/page.tsx",
                                        lineNumber: 3407,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableBody"], {
                                        children: products.map((product)=>{
                                            const sellPrice = product.sellPrice || product.price || 0;
                                            const buyPrice = product.buyPrice || 0;
                                            const stock = product.quantity || 0;
                                            const buyValue = buyPrice * stock;
                                            const sellValue = sellPrice * stock;
                                            const marginValue = buyPrice > 0 ? (sellPrice - buyPrice) / buyPrice * 100 : 0;
                                            const margin = marginValue.toFixed(1);
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableRow"], {
                                                className: "border-b border-gray-200 hover:bg-gray-50 transition-colors",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                        className: "text-black font-medium text-xs md:text-sm",
                                                        children: product.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/products/page.tsx",
                                                        lineNumber: 3462,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                        className: "text-gray-600 font-mono hidden sm:table-cell text-xs",
                                                        children: product.barcode || "-"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/products/page.tsx",
                                                        lineNumber: 3465,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                        className: "text-gray-600 hidden md:table-cell text-xs",
                                                        children: product.serialNumber || "-"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/products/page.tsx",
                                                        lineNumber: 3468,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center gap-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: `px-2 py-1 rounded text-xs font-semibold ${stock > 10 ? "bg-green-100 text-green-700" : stock > 0 ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700"}`,
                                                                    children: stock
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/products/page.tsx",
                                                                    lineNumber: 3473,
                                                                    columnNumber: 29
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                    size: "sm",
                                                                    variant: "outline",
                                                                    onClick: ()=>openStockDialog(product, "set"),
                                                                    className: "border-gray-300 hover:bg-gray-100 hover:text-black p-1 h-6 w-6",
                                                                    title: "Adjust Stock",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"], {
                                                                        className: "w-3 h-3"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/products/page.tsx",
                                                                        lineNumber: 3491,
                                                                        columnNumber: 31
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/products/page.tsx",
                                                                    lineNumber: 3484,
                                                                    columnNumber: 29
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/products/page.tsx",
                                                            lineNumber: 3472,
                                                            columnNumber: 27
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/products/page.tsx",
                                                        lineNumber: 3471,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                        className: "text-black text-xs md:text-sm",
                                                        children: [
                                                            "PKR ",
                                                            buyPrice.toLocaleString()
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/products/page.tsx",
                                                        lineNumber: 3495,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                        className: "text-black font-semibold text-xs md:text-sm",
                                                        children: [
                                                            "PKR ",
                                                            sellPrice.toLocaleString()
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/products/page.tsx",
                                                        lineNumber: 3498,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                        className: "text-blue-600 font-semibold text-xs md:text-sm",
                                                        children: [
                                                            "PKR ",
                                                            buyValue.toLocaleString()
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/products/page.tsx",
                                                        lineNumber: 3501,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                        className: "text-green-600 font-semibold text-xs md:text-sm",
                                                        children: [
                                                            "PKR ",
                                                            sellValue.toLocaleString()
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/products/page.tsx",
                                                        lineNumber: 3504,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                        className: marginValue > 0 ? "text-green-700 font-semibold text-xs md:text-sm" : marginValue < 0 ? "text-red-700 font-semibold text-xs md:text-sm" : "text-black text-xs md:text-sm",
                                                        children: [
                                                            margin,
                                                            "%"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/products/page.tsx",
                                                        lineNumber: 3507,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                        className: "text-gray-600 text-xs hidden lg:table-cell",
                                                        children: product.userEmail
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/products/page.tsx",
                                                        lineNumber: 3518,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex gap-1 md:gap-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                    size: "sm",
                                                                    variant: "outline",
                                                                    onClick: ()=>handleEdit(product),
                                                                    className: "border-gray-300 hover:bg-gray-100 hover:text-black p-1 h-8 w-8",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pen$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Edit2$3e$__["Edit2"], {
                                                                        className: "w-4 h-4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/products/page.tsx",
                                                                        lineNumber: 3529,
                                                                        columnNumber: 31
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/products/page.tsx",
                                                                    lineNumber: 3523,
                                                                    columnNumber: 29
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                    size: "sm",
                                                                    variant: "destructive",
                                                                    onClick: ()=>handleDelete(product.id),
                                                                    className: "bg-red-50 hover:bg-red-100 border-0 text-red-600 p-1 h-8 w-8",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                                                        className: "w-4 h-4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/products/page.tsx",
                                                                        lineNumber: 3537,
                                                                        columnNumber: 31
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/products/page.tsx",
                                                                    lineNumber: 3531,
                                                                    columnNumber: 29
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/products/page.tsx",
                                                            lineNumber: 3522,
                                                            columnNumber: 27
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/products/page.tsx",
                                                        lineNumber: 3521,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, product.id, true, {
                                                fileName: "[project]/app/products/page.tsx",
                                                lineNumber: 3458,
                                                columnNumber: 23
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/app/products/page.tsx",
                                        lineNumber: 3444,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/products/page.tsx",
                                lineNumber: 3406,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/products/page.tsx",
                            lineNumber: 3405,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Dialog"], {
                            open: stockOpen,
                            onOpenChange: closeStockDialog,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogContent"], {
                                className: `bg-white border-gray-300 text-black w-full max-w-md
    ${isMobile ? "max-h-[80vh] overflow-y-auto fixed top-4 left-1/2 -translate-x-1/2 translate-y-0 rounded-lg" : ""}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogHeader"], {
                                        className: isMobile ? "sticky top-0 bg-white pt-4 pb-2 border-b border-gray-200" : "",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogTitle"], {
                                            className: "text-xl text-black",
                                            children: [
                                                stockAction === "add" ? "Add Stock" : "Set Stock",
                                                " -",
                                                " ",
                                                selectedProduct?.name
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/products/page.tsx",
                                            lineNumber: 3566,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/products/page.tsx",
                                        lineNumber: 3559,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `space-y-4 ${isMobile ? "pb-4" : ""}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "p-3 bg-gray-50 rounded-lg border border-gray-200",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm text-gray-700",
                                                    children: [
                                                        "Current Stock:",
                                                        " ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-semibold",
                                                            children: selectedProduct?.quantity || 0
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/products/page.tsx",
                                                            lineNumber: 3575,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/products/page.tsx",
                                                    lineNumber: 3573,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/app/products/page.tsx",
                                                lineNumber: 3572,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "text-sm text-gray-700 mb-2 block",
                                                        children: stockAction === "add" ? "Quantity to Add" : "Set Stock To"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/products/page.tsx",
                                                        lineNumber: 3582,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                                        type: "number",
                                                        placeholder: "0",
                                                        value: stockQuantity,
                                                        onChange: (e)=>setStockQuantity(e.target.value),
                                                        className: "bg-white border-gray-300 text-black placeholder-gray-400",
                                                        min: "0"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/products/page.tsx",
                                                        lineNumber: 3585,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/products/page.tsx",
                                                lineNumber: 3581,
                                                columnNumber: 17
                                            }, this),
                                            stockAction === "add" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "p-3 bg-blue-50 rounded-lg border border-blue-200",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm text-blue-700",
                                                    children: [
                                                        "New stock will be:",
                                                        " ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-semibold",
                                                            children: (selectedProduct?.quantity || 0) + Number(stockQuantity)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/products/page.tsx",
                                                            lineNumber: 3599,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/products/page.tsx",
                                                    lineNumber: 3597,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/app/products/page.tsx",
                                                lineNumber: 3596,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                        onClick: handleStockUpdate,
                                                        className: `flex-1 bg-black hover:bg-gray-900 text-white border-0 ${isMobile ? "sticky bottom-0" : ""}`,
                                                        children: stockAction === "add" ? "Add Stock" : "Set Stock"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/products/page.tsx",
                                                        lineNumber: 3608,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                        onClick: ()=>openStockDialog(selectedProduct, stockAction === "add" ? "set" : "add"),
                                                        variant: "outline",
                                                        className: "flex-1 border-gray-300",
                                                        children: stockAction === "add" ? "Set Stock" : "Add Stock"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/products/page.tsx",
                                                        lineNumber: 3616,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/products/page.tsx",
                                                lineNumber: 3607,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/products/page.tsx",
                                        lineNumber: 3571,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/products/page.tsx",
                                lineNumber: 3551,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/products/page.tsx",
                            lineNumber: 3550,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$toastify$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ToastContainer"], {
                            position: "top-right",
                            autoClose: 3000,
                            hideProgressBar: false,
                            newestOnTop: false,
                            closeOnClick: true,
                            rtl: false,
                            pauseOnFocusLoss: true,
                            draggable: true,
                            pauseOnHover: true,
                            theme: "light"
                        }, void 0, false, {
                            fileName: "[project]/app/products/page.tsx",
                            lineNumber: 3634,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/products/page.tsx",
                    lineNumber: 3206,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/products/page.tsx",
                lineNumber: 3205,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/products/page.tsx",
        lineNumber: 3203,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__3932ec65._.js.map