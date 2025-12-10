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
"[project]/components/ui/select.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Select",
    ()=>Select,
    "SelectContent",
    ()=>SelectContent,
    "SelectGroup",
    ()=>SelectGroup,
    "SelectItem",
    ()=>SelectItem,
    "SelectLabel",
    ()=>SelectLabel,
    "SelectScrollDownButton",
    ()=>SelectScrollDownButton,
    "SelectScrollUpButton",
    ()=>SelectScrollUpButton,
    "SelectSeparator",
    ()=>SelectSeparator,
    "SelectTrigger",
    ()=>SelectTrigger,
    "SelectValue",
    ()=>SelectValue
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-select/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as CheckIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDownIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-ssr] (ecmascript) <export default as ChevronDownIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUpIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-up.js [app-ssr] (ecmascript) <export default as ChevronUpIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
function Select({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Root"], {
        "data-slot": "select",
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/select.tsx",
        lineNumber: 12,
        columnNumber: 10
    }, this);
}
function SelectGroup({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Group"], {
        "data-slot": "select-group",
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/select.tsx",
        lineNumber: 18,
        columnNumber: 10
    }, this);
}
function SelectValue({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Value"], {
        "data-slot": "select-value",
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/select.tsx",
        lineNumber: 24,
        columnNumber: 10
    }, this);
}
function SelectTrigger({ className, size = 'default', children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Trigger"], {
        "data-slot": "select-trigger",
        "data-size": size,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
        ...props,
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Icon"], {
                asChild: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDownIcon$3e$__["ChevronDownIcon"], {
                    className: "size-4 opacity-50"
                }, void 0, false, {
                    fileName: "[project]/components/ui/select.tsx",
                    lineNumber: 47,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/ui/select.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui/select.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
function SelectContent({ className, children, position = 'popper', ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Portal"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Content"], {
            "data-slot": "select-content",
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border shadow-md', position === 'popper' && 'data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1', className),
            position: position,
            ...props,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SelectScrollUpButton, {}, void 0, false, {
                    fileName: "[project]/components/ui/select.tsx",
                    lineNumber: 72,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Viewport"], {
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('p-1', position === 'popper' && 'h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1'),
                    children: children
                }, void 0, false, {
                    fileName: "[project]/components/ui/select.tsx",
                    lineNumber: 73,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SelectScrollDownButton, {}, void 0, false, {
                    fileName: "[project]/components/ui/select.tsx",
                    lineNumber: 82,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/ui/select.tsx",
            lineNumber: 61,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ui/select.tsx",
        lineNumber: 60,
        columnNumber: 5
    }, this);
}
function SelectLabel({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Label"], {
        "data-slot": "select-label",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('text-muted-foreground px-2 py-1.5 text-xs', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/select.tsx",
        lineNumber: 93,
        columnNumber: 5
    }, this);
}
function SelectItem({ className, children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Item"], {
        "data-slot": "select-item",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("focus:bg-accent focus:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", className),
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute right-2 flex size-3.5 items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ItemIndicator"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckIcon$3e$__["CheckIcon"], {
                        className: "size-4"
                    }, void 0, false, {
                        fileName: "[project]/components/ui/select.tsx",
                        lineNumber: 117,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/ui/select.tsx",
                    lineNumber: 116,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/ui/select.tsx",
                lineNumber: 115,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ItemText"], {
                children: children
            }, void 0, false, {
                fileName: "[project]/components/ui/select.tsx",
                lineNumber: 120,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui/select.tsx",
        lineNumber: 107,
        columnNumber: 5
    }, this);
}
function SelectSeparator({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Separator"], {
        "data-slot": "select-separator",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('bg-border pointer-events-none -mx-1 my-1 h-px', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/select.tsx",
        lineNumber: 130,
        columnNumber: 5
    }, this);
}
function SelectScrollUpButton({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollUpButton"], {
        "data-slot": "select-scroll-up-button",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('flex cursor-default items-center justify-center py-1', className),
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUpIcon$3e$__["ChevronUpIcon"], {
            className: "size-4"
        }, void 0, false, {
            fileName: "[project]/components/ui/select.tsx",
            lineNumber: 151,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ui/select.tsx",
        lineNumber: 143,
        columnNumber: 5
    }, this);
}
function SelectScrollDownButton({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollDownButton"], {
        "data-slot": "select-scroll-down-button",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('flex cursor-default items-center justify-center py-1', className),
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDownIcon$3e$__["ChevronDownIcon"], {
            className: "size-4"
        }, void 0, false, {
            fileName: "[project]/components/ui/select.tsx",
            lineNumber: 169,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ui/select.tsx",
        lineNumber: 161,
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
"[project]/hooks/use-toast.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "reducer",
    ()=>reducer,
    "toast",
    ()=>toast,
    "useToast",
    ()=>useToast
]);
// Inspired by react-hot-toast library
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
const TOAST_LIMIT = 1;
const TOAST_REMOVE_DELAY = 1000000;
const actionTypes = {
    ADD_TOAST: 'ADD_TOAST',
    UPDATE_TOAST: 'UPDATE_TOAST',
    DISMISS_TOAST: 'DISMISS_TOAST',
    REMOVE_TOAST: 'REMOVE_TOAST'
};
let count = 0;
function genId() {
    count = (count + 1) % Number.MAX_SAFE_INTEGER;
    return count.toString();
}
const toastTimeouts = new Map();
const addToRemoveQueue = (toastId)=>{
    if (toastTimeouts.has(toastId)) {
        return;
    }
    const timeout = setTimeout(()=>{
        toastTimeouts.delete(toastId);
        dispatch({
            type: 'REMOVE_TOAST',
            toastId: toastId
        });
    }, TOAST_REMOVE_DELAY);
    toastTimeouts.set(toastId, timeout);
};
const reducer = (state, action)=>{
    switch(action.type){
        case 'ADD_TOAST':
            return {
                ...state,
                toasts: [
                    action.toast,
                    ...state.toasts
                ].slice(0, TOAST_LIMIT)
            };
        case 'UPDATE_TOAST':
            return {
                ...state,
                toasts: state.toasts.map((t)=>t.id === action.toast.id ? {
                        ...t,
                        ...action.toast
                    } : t)
            };
        case 'DISMISS_TOAST':
            {
                const { toastId } = action;
                // ! Side effects ! - This could be extracted into a dismissToast() action,
                // but I'll keep it here for simplicity
                if (toastId) {
                    addToRemoveQueue(toastId);
                } else {
                    state.toasts.forEach((toast)=>{
                        addToRemoveQueue(toast.id);
                    });
                }
                return {
                    ...state,
                    toasts: state.toasts.map((t)=>t.id === toastId || toastId === undefined ? {
                            ...t,
                            open: false
                        } : t)
                };
            }
        case 'REMOVE_TOAST':
            if (action.toastId === undefined) {
                return {
                    ...state,
                    toasts: []
                };
            }
            return {
                ...state,
                toasts: state.toasts.filter((t)=>t.id !== action.toastId)
            };
    }
};
const listeners = [];
let memoryState = {
    toasts: []
};
function dispatch(action) {
    memoryState = reducer(memoryState, action);
    listeners.forEach((listener)=>{
        listener(memoryState);
    });
}
function toast({ ...props }) {
    const id = genId();
    const update = (props)=>dispatch({
            type: 'UPDATE_TOAST',
            toast: {
                ...props,
                id
            }
        });
    const dismiss = ()=>dispatch({
            type: 'DISMISS_TOAST',
            toastId: id
        });
    dispatch({
        type: 'ADD_TOAST',
        toast: {
            ...props,
            id,
            open: true,
            onOpenChange: (open)=>{
                if (!open) dismiss();
            }
        }
    });
    return {
        id: id,
        dismiss,
        update
    };
}
function useToast() {
    const [state, setState] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](memoryState);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        listeners.push(setState);
        return ()=>{
            const index = listeners.indexOf(setState);
            if (index > -1) {
                listeners.splice(index, 1);
            }
        };
    }, [
        state
    ]);
    return {
        ...state,
        toast,
        dismiss: (toastId)=>dispatch({
                type: 'DISMISS_TOAST',
                toastId
            })
    };
}
;
}),
"[project]/app/invoices/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// "use client";
// import { useEffect, useState } from "react";
// import { useAuthState } from "react-firebase-hooks/auth";
// import { auth } from "@/lib/firebase";
// import {
//   getProducts,
//   getInvoices,
//   createInvoice,
//   deleteInvoice,
//   getStoreProfile,
//   getCustomers,
//   Product,
//   Invoice,
//   InvoiceItem,
//   StoreProfile,
//   Customer,
//   updateProduct,
//   updateInvoice,
// } from "@/lib/firebase-service";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent } from "@/components/ui/card";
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
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Sidebar } from "@/components/sidebar";
// import {
//   Plus,
//   Trash2,
//   Printer,
//   Edit,
//   Save,
//   DollarSign,
//   CheckCircle,
//   Download,
//   Search,
//   ArrowUpDown,
//   X,
// } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import Swal from "sweetalert2";
// export default function InvoicesPage() {
//   const [user] = useAuthState(auth);
//   const { toast } = useToast();
//   const [products, setProducts] = useState<Product[]>([]);
//   const [invoices, setInvoices] = useState<Invoice[]>([]);
//   const [customers, setCustomers] = useState<Customer[]>([]);
//   const [storeProfile, setStoreProfile] = useState<StoreProfile | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [open, setOpen] = useState(false);
//   const [editOpen, setEditOpen] = useState(false);
//   const [printOpen, setPrintOpen] = useState(false);
//   const [paymentOpen, setPaymentOpen] = useState(false);
//   const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
//   const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);
//   const [items, setItems] = useState<InvoiceItem[]>([]);
//   const [editItems, setEditItems] = useState<InvoiceItem[]>([]);
//   const [selectedProductId, setSelectedProductId] = useState("");
//   const [editSelectedProductId, setEditSelectedProductId] = useState("");
//   const [selectedQuantity, setSelectedQuantity] = useState("");
//   const [editSelectedQuantity, setEditSelectedQuantity] = useState("");
//   const [discountPercent, setDiscountPercent] = useState(0);
//   const [editDiscountPercent, setEditDiscountPercent] = useState(0);
//   const [selectedCustomerId, setSelectedCustomerId] = useState("");
//   const [editSelectedCustomerId, setEditSelectedCustomerId] = useState("");
//   const [paymentAmount, setPaymentAmount] = useState("");
//   const [paymentMethod, setPaymentMethod] = useState<"cash" | "card" | "bank">(
//     "cash"
//   );
//   const [searchTerm, setSearchTerm] = useState("");
//   const [sortField, setSortField] = useState<"date" | "total" | "status">(
//     "date"
//   );
//   const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
//   // Mobile detection like stock page
//   const [isMobile, setIsMobile] = useState(false);
//   useEffect(() => {
//     const checkMobile = () => {
//       setIsMobile(window.innerWidth < 768);
//     };
//     checkMobile();
//     window.addEventListener("resize", checkMobile);
//     return () => {
//       window.removeEventListener("resize", checkMobile);
//     };
//   }, []);
//   const fetchData = async () => {
//     if (!user) return;
//     try {
//       const [productsData, invoicesData, customersData, profileData] =
//         await Promise.all([
//           getProducts(user.uid),
//           getInvoices(user.uid),
//           getCustomers(user.uid),
//           getStoreProfile(user.uid),
//         ]);
//       setProducts(productsData);
//       setInvoices(invoicesData);
//       setCustomers(customersData);
//       setStoreProfile(profileData);
//     } catch (error) {
//       console.error("[v0] Error loading invoice data:", error);
//       toast({
//         title: "Error",
//         description: "Failed to load data",
//         variant: "destructive",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };
//   useEffect(() => {
//     fetchData();
//   }, [user, toast]);
//   // Reset form when dialog opens/closes
//   useEffect(() => {
//     if (!open) {
//       setItems([]);
//       setSelectedProductId("");
//       setSelectedQuantity("");
//       setDiscountPercent(0);
//       setSelectedCustomerId("");
//     }
//   }, [open]);
//   // Sort invoices
//   const sortedInvoices = [...invoices].sort((a, b) => {
//     let aValue: any, bValue: any;
//     switch (sortField) {
//       case "date":
//         aValue = a.createdAt ? new Date(a.createdAt).getTime() : 0;
//         bValue = b.createdAt ? new Date(b.createdAt).getTime() : 0;
//         break;
//       case "total":
//         aValue = a.totalAmount;
//         bValue = b.totalAmount;
//         break;
//       case "status":
//         aValue = a.status;
//         bValue = b.status;
//         break;
//       default:
//         aValue = a.createdAt ? new Date(a.createdAt).getTime() : 0;
//         bValue = b.createdAt ? new Date(b.createdAt).getTime() : 0;
//     }
//     if (sortDirection === "asc") {
//       return aValue > bValue ? 1 : -1;
//     } else {
//       return aValue < bValue ? 1 : -1;
//     }
//   });
//   // Filter invoices based on search term
//   const filteredInvoices = sortedInvoices.filter(
//     (invoice) =>
//       invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       (invoice.customerName &&
//         invoice.customerName
//           .toLowerCase()
//           .includes(searchTerm.toLowerCase())) ||
//       invoice.status.toLowerCase().includes(searchTerm.toLowerCase())
//   );
//   // Handle sort
//   const handleSort = (field: "date" | "total" | "status") => {
//     if (sortField === field) {
//       setSortDirection(sortDirection === "asc" ? "desc" : "asc");
//     } else {
//       setSortField(field);
//       setSortDirection("desc");
//     }
//   };
//   // Excel Export Function
//   const exportToExcel = () => {
//     if (invoices.length === 0) {
//       toast({
//         title: "Error",
//         description: "No invoices to export",
//         variant: "destructive",
//       });
//       return;
//     }
//     try {
//       const headers = [
//         "Invoice #",
//         "Customer",
//         "Items",
//         "Total",
//         "Paid",
//         "Remaining",
//         "Discount",
//         "Status",
//         "Date & Time",
//       ];
//       const csvData = invoices.map((invoice) => {
//         const subtotal = invoice.items.reduce(
//           (sum, item) => sum + item.total,
//           0
//         );
//         const paidAmount = invoice.paidAmount || 0;
//         const remainingAmount =
//           invoice.remainingAmount || invoice.totalAmount - paidAmount;
//         const discountPercent = invoice.discountPercent || 0;
//         return [
//           invoice.invoiceNumber,
//           invoice.customerName || "Walk-in",
//           invoice.items.length,
//           `PKR ${invoice.totalAmount.toLocaleString()}`,
//           `PKR ${paidAmount.toLocaleString()}`,
//           `PKR ${remainingAmount.toLocaleString()}`,
//           `${discountPercent}%`,
//           invoice.status,
//           invoice.createdAt
//             ? new Date(invoice.createdAt).toLocaleString()
//             : "N/A",
//         ];
//       });
//       const csvContent = [headers, ...csvData]
//         .map((row) => row.map((field) => `"${field}"`).join(","))
//         .join("\n");
//       const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
//       const link = document.createElement("a");
//       const url = URL.createObjectURL(blob);
//       link.setAttribute("href", url);
//       link.setAttribute(
//         "download",
//         `invoices_${new Date().toISOString().split("T")[0]}.csv`
//       );
//       link.style.visibility = "hidden";
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);
//       toast({
//         title: "Success",
//         description: "Invoices exported successfully",
//       });
//     } catch (error) {
//       console.error("[v0] Error exporting to Excel:", error);
//       toast({
//         title: "Error",
//         description: "Failed to export invoices",
//         variant: "destructive",
//       });
//     }
//   };
//   // Advanced Excel Export with more details
//   const exportDetailedExcel = async () => {
//     if (invoices.length === 0) {
//       toast({
//         title: "Error",
//         description: "No invoices to export",
//         variant: "destructive",
//       });
//       return;
//     }
//     const result = await Swal.fire({
//       title: "Export Options",
//       text: "Choose export format",
//       icon: "question",
//       showCancelButton: true,
//       confirmButtonText: "Detailed Export",
//       cancelButtonText: "Simple Export",
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#6b7280",
//     });
//     if (result.isConfirmed) {
//       exportDetailedFormat();
//     } else {
//       exportToExcel();
//     }
//   };
//   const exportDetailedFormat = () => {
//     try {
//       const headers = [
//         "Invoice #",
//         "Customer",
//         "Product Name",
//         "Quantity",
//         "Unit Price",
//         "Line Total",
//         "Subtotal",
//         "Discount %",
//         "Discount Amount",
//         "Total Amount",
//         "Paid Amount",
//         "Remaining Amount",
//         "Status",
//         "Date & Time",
//         "Payment Method",
//       ];
//       const csvData: string[][] = [];
//       invoices.forEach((invoice) => {
//         const subtotal = invoice.items.reduce(
//           (sum, item) => sum + item.total,
//           0
//         );
//         const paidAmount = invoice.paidAmount || 0;
//         const remainingAmount =
//           invoice.remainingAmount || invoice.totalAmount - paidAmount;
//         const discountPercent = invoice.discountPercent || 0;
//         const discountAmount = (subtotal * discountPercent) / 100;
//         if (invoice.items.length > 0) {
//           invoice.items.forEach((item, index) => {
//             csvData.push([
//               invoice.invoiceNumber,
//               invoice.customerName || "Walk-in",
//               item.productName,
//               item.quantity.toString(),
//               `PKR ${item.price.toLocaleString()}`,
//               `PKR ${item.total.toLocaleString()}`,
//               index === 0 ? `PKR ${subtotal.toLocaleString()}` : "",
//               index === 0 ? `${discountPercent}%` : "",
//               index === 0 ? `PKR ${discountAmount.toLocaleString()}` : "",
//               index === 0 ? `PKR ${invoice.totalAmount.toLocaleString()}` : "",
//               index === 0 ? `PKR ${paidAmount.toLocaleString()}` : "",
//               index === 0 ? `PKR ${remainingAmount.toLocaleString()}` : "",
//               index === 0 ? invoice.status : "",
//               index === 0
//                 ? invoice.createdAt
//                   ? new Date(invoice.createdAt).toLocaleString()
//                   : "N/A"
//                 : "",
//               index === 0 ? invoice.payments?.[0]?.method || "N/A" : "",
//             ]);
//           });
//         } else {
//           csvData.push([
//             invoice.invoiceNumber,
//             invoice.customerName || "Walk-in",
//             "No Items",
//             "0",
//             "PKR 0",
//             "PKR 0",
//             "PKR 0",
//             "0%",
//             "PKR 0",
//             `PKR ${invoice.totalAmount.toLocaleString()}`,
//             `PKR ${paidAmount.toLocaleString()}`,
//             `PKR ${remainingAmount.toLocaleString()}`,
//             invoice.status,
//             invoice.createdAt
//               ? new Date(invoice.createdAt).toLocaleString()
//               : "N/A",
//             invoice.payments?.[0]?.method || "N/A",
//           ]);
//         }
//       });
//       const csvContent = [headers, ...csvData]
//         .map((row) => row.map((field) => `"${field}"`).join(","))
//         .join("\n");
//       const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
//       const link = document.createElement("a");
//       const url = URL.createObjectURL(blob);
//       link.setAttribute("href", url);
//       link.setAttribute(
//         "download",
//         `detailed_invoices_${new Date().toISOString().split("T")[0]}.csv`
//       );
//       link.style.visibility = "hidden";
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);
//       toast({
//         title: "Success",
//         description: "Detailed invoices exported successfully",
//       });
//     } catch (error) {
//       console.error("[v0] Error exporting detailed Excel:", error);
//       toast({
//         title: "Error",
//         description: "Failed to export detailed invoices",
//         variant: "destructive",
//       });
//     }
//   };
//   const handleAddItem = () => {
//     if (!selectedProductId) {
//       toast({
//         title: "Error",
//         description: "Please select a product",
//         variant: "destructive",
//       });
//       return;
//     }
//     if (!selectedQuantity || Number(selectedQuantity) < 1) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid quantity",
//         variant: "destructive",
//       });
//       return;
//     }
//     const product = products.find((p) => p.id === selectedProductId);
//     if (!product) {
//       toast({
//         title: "Error",
//         description: "Product not found",
//         variant: "destructive",
//       });
//       return;
//     }
//     const quantity = Number(selectedQuantity);
//     if (product.quantity < quantity) {
//       toast({
//         title: "Error",
//         description: `Insufficient stock. Available: ${product.quantity}`,
//         variant: "destructive",
//       });
//       return;
//     }
//     const sellPrice = product.sellPrice || product.price || 0;
//     const newItem: InvoiceItem = {
//       productId: product.id!,
//       productName: product.name,
//       quantity: quantity,
//       price: sellPrice,
//       total: sellPrice * quantity,
//     };
//     setItems([...items, newItem]);
//     setSelectedProductId("");
//     setSelectedQuantity("");
//   };
//   const handleEditAddItem = () => {
//     if (!editSelectedProductId) {
//       toast({
//         title: "Error",
//         description: "Please select a product",
//         variant: "destructive",
//       });
//       return;
//     }
//     if (!editSelectedQuantity || Number(editSelectedQuantity) < 1) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid quantity",
//         variant: "destructive",
//       });
//       return;
//     }
//     const product = products.find((p) => p.id === editSelectedProductId);
//     if (!product) {
//       toast({
//         title: "Error",
//         description: "Product not found",
//         variant: "destructive",
//       });
//       return;
//     }
//     const quantity = Number(editSelectedQuantity);
//     const existingItemIndex = editItems.findIndex(
//       (item) => item.productId === editSelectedProductId
//     );
//     if (existingItemIndex >= 0) {
//       const updatedItems = [...editItems];
//       const newQuantity = updatedItems[existingItemIndex].quantity + quantity;
//       if (product.quantity < newQuantity) {
//         toast({
//           title: "Error",
//           description: `Insufficient stock. Available: ${product.quantity}`,
//           variant: "destructive",
//         });
//         return;
//       }
//       updatedItems[existingItemIndex].quantity = newQuantity;
//       updatedItems[existingItemIndex].total =
//         updatedItems[existingItemIndex].price * newQuantity;
//       setEditItems(updatedItems);
//     } else {
//       if (product.quantity < quantity) {
//         toast({
//           title: "Error",
//           description: `Insufficient stock. Available: ${product.quantity}`,
//           variant: "destructive",
//         });
//         return;
//       }
//       const sellPrice = product.sellPrice || product.price || 0;
//       const newItem: InvoiceItem = {
//         productId: product.id!,
//         productName: product.name,
//         quantity: quantity,
//         price: sellPrice,
//         total: sellPrice * quantity,
//       };
//       setEditItems([...editItems, newItem]);
//     }
//     setEditSelectedProductId("");
//     setEditSelectedQuantity("");
//   };
//   const handleRemoveItem = (index: number) => {
//     setItems(items.filter((_, i) => i !== index));
//   };
//   const handleEditRemoveItem = (index: number) => {
//     setEditItems(editItems.filter((_, i) => i !== index));
//   };
//   const handleEditItemQuantity = (index: number, newQuantity: number) => {
//     if (newQuantity < 1) return;
//     const updatedItems = [...editItems];
//     const product = products.find(
//       (p) => p.id === updatedItems[index].productId
//     );
//     if (product && product.quantity < newQuantity) {
//       toast({
//         title: "Error",
//         description: `Insufficient stock. Available: ${product.quantity}`,
//         variant: "destructive",
//       });
//       return;
//     }
//     updatedItems[index].quantity = newQuantity;
//     updatedItems[index].total = updatedItems[index].price * newQuantity;
//     setEditItems(updatedItems);
//   };
//   const subtotal = items.reduce((sum, item) => sum + item.total, 0);
//   const discountAmount = (subtotal * discountPercent) / 100;
//   const totalAmount = subtotal - discountAmount;
//   const editSubtotal = editItems.reduce((sum, item) => sum + item.total, 0);
//   const editDiscountAmount = (editSubtotal * editDiscountPercent) / 100;
//   const editTotalAmount = editSubtotal - editDiscountAmount;
//   // Stock restore function for invoice deletion
//   const restoreProductStock = async (invoiceItems: InvoiceItem[]) => {
//     if (!user) return;
//     try {
//       console.log(
//         "[v0] Restoring stock for deleted invoice items:",
//         invoiceItems
//       );
//       for (const item of invoiceItems) {
//         const product = products.find((p) => p.id === item.productId);
//         if (product) {
//           const currentQuantity = product.quantity || 0;
//           const newQuantity = currentQuantity + item.quantity;
//           console.log(
//             `[v0] Restoring stock for ${product.name}: ${currentQuantity} -> ${newQuantity}`
//           );
//           // Update product stock in Firebase
//           await updateProduct(user.uid, item.productId, {
//             ...product,
//             quantity: newQuantity,
//           });
//         }
//       }
//       console.log("[v0] Stock restored successfully");
//     } catch (error) {
//       console.error("[v0] Error restoring product stock:", error);
//       throw error;
//     }
//   };
//   const handleSaveDraft = async () => {
//     if (items.length === 0) {
//       toast({
//         title: "Error",
//         description: "Add at least one item",
//         variant: "destructive",
//       });
//       return;
//     }
//     if (!user) return;
//     try {
//       const invoiceNumber = `INV-${Date.now()}`;
//       const customerId =
//         selectedCustomerId === "walk-in" ? "" : selectedCustomerId;
//       const selectedCustomer = customerId
//         ? customers.find((c) => c.id === customerId)
//         : null;
//       // Create invoice - Firebase service will handle stock automatically
//       await createInvoice(
//         {
//           invoiceNumber,
//           items,
//           totalAmount,
//           discountPercent,
//           status: "draft",
//           userId: user.uid,
//           customerId: customerId,
//           customerName: selectedCustomer?.name || "",
//           paidAmount: 0,
//           remainingAmount: totalAmount,
//           payments: [],
//         },
//         user.email || undefined
//       );
//       // Refresh data to get updated stock
//       await fetchData();
//       // Reset form
//       setItems([]);
//       setDiscountPercent(0);
//       setSelectedCustomerId("");
//       setSelectedProductId("");
//       setSelectedQuantity("");
//       setOpen(false);
//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice saved as draft successfully",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error creating draft invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text:
//           error instanceof Error
//             ? error.message
//             : "Failed to save draft invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };
//   const handleCreateInvoice = async () => {
//     if (items.length === 0) {
//       toast({
//         title: "Error",
//         description: "Add at least one item",
//         variant: "destructive",
//       });
//       return;
//     }
//     if (!user) return;
//     try {
//       const invoiceNumber = `INV-${Date.now()}`;
//       const customerId =
//         selectedCustomerId === "walk-in" ? "" : selectedCustomerId;
//       const selectedCustomer = customerId
//         ? customers.find((c) => c.id === customerId)
//         : null;
//       // Create invoice - Firebase service will handle stock automatically
//       await createInvoice(
//         {
//           invoiceNumber,
//           items,
//           totalAmount,
//           discountPercent,
//           status: "paid",
//           userId: user.uid,
//           customerId: customerId,
//           customerName: selectedCustomer?.name || "",
//           paidAmount: totalAmount,
//           remainingAmount: 0,
//           payments: [
//             {
//               amount: totalAmount,
//               method: "cash",
//               date: new Date().toISOString(),
//               note: "Full payment received",
//             },
//           ],
//         },
//         user.email || undefined
//       );
//       // Refresh data to get updated stock
//       await fetchData();
//       // Reset form
//       setItems([]);
//       setDiscountPercent(0);
//       setSelectedCustomerId("");
//       setSelectedProductId("");
//       setSelectedQuantity("");
//       setOpen(false);
//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice created successfully with full payment",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error creating invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text:
//           error instanceof Error ? error.message : "Failed to create invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };
//   // Mark as Paid function
//   const handleMarkAsPaid = async (invoice: Invoice) => {
//     if (!user) return;
//     const result = await Swal.fire({
//       title: "Mark as Paid?",
//       text: "This will update the invoice status to paid and record full payment.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, mark as paid!",
//     });
//     if (!result.isConfirmed) return;
//     try {
//       const updatedInvoiceData = {
//         ...invoice,
//         status: "paid",
//         paidAmount: invoice.totalAmount,
//         remainingAmount: 0,
//         payments: [
//           ...(invoice.payments || []),
//           {
//             amount: invoice.totalAmount - (invoice.paidAmount || 0),
//             method: "cash",
//             date: new Date().toISOString(),
//             note: "Full payment received",
//           },
//         ],
//       };
//       const cleanInvoiceData = Object.fromEntries(
//         Object.entries(updatedInvoiceData).filter(
//           ([_, value]) => value !== undefined
//         )
//       );
//       await updateInvoice(user.uid, invoice.id!, cleanInvoiceData);
//       const updatedInvoices = await getInvoices(user.uid);
//       setInvoices(updatedInvoices);
//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice marked as paid successfully",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error marking invoice as paid:", error);
//       Swal.fire({
//         title: "Error!",
//         text:
//           error instanceof Error
//             ? error.message
//             : "Failed to mark invoice as paid",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };
//   const handleEditSubmit = async () => {
//     if (editItems.length === 0) {
//       toast({
//         title: "Error",
//         description: "Add at least one item",
//         variant: "destructive",
//       });
//       return;
//     }
//     if (!user || !editingInvoice) return;
//     try {
//       const customerId =
//         editSelectedCustomerId === "walk-in" ? "" : editSelectedCustomerId;
//       const selectedCustomer = customerId
//         ? customers.find((c) => c.id === customerId)
//         : null;
//       const updatedInvoiceData = {
//         ...editingInvoice,
//         items: editItems,
//         totalAmount: editTotalAmount,
//         discountPercent: editDiscountPercent,
//         customerId: customerId || "",
//         customerName: selectedCustomer?.name || "",
//         remainingAmount: editTotalAmount - (editingInvoice.paidAmount || 0),
//       };
//       const cleanInvoiceData = Object.fromEntries(
//         Object.entries(updatedInvoiceData).filter(
//           ([_, value]) => value !== undefined
//         )
//       );
//       await updateInvoice(user.uid, editingInvoice.id!, cleanInvoiceData);
//       const updatedInvoices = await getInvoices(user.uid);
//       setInvoices(updatedInvoices);
//       setEditOpen(false);
//       setEditingInvoice(null);
//       setEditItems([]);
//       setEditDiscountPercent(0);
//       setEditSelectedCustomerId("");
//       setEditSelectedProductId("");
//       setEditSelectedQuantity("");
//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice updated successfully",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error updating invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to update invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };
//   const handlePayment = async () => {
//     if (!selectedInvoice || !paymentAmount || Number(paymentAmount) <= 0) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid payment amount",
//         variant: "destructive",
//       });
//       return;
//     }
//     if (!user) return;
//     const paymentValue = Number(paymentAmount);
//     const currentPaid = selectedInvoice.paidAmount || 0;
//     const remainingAmount =
//       selectedInvoice.remainingAmount ||
//       selectedInvoice.totalAmount - currentPaid;
//     if (paymentValue > remainingAmount) {
//       toast({
//         title: "Error",
//         description: `Payment amount cannot exceed remaining amount. Remaining: PKR ${remainingAmount.toLocaleString()}`,
//         variant: "destructive",
//       });
//       return;
//     }
//     try {
//       const newPaidAmount = currentPaid + paymentValue;
//       const newRemainingAmount = selectedInvoice.totalAmount - newPaidAmount;
//       const newPayment = {
//         amount: paymentValue,
//         method: paymentMethod,
//         date: new Date().toISOString(),
//         note: `Payment via ${paymentMethod}`,
//       };
//       const updatedPayments = [...(selectedInvoice.payments || []), newPayment];
//       let newStatus = selectedInvoice.status;
//       if (newRemainingAmount <= 0) {
//         newStatus = "paid";
//       } else if (newPaidAmount > 0) {
//         newStatus = "partial";
//       }
//       const updatedInvoiceData = {
//         ...selectedInvoice,
//         paidAmount: newPaidAmount,
//         remainingAmount: newRemainingAmount,
//         status: newStatus,
//         payments: updatedPayments,
//       };
//       const cleanInvoiceData = Object.fromEntries(
//         Object.entries(updatedInvoiceData).filter(
//           ([_, value]) => value !== undefined
//         )
//       );
//       await updateInvoice(user.uid, selectedInvoice.id!, cleanInvoiceData);
//       const updatedInvoices = await getInvoices(user.uid);
//       setInvoices(updatedInvoices);
//       setPaymentOpen(false);
//       setPaymentAmount("");
//       setPaymentMethod("cash");
//       await Swal.fire({
//         title: "Success!",
//         text: `Payment of PKR ${paymentValue.toLocaleString()} recorded successfully`,
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error recording payment:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to record payment",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };
//   const handleEdit = (invoice: Invoice) => {
//     setEditingInvoice(invoice);
//     setEditItems([...invoice.items]);
//     setEditDiscountPercent(invoice.discountPercent || 0);
//     setEditSelectedCustomerId(invoice.customerId || "walk-in");
//     setEditOpen(true);
//   };
//   // FIXED: Stock restoration on delete
//   const handleDelete = async (invoiceId: string) => {
//     if (!user) return;
//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "This will delete the invoice and restore product stock.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, delete it!",
//     });
//     if (!result.isConfirmed) return;
//     try {
//       const invoiceToDelete = invoices.find((inv) => inv.id === invoiceId);
//       if (invoiceToDelete) {
//         // Restore product stock when invoice is deleted
//         await restoreProductStock(invoiceToDelete.items);
//       }
//       await deleteInvoice(user.uid, invoiceId);
//       // Refresh data to get updated stock
//       await fetchData();
//       await Swal.fire({
//         title: "Deleted!",
//         text: "Invoice has been deleted and stock restored.",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error deleting invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to delete invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };
//   const openPaymentDialog = (invoice: Invoice) => {
//     setSelectedInvoice(invoice);
//     setPaymentAmount("");
//     setPaymentMethod("cash");
//     setPaymentOpen(true);
//   };
//   const getMobileModalClass = () => {
//     return isMobile
//       ? "fixed top-60 left-1/2 -translate-x-1/2 max-h-[80vh] overflow-y-auto rounded-xl"
//       : "";
//   };
//   return (
//     <div className="flex min-h-screen bg-gray-50">
//       <Sidebar />
//       <main className="flex-1 lg:ml-64 md:ml-64 md:pt-0 overflow-auto pt-16 lg:pt-0">
//         <div className="p-4 lg:p-6 max-w-7xl mx-auto w-full">
//           {/* Header Section */}
//           <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
//             <div className="w-full lg:w-auto">
//               <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
//                 Invoice Management
//               </h1>
//               <p className="text-gray-600 text-sm lg:text-base">
//                 Create and manage customer invoices
//               </p>
//             </div>
//             <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
//               <Button
//                 onClick={exportDetailedExcel}
//                 variant="outline"
//                 className="bg-white hover:bg-gray-50 text-gray-700 border-gray-300 w-full sm:w-auto justify-center"
//                 size="sm"
//               >
//                 <Download className="w-4 h-4 mr-2" />
//                 Export Excel
//               </Button>
//               <Dialog open={open} onOpenChange={setOpen}>
//                 <DialogTrigger asChild>
//                   <Button
//                     className="bg-gray-900 hover:bg-gray-800 text-white w-full sm:w-auto justify-center"
//                     size="sm"
//                   >
//                     <Plus className="w-4 h-4 mr-2" />
//                     New Invoice
//                   </Button>
//                 </DialogTrigger>
//                 <DialogContent
//                   className={`bg-white border-gray-300 text-black w-full md:max-w-2xl ${getMobileModalClass()}`}
//                 >
//                   <DialogHeader className="border-b border-gray-200 pb-4">
//                     <DialogTitle className="text-xl text-black">
//                       Create New Invoice
//                     </DialogTitle>
//                   </DialogHeader>
//                   <div className="space-y-4 mt-4">
//                     <div className="space-y-2">
//                       <label className="text-sm text-gray-700 mb-2 block">
//                         Select Customer (Optional)
//                       </label>
//                       <Select
//                         value={selectedCustomerId}
//                         onValueChange={setSelectedCustomerId}
//                       >
//                         <SelectTrigger className="bg-white border-gray-300 text-black">
//                           <SelectValue placeholder="Choose a customer" />
//                         </SelectTrigger>
//                         <SelectContent className="bg-white border-gray-300">
//                           <SelectItem value="walk-in" className="text-black">
//                             Walk-in Customer
//                           </SelectItem>
//                           {customers.length === 0 ? (
//                             <SelectItem value="no-customers" disabled>
//                               No customers available
//                             </SelectItem>
//                           ) : (
//                             customers.map((customer) => (
//                               <SelectItem
//                                 key={customer.id}
//                                 value={customer.id!}
//                                 className="text-black"
//                               >
//                                 {customer.name}{" "}
//                                 {customer.phone ? `(${customer.phone})` : ""}
//                               </SelectItem>
//                             ))
//                           )}
//                         </SelectContent>
//                       </Select>
//                     </div>
//                     <div className="space-y-2">
//                       <label className="text-sm text-gray-700 mb-2 block">
//                         Select Product
//                       </label>
//                       <Select
//                         value={selectedProductId}
//                         onValueChange={setSelectedProductId}
//                       >
//                         <SelectTrigger className="bg-white border-gray-300 text-black">
//                           <SelectValue placeholder="Choose a product" />
//                         </SelectTrigger>
//                         <SelectContent className="bg-white border-gray-300">
//                           {products.length === 0 ? (
//                             <SelectItem value="no-products" disabled>
//                               No products available
//                             </SelectItem>
//                           ) : (
//                             products
//                               .filter((p) => p.quantity > 0)
//                               .map((product) => (
//                                 <SelectItem
//                                   key={product.id}
//                                   value={product.id!}
//                                   className="text-black"
//                                 >
//                                   {product.name} (Stock: {product.quantity})
//                                 </SelectItem>
//                               ))
//                           )}
//                         </SelectContent>
//                       </Select>
//                     </div>
//                     <div className="flex flex-col sm:flex-row gap-2">
//                       <Input
//                         type="number"
//                         placeholder="Enter quantity"
//                         value={selectedQuantity}
//                         onChange={(e) => setSelectedQuantity(e.target.value)}
//                         className="bg-white border-gray-300 text-black flex-1"
//                         min="1"
//                       />
//                       <Button
//                         onClick={handleAddItem}
//                         className="bg-black hover:bg-gray-800 text-white sm:w-auto justify-center"
//                       >
//                         Add Item
//                       </Button>
//                     </div>
//                     {items.length > 0 && (
//                       <>
//                         <div className="border border-gray-200 rounded-lg overflow-hidden">
//                           <div className="overflow-x-auto">
//                             <Table>
//                               <TableHeader className="bg-gray-100">
//                                 <TableRow>
//                                   <TableHead className="text-black font-medium text-xs">
//                                     Product
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs w-20">
//                                     Qty
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs hidden xs:table-cell">
//                                     Price
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs">
//                                     Total
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs w-16">
//                                     Action
//                                   </TableHead>
//                                 </TableRow>
//                               </TableHeader>
//                               <TableBody>
//                                 {items.map((item, idx) => (
//                                   <TableRow
//                                     key={idx}
//                                     className="border-t border-gray-100"
//                                   >
//                                     <TableCell className="text-black text-sm py-2">
//                                       <div
//                                         className="max-w-[120px] truncate"
//                                         title={item.productName}
//                                       >
//                                         {item.productName}
//                                       </div>
//                                     </TableCell>
//                                     <TableCell className="text-black text-sm py-2">
//                                       {item.quantity}
//                                     </TableCell>
//                                     <TableCell className="text-black text-sm py-2 hidden xs:table-cell">
//                                       PKR {item.price.toLocaleString()}
//                                     </TableCell>
//                                     <TableCell className="text-black font-semibold text-sm py-2">
//                                       PKR {item.total.toLocaleString()}
//                                     </TableCell>
//                                     <TableCell className="py-2">
//                                       <Button
//                                         size="sm"
//                                         variant="destructive"
//                                         onClick={() => handleRemoveItem(idx)}
//                                         className="bg-red-100 hover:bg-red-200 border-0 text-red-700 h-7 w-7 p-0"
//                                       >
//                                         ×
//                                       </Button>
//                                     </TableCell>
//                                   </TableRow>
//                                 ))}
//                               </TableBody>
//                             </Table>
//                           </div>
//                         </div>
//                         <div className="space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
//                           <div className="flex justify-between text-black text-sm">
//                             <span>Subtotal:</span>
//                             <span className="font-semibold">
//                               PKR {subtotal.toLocaleString()}
//                             </span>
//                           </div>
//                           <div>
//                             <label className="text-sm text-gray-700 mb-2 block">
//                               Discount (%)
//                             </label>
//                             <Input
//                               type="number"
//                               value={discountPercent}
//                               onChange={(e) =>
//                                 setDiscountPercent(
//                                   Math.max(0, Number(e.target.value))
//                                 )
//                               }
//                               className="bg-white border-gray-300 text-black"
//                               min="0"
//                               max="100"
//                             />
//                             <p className="text-xs text-gray-600 mt-1">
//                               Discount: - PKR {discountAmount.toLocaleString()}
//                             </p>
//                           </div>
//                           <div className="flex justify-between text-lg font-bold text-black pt-3 border-t border-gray-300">
//                             <span>Total:</span>
//                             <span>PKR {totalAmount.toLocaleString()}</span>
//                           </div>
//                         </div>
//                         <div className="flex flex-col sm:flex-row gap-2">
//                           <Button
//                             onClick={handleSaveDraft}
//                             className="flex-1 bg-gray-600 hover:bg-gray-700 text-white"
//                             size="sm"
//                           >
//                             Save as Draft
//                           </Button>
//                           <Button
//                             onClick={handleCreateInvoice}
//                             className="flex-1 bg-black hover:bg-gray-800 text-white"
//                             size="sm"
//                           >
//                             <Save className="w-4 h-4 mr-2" />
//                             Create Invoice
//                           </Button>
//                         </div>
//                       </>
//                     )}
//                     {items.length === 0 && (
//                       <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">
//                         <p className="text-gray-500 text-sm">
//                           Add items to create invoice
//                         </p>
//                       </div>
//                     )}
//                   </div>
//                 </DialogContent>
//               </Dialog>
//             </div>
//           </div>
//           {/* Search and Sort Section */}
//           <div className="flex flex-col lg:flex-row gap-4 mb-6">
//             <div className="flex-1">
//               <div className="relative max-w-md">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
//                 <Input
//                   placeholder="Search invoices by number, customer or status..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="pl-10 bg-white border-gray-300 text-gray-900 placeholder-gray-500"
//                 />
//               </div>
//             </div>
//             <div className="flex gap-2">
//               <Select
//                 value={sortField}
//                 onValueChange={(value: "date" | "total" | "status") =>
//                   handleSort(value)
//                 }
//               >
//                 <SelectTrigger className="bg-white border-gray-300 text-gray-900 w-40">
//                   <SelectValue placeholder="Sort by" />
//                 </SelectTrigger>
//                 <SelectContent className="bg-white border-gray-300">
//                   <SelectItem value="date" className="text-gray-900">
//                     Date
//                   </SelectItem>
//                   <SelectItem value="total" className="text-gray-900">
//                     Total Amount
//                   </SelectItem>
//                   <SelectItem value="status" className="text-gray-900">
//                     Status
//                   </SelectItem>
//                 </SelectContent>
//               </Select>
//               <Button
//                 variant="outline"
//                 onClick={() =>
//                   setSortDirection(sortDirection === "asc" ? "desc" : "asc")
//                 }
//                 className="bg-white border-gray-300 text-gray-900"
//               >
//                 <ArrowUpDown className="w-4 h-4" />
//                 {sortDirection === "asc" ? "Asc" : "Desc"}
//               </Button>
//             </div>
//           </div>
//           {/* Invoices Table */}
//           {loading ? (
//             <Card className="bg-white border-gray-200">
//               <CardContent className="flex justify-center items-center py-12">
//                 <div className="text-gray-600">Loading invoices...</div>
//               </CardContent>
//             </Card>
//           ) : filteredInvoices.length === 0 ? (
//             <Card className="bg-white border-gray-200">
//               <CardContent className="text-center py-12">
//                 <p className="text-gray-500 mb-4">
//                   {searchTerm
//                     ? "No invoices found matching your search"
//                     : "No invoices yet"}
//                 </p>
//                 <p className="text-gray-400 text-sm">
//                   {searchTerm
//                     ? "Try adjusting your search terms"
//                     : "Create your first invoice to get started"}
//                 </p>
//               </CardContent>
//             </Card>
//           ) : (
//             <Card className="bg-white border-gray-200 overflow-hidden">
//               <div className="overflow-x-auto">
//                 <Table>
//                   <TableHeader className="bg-gray-50 border-b border-gray-200">
//                     <TableRow>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 w-[120px]">
//                         Invoice #
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden sm:table-cell">
//                         Customer
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden xs:table-cell w-16">
//                         Items
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 w-24">
//                         Total
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden md:table-cell w-24">
//                         Paid
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden lg:table-cell w-28">
//                         Remaining
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden xl:table-cell w-20">
//                         Discount
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden md:table-cell w-24">
//                         Status
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden xl:table-cell w-40">
//                         Date
//                       </TableHead>
//                       <TableHead className="text-gray-700 font-semibold text-xs py-3 w-32">
//                         Actions
//                       </TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {filteredInvoices.map((invoice) => {
//                       const subtotal = invoice.items.reduce(
//                         (sum, item) => sum + item.total,
//                         0
//                       );
//                       const paidAmount = invoice.paidAmount || 0;
//                       const remainingAmount =
//                         invoice.remainingAmount ||
//                         invoice.totalAmount - paidAmount;
//                       return (
//                         <TableRow
//                           key={invoice.id}
//                           className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
//                         >
//                           <TableCell className="py-3">
//                             <div className="text-gray-900 font-medium text-sm">
//                               {invoice.invoiceNumber}
//                             </div>
//                           </TableCell>
//                           <TableCell className="py-3 hidden sm:table-cell">
//                             <div
//                               className="text-gray-700 text-sm max-w-[120px] truncate"
//                               title={invoice.customerName || "Walk-in"}
//                             >
//                               {invoice.customerName || "Walk-in"}
//                             </div>
//                           </TableCell>
//                           <TableCell className="py-3 hidden xs:table-cell">
//                             <span className="text-gray-700 text-sm bg-gray-100 px-2 py-1 rounded-full">
//                               {invoice.items.length}
//                             </span>
//                           </TableCell>
//                           <TableCell className="py-3">
//                             <span className="text-gray-900 font-semibold text-sm">
//                               PKR {invoice.totalAmount.toLocaleString()}
//                             </span>
//                           </TableCell>
//                           <TableCell className="py-3 hidden md:table-cell">
//                             <span className="text-green-600 font-semibold text-sm">
//                               PKR {paidAmount.toLocaleString()}
//                             </span>
//                           </TableCell>
//                           <TableCell className="py-3 hidden lg:table-cell">
//                             <span className="text-red-600 font-semibold text-sm">
//                               PKR {remainingAmount.toLocaleString()}
//                             </span>
//                           </TableCell>
//                           <TableCell className="py-3 hidden xl:table-cell">
//                             <span className="text-gray-700 text-sm">
//                               {invoice.discountPercent || 0}%
//                             </span>
//                           </TableCell>
//                           <TableCell className="py-3 hidden md:table-cell">
//                             <span
//                               className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                                 invoice.status === "paid"
//                                   ? "bg-green-100 text-green-800"
//                                   : invoice.status === "partial"
//                                   ? "bg-blue-100 text-blue-800"
//                                   : invoice.status === "sent"
//                                   ? "bg-yellow-100 text-yellow-800"
//                                   : "bg-gray-100 text-gray-800"
//                               }`}
//                             >
//                               {invoice.status}
//                             </span>
//                           </TableCell>
//                           <TableCell className="py-3 hidden xl:table-cell">
//                             <span className="text-gray-600 text-xs">
//                               {invoice.createdAt
//                                 ? new Date(
//                                     invoice.createdAt
//                                   ).toLocaleDateString()
//                                 : "N/A"}
//                             </span>
//                           </TableCell>
//                           <TableCell className="py-3">
//                             <div className="flex items-center gap-1">
//                               <Button
//                                 size="sm"
//                                 variant="ghost"
//                                 onClick={() => handleEdit(invoice)}
//                                 className="h-8 w-8 p-0 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
//                                 title="Edit"
//                               >
//                                 <Edit className="w-4 h-4" />
//                               </Button>
//                               {invoice.status !== "paid" && (
//                                 <>
//                                   <Button
//                                     size="sm"
//                                     variant="ghost"
//                                     onClick={() => openPaymentDialog(invoice)}
//                                     className="h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50"
//                                     title="Add Payment"
//                                   >
//                                     <DollarSign className="w-4 h-4" />
//                                   </Button>
//                                   {invoice.remainingAmount > 0 && (
//                                     <Button
//                                       size="sm"
//                                       variant="ghost"
//                                       onClick={() => handleMarkAsPaid(invoice)}
//                                       className="h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50"
//                                       title="Mark as Paid"
//                                     >
//                                       <CheckCircle className="w-4 h-4" />
//                                     </Button>
//                                   )}
//                                 </>
//                               )}
//                               <Button
//                                 size="sm"
//                                 variant="ghost"
//                                 onClick={() => {
//                                   setSelectedInvoice(invoice);
//                                   setPrintOpen(true);
//                                 }}
//                                 className="h-8 w-8 p-0 text-gray-600 hover:text-blue-600 hover:bg-blue-50"
//                                 title="Print"
//                               >
//                                 <Printer className="w-4 h-4" />
//                               </Button>
//                               <Button
//                                 size="sm"
//                                 variant="ghost"
//                                 onClick={() => handleDelete(invoice.id!)}
//                                 className="h-8 w-8 p-0 text-gray-600 hover:text-red-600 hover:bg-red-50"
//                                 title="Delete"
//                               >
//                                 <Trash2 className="w-4 h-4" />
//                               </Button>
//                             </div>
//                           </TableCell>
//                         </TableRow>
//                       );
//                     })}
//                   </TableBody>
//                 </Table>
//               </div>
//             </Card>
//           )}
//           {/* Edit Invoice Dialog */}
//           <Dialog open={editOpen} onOpenChange={setEditOpen}>
//             {/* <DialogContent className={`bg-white border-gray-300 text-black w-full md:max-w-2xl  ${getMobileModalClass()}`}> */}
//             <DialogContent
//               className={`
//     bg-white border-gray-300 text-black w-full md:max-w-2xl
//     md:max-h-[80vh]       /* PC: Height limit */
//     md:overflow-y-auto    /* PC: Content scroll instead of cutting */
//     ${getMobileModalClass()}
//   `}
//             >
//               {/* <DialogContent
//               className={`bg-white border-gray-300 text-black w-full md:max-w-2xl
//   ${
//     isMobile
//       ? "fixed top-28 left-1/2 -translate-x-1/2 max-h-[85vh] overflow-y-auto rounded-xl shadow-lg"
//       : ""
//   }`}
//             > */}
//               <DialogHeader className="border-b border-gray-200 pb-4">
//                 <DialogTitle className="text-xl text-black">
//                   Edit Invoice
//                 </DialogTitle>
//               </DialogHeader>
//               <div className="space-y-4 mt-4">
//                 <div className="space-y-2">
//                   <label className="text-sm text-gray-700 mb-2 block">
//                     Select Customer (Optional)
//                   </label>
//                   <Select
//                     value={editSelectedCustomerId}
//                     onValueChange={setEditSelectedCustomerId}
//                   >
//                     <SelectTrigger className="bg-white border-gray-300 text-black">
//                       <SelectValue placeholder="Choose a customer" />
//                     </SelectTrigger>
//                     <SelectContent className="bg-white border-gray-300">
//                       <SelectItem value="walk-in" className="text-black">
//                         Walk-in Customer
//                       </SelectItem>
//                       {customers.length === 0 ? (
//                         <SelectItem value="no-customers" disabled>
//                           No customers available
//                         </SelectItem>
//                       ) : (
//                         customers.map((customer) => (
//                           <SelectItem
//                             key={customer.id}
//                             value={customer.id!}
//                             className="text-black"
//                           >
//                             {customer.name}{" "}
//                             {customer.phone ? `(${customer.phone})` : ""}
//                           </SelectItem>
//                         ))
//                       )}
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 <div className="space-y-2">
//                   <label className="text-sm text-gray-700 mb-2 block">
//                     Select Product
//                   </label>
//                   <Select
//                     value={editSelectedProductId}
//                     onValueChange={setEditSelectedProductId}
//                   >
//                     <SelectTrigger className="bg-white border-gray-300 text-black">
//                       <SelectValue placeholder="Choose a product" />
//                     </SelectTrigger>
//                     <SelectContent className="bg-white border-gray-300">
//                       {products.length === 0 ? (
//                         <SelectItem value="no-products" disabled>
//                           No products available
//                         </SelectItem>
//                       ) : (
//                         products
//                           .filter((p) => p.quantity > 0)
//                           .map((product) => (
//                             <SelectItem
//                               key={product.id}
//                               value={product.id!}
//                               className="text-black"
//                             >
//                               {product.name} (Stock: {product.quantity})
//                             </SelectItem>
//                           ))
//                       )}
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 <div className="flex flex-col sm:flex-row gap-2">
//                   <Input
//                     type="number"
//                     placeholder="Enter quantity"
//                     value={editSelectedQuantity}
//                     onChange={(e) => setEditSelectedQuantity(e.target.value)}
//                     className="bg-white border-gray-300 text-black flex-1"
//                     min="1"
//                   />
//                   <Button
//                     onClick={handleEditAddItem}
//                     className="bg-black hover:bg-gray-800 text-white sm:w-auto justify-center"
//                   >
//                     Add Item
//                   </Button>
//                 </div>
//                 {editItems.length > 0 && (
//                   <>
//                     <div className="border border-gray-200 rounded-lg overflow-hidden">
//                       <div className="overflow-x-auto">
//                         <Table>
//                           <TableHeader className="bg-gray-100">
//                             <TableRow>
//                               <TableHead className="text-black font-medium text-xs">
//                                 Product
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs w-24">
//                                 Qty
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs hidden xs:table-cell">
//                                 Price
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs">
//                                 Total
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs w-16">
//                                 Action
//                               </TableHead>
//                             </TableRow>
//                           </TableHeader>
//                           <TableBody>
//                             {editItems.map((item, idx) => (
//                               <TableRow
//                                 key={idx}
//                                 className="border-t border-gray-100"
//                               >
//                                 <TableCell className="text-black text-sm py-2">
//                                   <div
//                                     className="max-w-[120px] truncate"
//                                     title={item.productName}
//                                   >
//                                     {item.productName}
//                                   </div>
//                                 </TableCell>
//                                 <TableCell className="text-black text-sm py-2">
//                                   <Input
//                                     type="number"
//                                     value={item.quantity}
//                                     onChange={(e) =>
//                                       handleEditItemQuantity(
//                                         idx,
//                                         Math.max(1, Number(e.target.value))
//                                       )
//                                     }
//                                     className="w-20 bg-white border-gray-300 text-black text-xs h-7"
//                                     min={1}
//                                   />
//                                 </TableCell>
//                                 <TableCell className="text-black text-sm py-2 hidden xs:table-cell">
//                                   PKR {item.price.toLocaleString()}
//                                 </TableCell>
//                                 <TableCell className="text-black font-semibold text-sm py-2">
//                                   PKR {item.total.toLocaleString()}
//                                 </TableCell>
//                                 <TableCell className="py-2">
//                                   <Button
//                                     size="sm"
//                                     variant="destructive"
//                                     onClick={() => handleEditRemoveItem(idx)}
//                                     className="bg-red-100 hover:bg-red-200 border-0 text-red-700 h-7 w-7 p-0"
//                                   >
//                                     ×
//                                   </Button>
//                                 </TableCell>
//                               </TableRow>
//                             ))}
//                           </TableBody>
//                         </Table>
//                       </div>
//                     </div>
//                     <div className="space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
//                       <div className="flex justify-between text-black text-sm">
//                         <span>Subtotal:</span>
//                         <span className="font-semibold">
//                           PKR {editSubtotal.toLocaleString()}
//                         </span>
//                       </div>
//                       <div>
//                         <label className="text-sm text-gray-700 mb-2 block">
//                           Discount (%)
//                         </label>
//                         <Input
//                           type="number"
//                           value={editDiscountPercent}
//                           onChange={(e) =>
//                             setEditDiscountPercent(
//                               Math.max(0, Number(e.target.value))
//                             )
//                           }
//                           className="bg-white border-gray-300 text-black"
//                           min="0"
//                           max="100"
//                         />
//                         <p className="text-xs text-gray-600 mt-1">
//                           Discount: - PKR {editDiscountAmount.toLocaleString()}
//                         </p>
//                       </div>
//                       <div className="flex justify-between text-lg font-bold text-black pt-3 border-t border-gray-300">
//                         <span>Total:</span>
//                         <span>PKR {editTotalAmount.toLocaleString()}</span>
//                       </div>
//                     </div>
//                   </>
//                 )}
//                 <Button
//                   onClick={handleEditSubmit}
//                   className="w-full bg-black hover:bg-gray-800 text-white"
//                   disabled={editItems.length === 0}
//                 >
//                   Update Invoice
//                 </Button>
//               </div>
//             </DialogContent>
//           </Dialog>
//           {/* Payment Dialog */}
//           <Dialog open={paymentOpen} onOpenChange={setPaymentOpen}>
//             <DialogContent
//               className={`bg-white border-gray-300 text-black w-full md:max-w-md ${getMobileModalClass()}`}
//             >
//               <DialogHeader className="border-b border-gray-200 pb-4">
//                 <DialogTitle className="text-xl text-black">
//                   Record Payment
//                 </DialogTitle>
//               </DialogHeader>
//               {selectedInvoice && (
//                 <div className="space-y-4 mt-4">
//                   <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-2">
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Invoice:</span>{" "}
//                       {selectedInvoice.invoiceNumber}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Customer:</span>{" "}
//                       {selectedInvoice.customerName || "Walk-in"}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Total Amount:</span> PKR{" "}
//                       {selectedInvoice.totalAmount.toLocaleString()}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Paid Amount:</span> PKR{" "}
//                       {(selectedInvoice.paidAmount || 0).toLocaleString()}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Remaining:</span> PKR{" "}
//                       {(
//                         selectedInvoice.remainingAmount ||
//                         selectedInvoice.totalAmount -
//                           (selectedInvoice.paidAmount || 0)
//                       ).toLocaleString()}
//                     </p>
//                   </div>
//                   <div>
//                     <label className="text-sm text-gray-700 mb-2 block">
//                       Payment Amount (PKR)
//                     </label>
//                     <Input
//                       type="number"
//                       placeholder="0"
//                       value={paymentAmount}
//                       onChange={(e) => setPaymentAmount(e.target.value)}
//                       className="bg-white border-gray-300 text-black"
//                       min="0"
//                       max={
//                         selectedInvoice.remainingAmount ||
//                         selectedInvoice.totalAmount -
//                           (selectedInvoice.paidAmount || 0)
//                       }
//                     />
//                     <p className="text-xs text-gray-500 mt-1">
//                       Maximum allowed: PKR{" "}
//                       {(
//                         selectedInvoice.remainingAmount ||
//                         selectedInvoice.totalAmount -
//                           (selectedInvoice.paidAmount || 0)
//                       ).toLocaleString()}
//                     </p>
//                   </div>
//                   <div>
//                     <label className="text-sm text-gray-700 mb-2 block">
//                       Payment Method
//                     </label>
//                     <Select
//                       value={paymentMethod}
//                       onValueChange={(value: "cash" | "card" | "bank") =>
//                         setPaymentMethod(value)
//                       }
//                     >
//                       <SelectTrigger className="bg-white border-gray-300 text-black">
//                         <SelectValue placeholder="Select payment method" />
//                       </SelectTrigger>
//                       <SelectContent className="bg-white border-gray-300">
//                         <SelectItem value="cash" className="text-black">
//                           Cash
//                         </SelectItem>
//                         <SelectItem value="card" className="text-black">
//                           Card
//                         </SelectItem>
//                         <SelectItem value="bank" className="text-black">
//                           Bank Transfer
//                         </SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>
//                   <Button
//                     onClick={handlePayment}
//                     className="w-full bg-black hover:bg-gray-800 text-white"
//                   >
//                     Record Payment
//                   </Button>
//                 </div>
//               )}
//             </DialogContent>
//           </Dialog>
//           <Dialog open={printOpen} onOpenChange={setPrintOpen}>
//             <DialogContent
//               // 1. SCREEN RESPONSIVENESS FIX: max-w-4xl is too wide for PC screens, changed to max-w-3xl for better fit.
//               // Adjusted the mobile positioning slightly for better centering.
//               // **IMPORTANT:** Removed print-specific overrides from this main class.
//               className={`bg-white border-gray-300 text-black w-full max-w-3xl p-0 h-150 ${
//                 isMobile
//                   ? "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-h-[90vh] overflow-y-auto rounded-xl shadow-lg w-[95vw]"
//                   : "" // Print-specific classes removed from DialogContent for better screen rendering.
//               }`}
//             >
//               <DialogHeader className="sr-only">
//                 <DialogTitle>Print Invoice</DialogTitle>
//               </DialogHeader>
//               {selectedInvoice && (
//                 // 2. SCROLL FIX: The main content wrapper. print:p-0 is kept to remove print margins.
//                 <div className="p-4 lg:p-8 bg-white text-black print:p-0 min-w-0 overflow-x-auto">
//                   <div className="w-full">
//                     {/* Invoice Header Section (Hidden in Print) */}
//                     <div className="mb-6 lg:mb-8 pb-4 lg:pb-6 border-b-2 border-gray-300">
//                       <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
//                         <div>
//                           {/* HIDE: INVOICE title and subtitle */}
//                           <h1 className="text-2xl lg:text-3xl font-bold text-black print:hidden">
//                             INVOICE
//                           </h1>
//                           <p className="text-gray-600 mt-2 text-sm lg:text-base print:hidden">
//                             Professional Invoice Billing
//                           </p>
//                         </div>
//                         {/* HIDE: Top right Store Stamp/Details */}
//                         <div className="text-left lg:text-right print:hidden">
//                           <div className="border-2 border-blue-600 rounded-lg p-3 text-center">
//                             <p className="text-base lg:text-lg font-bold text-blue-600">
//                               {storeProfile?.storeName || "Store Name"}
//                             </p>
//                             <p className="text-sm text-blue-600">
//                               {storeProfile?.phone || "0300-0000000"}
//                             </p>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                     {/* Invoice Details Section */}
//                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8">
//                       <div>
//                         {/* KEEP: Invoice Details (Header and all items below) */}
//                         <h3 className="font-bold text-base lg:text-lg  text-black ml-2">
//                           {storeProfile?.storeName || "Store Name"}
//                         </h3>
//                         <p className="text-sm ml-2 mb-2 ">
//                           {storeProfile?.phone || "0300-0000000"}
//                         </p>
//                         <h3 className="font-bold text-base lg:text-lg mb-2 ml-2 text-black print:hidden">
//                           Invoice Details
//                         </h3>
//                         <p className="text-xs lg:text-sm text-gray-700 ml-2">
//                           <span className="font-semibold">Invoice #:</span>{" "}
//                           {selectedInvoice.invoiceNumber}
//                         </p>
//                         <p className="text-xs lg:text-sm text-gray-700 ml-2">
//                           <span className="font-semibold">Date:</span>{" "}
//                           {selectedInvoice.createdAt
//                             ? new Date(
//                                 selectedInvoice.createdAt
//                               ).toLocaleDateString()
//                             : "N/A"}
//                         </p>
//                         <p className="text-xs lg:text-sm text-gray-700 ml-2">
//                           <span className="font-semibold">Time:</span>{" "}
//                           {selectedInvoice.createdAt
//                             ? new Date(
//                                 selectedInvoice.createdAt
//                               ).toLocaleTimeString()
//                             : "N/A"}
//                         </p>
//                         <p className="text-xs lg:text-sm text-gray-700 ml-2">
//                           <span className="font-semibold">Customer:</span>{" "}
//                           {selectedInvoice.customerName || "Walk-in Customer"}
//                         </p>
//                         <p className="text-xs lg:text-sm text-gray-700 ml-2">
//                           <span className="font-semibold">Status:</span>{" "}
//                           {selectedInvoice.status.toUpperCase()}
//                         </p>
//                       </div>
//                       {/* HIDE: Right side Store/Generation Info */}
//                       <div className="text-left lg:text-right print:hidden">
//                         <h3 className="font-bold text-base lg:text-lg mb-2 text-black ml-2">
//                           {storeProfile?.storeName || "Store Name"}
//                         </h3>
//                         <p className="text-xs lg:text-sm text-gray-600 ml-2 ">
//                           Premium Business Suite
//                         </p>
//                         <p className="text-xs lg:text-sm text-gray-600 mt-2 ml-2">
//                           Generated on {new Date().toLocaleDateString()}
//                           {selectedInvoice.createdAt
//                             ? new Date(
//                                 selectedInvoice.createdAt
//                               ).toLocaleTimeString()
//                             : "N/A"}
//                         </p>
//                       </div>
//                     </div>
//                     {/* Items Table Section (KEEP in Print) */}
//                     <div className="overflow-x-auto">
//                       <table className="w-full mb-6 lg:mb-8 border-collapse text-sm lg:text-base min-w-full">
//                         <thead>
//                           <tr className="bg-black text-white">
//                             <th className="text-left p-2 lg:p-3 font-bold text-sm w-auto">
//                               Product Name
//                             </th>
//                             <th className="text-center p-2 lg:p-3 font-bold text-sm w-[15%]">
//                               Quantity
//                             </th>
//                             <th className="text-right p-2 lg:p-3 font-bold text-sm hidden sm:table-cell w-[20%]">
//                               Unit Price
//                             </th>
//                             <th className="text-right p-2 lg:p-3 font-bold text-sm w-[20%]">
//                               Total
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {selectedInvoice.items.map((item, idx) => (
//                             <tr
//                               key={idx}
//                               className="border-b border-gray-300 hover:bg-gray-50"
//                             >
//                               <td className="p-2 lg:p-3 text-black text-sm">
//                                 {item.productName}
//                               </td>
//                               <td className="p-2 lg:p-3 text-center text-black font-semibold text-sm">
//                                 {item.quantity}
//                               </td>
//                               <td className="p-2 lg:p-3 text-right text-black hidden sm:table-cell text-sm">
//                                 PKR {item.price.toLocaleString()}
//                               </td>
//                               <td className="p-2 lg:p-3 text-right text-black font-bold text-sm">
//                                 PKR {item.total.toLocaleString()}
//                               </td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                     {/* Totals Summary Section (KEEP in Print) */}
//                     <div className="flex justify-center mb-6 lg:mb-8">
//                       <div className="w-full sm:max-w-sm lg:w-96">
//                         <div className="flex justify-between py-2 border-t-2 border-gray-300 ml-2">
//                           <span className="font-semibold text-gray-700 text-sm">
//                             Subtotal:
//                           </span>
//                           <span className="text-black text-sm mr-2">
//                             PKR{" "}
//                             {selectedInvoice.items
//                               .reduce((sum, item) => sum + item.total, 0)
//                               .toLocaleString()}
//                           </span>
//                         </div>
//                         {(selectedInvoice.discountPercent || 0) > 0 && (
//                           <div className="flex justify-between py-2 text-red-600 text-sm ml-2">
//                             <span className="font-semibold">
//                               Discount ({selectedInvoice.discountPercent}%):
//                             </span>
//                             <span className="mr-2">
//                               - PKR{" "}
//                               {(
//                                 (selectedInvoice.items.reduce(
//                                   (sum, item) => sum + item.total,
//                                   0
//                                 ) *
//                                   selectedInvoice.discountPercent!) /
//                                 100
//                               ).toLocaleString()}
//                             </span>
//                           </div>
//                         )}
//                         <div className="flex justify-between py-3 text-base lg:text-lg font-bold bg-gray-100 px-3 rounded border-b-2 border-gray-300">
//                           <span className="text-black">Total Amount:</span>
//                           <span className="text-black">
//                             PKR {selectedInvoice.totalAmount.toLocaleString()}
//                           </span>
//                         </div>
//                         {(selectedInvoice.paidAmount || 0) > 0 && (
//                           <>
//                             <div className="flex justify-between py-2 text-green-600 border-t border-gray-300 text-sm ml-2">
//                               <span className="font-semibold">
//                                 Paid Amount:
//                               </span>
//                               <span className="mr-2">
//                                 PKR{" "}
//                                 {(
//                                   selectedInvoice.paidAmount || 0
//                                 ).toLocaleString()}
//                               </span>
//                             </div>
//                             <div className="flex justify-between py-2 text-red-600 text-sm ml-2">
//                               <span className="font-semibold">
//                                 Remaining Amount:
//                               </span>
//                               <span className="mr-2">
//                                 PKR{" "}
//                                 {(
//                                   selectedInvoice.remainingAmount ||
//                                   selectedInvoice.totalAmount -
//                                     (selectedInvoice.paidAmount || 0)
//                                 ).toLocaleString()}
//                               </span>
//                             </div>
//                           </>
//                         )}
//                       </div>
//                     </div>
//                     {/* Middle Store Detail Footer / Stamp (HIDE in Print) */}
//                     <div className="flex justify-center my-6 lg:my-8 print:hidden">
//                       <div className="border-2 border-blue-600 px-4 lg:px-6 py-3 lg:py-4 text-center">
//                         <p className="text-base lg:text-lg font-bold text-blue-600">
//                           {storeProfile?.storeName || "STORE NAME"}
//                         </p>
//                         <p className="text-sm text-blue-600 mt-1">
//                           {storeProfile?.phone || "0300-1234567"}
//                         </p>
//                       </div>
//                     </div>
//                     {/* Final Thank You Message (KEEP in Print) */}
//                     <div className="border-t-2 border-gray-300 pt-4 lg:pt-6 text-center text-xs lg:text-sm text-gray-600">
//                       <p className="mb-2">Thank you for your business!</p>
//                       <p>
//                         This is a computer-generated invoice - No signature
//                         required
//                       </p>
//                     </div>
//                     {/* Print/Close Buttons (Hidden ONLY during printing) */}
//                     <div className="flex flex-col lg:flex-row gap-3 mt-6 lg:mt-8 no-print print:hidden">
//                       <Button
//                         onClick={() => window.print()}
//                         className="flex-1 bg-black hover:bg-gray-800 text-white print:hidden"
//                       >
//                         Print Invoice
//                       </Button>
//                       <Button
//                         onClick={() => setPrintOpen(false)}
//                         variant="outline"
//                         className="flex-1 border-gray-300 print:hidden"
//                       >
//                         Close
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </DialogContent>
//           </Dialog>
//         </div>
//       </main>
//     </div>
//   );
// }
//correct but invoice alignment issue
// "use client";
// import { useEffect, useState } from "react";
// import { useAuthState } from "react-firebase-hooks/auth";
// import { auth } from "@/lib/firebase";
// import {
//   getProducts,
//   getInvoices,
//   createInvoice,
//   deleteInvoice,
//   getStoreProfile,
//   getCustomers,
//   Product,
//   Invoice,
//   InvoiceItem,
//   StoreProfile,
//   Customer,
//   updateProduct,
//   updateInvoice,
// } from "@/lib/firebase-service";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent } from "@/components/ui/card";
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
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Sidebar } from "@/components/sidebar";
// import {
//   Plus,
//   Trash2,
//   Printer,
//   Edit,
//   Save,
//   DollarSign,
//   CheckCircle,
//   Download,
//   Search,
//   ArrowUpDown,
//   X,
//   Eye,
//   ChevronDown,
//   ChevronUp,
// } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import Swal from "sweetalert2";
// export default function InvoicesPage() {
//   const [user] = useAuthState(auth);
//   const { toast } = useToast();
//   const [products, setProducts] = useState<Product[]>([]);
//   const [invoices, setInvoices] = useState<Invoice[]>([]);
//   const [customers, setCustomers] = useState<Customer[]>([]);
//   const [storeProfile, setStoreProfile] = useState<StoreProfile | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [open, setOpen] = useState(false);
//   const [editOpen, setEditOpen] = useState(false);
//   const [printOpen, setPrintOpen] = useState(false);
//   const [paymentOpen, setPaymentOpen] = useState(false);
//   const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
//   const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);
//   const [items, setItems] = useState<InvoiceItem[]>([]);
//   const [editItems, setEditItems] = useState<InvoiceItem[]>([]);
//   const [selectedProductId, setSelectedProductId] = useState("");
//   const [editSelectedProductId, setEditSelectedProductId] = useState("");
//   const [selectedQuantity, setSelectedQuantity] = useState("");
//   const [editSelectedQuantity, setEditSelectedQuantity] = useState("");
//   const [discountPercent, setDiscountPercent] = useState(0);
//   const [editDiscountPercent, setEditDiscountPercent] = useState(0);
//   const [selectedCustomerId, setSelectedCustomerId] = useState("");
//   const [editSelectedCustomerId, setEditSelectedCustomerId] = useState("");
//   const [paymentAmount, setPaymentAmount] = useState("");
//   const [paymentMethod, setPaymentMethod] = useState<"cash" | "card" | "bank">(
//     "cash"
//   );
//   const [searchTerm, setSearchTerm] = useState("");
//   const [sortField, setSortField] = useState<"date" | "total" | "status">(
//     "date"
//   );
//   const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
//   const [expandedInvoiceId, setExpandedInvoiceId] = useState<string | null>(
//     null
//   );
//   // Mobile detection like stock page
//   const [isMobile, setIsMobile] = useState(false);
//   useEffect(() => {
//     const checkMobile = () => {
//       setIsMobile(window.innerWidth < 768);
//     };
//     checkMobile();
//     window.addEventListener("resize", checkMobile);
//     return () => {
//       window.removeEventListener("resize", checkMobile);
//     };
//   }, []);
//   const fetchData = async () => {
//     if (!user) return;
//     try {
//       const [productsData, invoicesData, customersData, profileData] =
//         await Promise.all([
//           getProducts(user.uid),
//           getInvoices(user.uid),
//           getCustomers(user.uid),
//           getStoreProfile(user.uid),
//         ]);
//       setProducts(productsData);
//       setInvoices(invoicesData);
//       setCustomers(customersData);
//       setStoreProfile(profileData);
//     } catch (error) {
//       console.error("[v0] Error loading invoice data:", error);
//       toast({
//         title: "Error",
//         description: "Failed to load data",
//         variant: "destructive",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };
//   useEffect(() => {
//     fetchData();
//   }, [user, toast]);
//   // Reset form when dialog opens/closes
//   useEffect(() => {
//     if (!open) {
//       setItems([]);
//       setSelectedProductId("");
//       setSelectedQuantity("");
//       setDiscountPercent(0);
//       setSelectedCustomerId("");
//     }
//   }, [open]);
//   // Sort invoices
//   const sortedInvoices = [...invoices].sort((a, b) => {
//     let aValue: any, bValue: any;
//     switch (sortField) {
//       case "date":
//         aValue = a.createdAt ? new Date(a.createdAt).getTime() : 0;
//         bValue = b.createdAt ? new Date(b.createdAt).getTime() : 0;
//         break;
//       case "total":
//         aValue = a.totalAmount;
//         bValue = b.totalAmount;
//         break;
//       case "status":
//         aValue = a.status;
//         bValue = b.status;
//         break;
//       default:
//         aValue = a.createdAt ? new Date(a.createdAt).getTime() : 0;
//         bValue = b.createdAt ? new Date(b.createdAt).getTime() : 0;
//     }
//     if (sortDirection === "asc") {
//       return aValue > bValue ? 1 : -1;
//     } else {
//       return aValue < bValue ? 1 : -1;
//     }
//   });
//   // Filter invoices based on search term
//   const filteredInvoices = sortedInvoices.filter(
//     (invoice) =>
//       invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       (invoice.customerName &&
//         invoice.customerName
//           .toLowerCase()
//           .includes(searchTerm.toLowerCase())) ||
//       invoice.status.toLowerCase().includes(searchTerm.toLowerCase())
//   );
//   // Handle sort
//   const handleSort = (field: "date" | "total" | "status") => {
//     if (sortField === field) {
//       setSortDirection(sortDirection === "asc" ? "desc" : "asc");
//     } else {
//       setSortField(field);
//       setSortDirection("desc");
//     }
//   };
//   // Excel Export Function
//   const exportToExcel = () => {
//     if (invoices.length === 0) {
//       toast({
//         title: "Error",
//         description: "No invoices to export",
//         variant: "destructive",
//       });
//       return;
//     }
//     try {
//       const headers = [
//         "Invoice #",
//         "Customer",
//         "Items",
//         "Total",
//         "Paid",
//         "Remaining",
//         "Discount",
//         "Status",
//         "Date & Time",
//       ];
//       const csvData = invoices.map((invoice) => {
//         const subtotal = invoice.items.reduce(
//           (sum, item) => sum + item.total,
//           0
//         );
//         const paidAmount = invoice.paidAmount || 0;
//         const remainingAmount =
//           invoice.remainingAmount || invoice.totalAmount - paidAmount;
//         const discountPercent = invoice.discountPercent || 0;
//         return [
//           invoice.invoiceNumber,
//           invoice.customerName || "Walk-in",
//           invoice.items.length,
//           `PKR ${invoice.totalAmount.toLocaleString()}`,
//           `PKR ${paidAmount.toLocaleString()}`,
//           `PKR ${remainingAmount.toLocaleString()}`,
//           `${discountPercent}%`,
//           invoice.status,
//           invoice.createdAt
//             ? new Date(invoice.createdAt).toLocaleString()
//             : "N/A",
//         ];
//       });
//       const csvContent = [headers, ...csvData]
//         .map((row) => row.map((field) => `"${field}"`).join(","))
//         .join("\n");
//       const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
//       const link = document.createElement("a");
//       const url = URL.createObjectURL(blob);
//       link.setAttribute("href", url);
//       link.setAttribute(
//         "download",
//         `invoices_${new Date().toISOString().split("T")[0]}.csv`
//       );
//       link.style.visibility = "hidden";
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);
//       toast({
//         title: "Success",
//         description: "Invoices exported successfully",
//       });
//     } catch (error) {
//       console.error("[v0] Error exporting to Excel:", error);
//       toast({
//         title: "Error",
//         description: "Failed to export invoices",
//         variant: "destructive",
//       });
//     }
//   };
//   // Advanced Excel Export with more details
//   const exportDetailedExcel = async () => {
//     if (invoices.length === 0) {
//       toast({
//         title: "Error",
//         description: "No invoices to export",
//         variant: "destructive",
//       });
//       return;
//     }
//     const result = await Swal.fire({
//       title: "Export Options",
//       text: "Choose export format",
//       icon: "question",
//       showCancelButton: true,
//       confirmButtonText: "Detailed Export",
//       cancelButtonText: "Simple Export",
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#6b7280",
//     });
//     if (result.isConfirmed) {
//       exportDetailedFormat();
//     } else {
//       exportToExcel();
//     }
//   };
//   const exportDetailedFormat = () => {
//     try {
//       const headers = [
//         "Invoice #",
//         "Customer",
//         "Product Name",
//         "Quantity",
//         "Unit Price",
//         "Line Total",
//         "Subtotal",
//         "Discount %",
//         "Discount Amount",
//         "Total Amount",
//         "Paid Amount",
//         "Remaining Amount",
//         "Status",
//         "Date & Time",
//         "Payment Method",
//       ];
//       const csvData: string[][] = [];
//       invoices.forEach((invoice) => {
//         const subtotal = invoice.items.reduce(
//           (sum, item) => sum + item.total,
//           0
//         );
//         const paidAmount = invoice.paidAmount || 0;
//         const remainingAmount =
//           invoice.remainingAmount || invoice.totalAmount - paidAmount;
//         const discountPercent = invoice.discountPercent || 0;
//         const discountAmount = (subtotal * discountPercent) / 100;
//         if (invoice.items.length > 0) {
//           invoice.items.forEach((item, index) => {
//             csvData.push([
//               invoice.invoiceNumber,
//               invoice.customerName || "Walk-in",
//               item.productName,
//               item.quantity.toString(),
//               `PKR ${item.price.toLocaleString()}`,
//               `PKR ${item.total.toLocaleString()}`,
//               index === 0 ? `PKR ${subtotal.toLocaleString()}` : "",
//               index === 0 ? `${discountPercent}%` : "",
//               index === 0 ? `PKR ${discountAmount.toLocaleString()}` : "",
//               index === 0 ? `PKR ${invoice.totalAmount.toLocaleString()}` : "",
//               index === 0 ? `PKR ${paidAmount.toLocaleString()}` : "",
//               index === 0 ? `PKR ${remainingAmount.toLocaleString()}` : "",
//               index === 0 ? invoice.status : "",
//               index === 0
//                 ? invoice.createdAt
//                   ? new Date(invoice.createdAt).toLocaleString()
//                   : "N/A"
//                 : "",
//               index === 0 ? invoice.payments?.[0]?.method || "N/A" : "",
//             ]);
//           });
//         } else {
//           csvData.push([
//             invoice.invoiceNumber,
//             invoice.customerName || "Walk-in",
//             "No Items",
//             "0",
//             "PKR 0",
//             "PKR 0",
//             "PKR 0",
//             "0%",
//             "PKR 0",
//             `PKR ${invoice.totalAmount.toLocaleString()}`,
//             `PKR ${paidAmount.toLocaleString()}`,
//             `PKR ${remainingAmount.toLocaleString()}`,
//             invoice.status,
//             invoice.createdAt
//               ? new Date(invoice.createdAt).toLocaleString()
//               : "N/A",
//             invoice.payments?.[0]?.method || "N/A",
//           ]);
//         }
//       });
//       const csvContent = [headers, ...csvData]
//         .map((row) => row.map((field) => `"${field}"`).join(","))
//         .join("\n");
//       const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
//       const link = document.createElement("a");
//       const url = URL.createObjectURL(blob);
//       link.setAttribute("href", url);
//       link.setAttribute(
//         "download",
//         `detailed_invoices_${new Date().toISOString().split("T")[0]}.csv`
//       );
//       link.style.visibility = "hidden";
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);
//       toast({
//         title: "Success",
//         description: "Detailed invoices exported successfully",
//       });
//     } catch (error) {
//       console.error("[v0] Error exporting detailed Excel:", error);
//       toast({
//         title: "Error",
//         description: "Failed to export detailed invoices",
//         variant: "destructive",
//       });
//     }
//   };
//   const handleAddItem = () => {
//     if (!selectedProductId) {
//       toast({
//         title: "Error",
//         description: "Please select a product",
//         variant: "destructive",
//       });
//       return;
//     }
//     if (!selectedQuantity || Number(selectedQuantity) < 1) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid quantity",
//         variant: "destructive",
//       });
//       return;
//     }
//     const product = products.find((p) => p.id === selectedProductId);
//     if (!product) {
//       toast({
//         title: "Error",
//         description: "Product not found",
//         variant: "destructive",
//       });
//       return;
//     }
//     const quantity = Number(selectedQuantity);
//     if (product.quantity < quantity) {
//       toast({
//         title: "Error",
//         description: `Insufficient stock. Available: ${product.quantity}`,
//         variant: "destructive",
//       });
//       return;
//     }
//     const sellPrice = product.sellPrice || product.price || 0;
//     const newItem: InvoiceItem = {
//       productId: product.id!,
//       productName: product.name,
//       quantity: quantity,
//       price: sellPrice,
//       total: sellPrice * quantity,
//     };
//     setItems([...items, newItem]);
//     setSelectedProductId("");
//     setSelectedQuantity("");
//   };
//   const handleEditAddItem = () => {
//     if (!editSelectedProductId) {
//       toast({
//         title: "Error",
//         description: "Please select a product",
//         variant: "destructive",
//       });
//       return;
//     }
//     if (!editSelectedQuantity || Number(editSelectedQuantity) < 1) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid quantity",
//         variant: "destructive",
//       });
//       return;
//     }
//     const product = products.find((p) => p.id === editSelectedProductId);
//     if (!product) {
//       toast({
//         title: "Error",
//         description: "Product not found",
//         variant: "destructive",
//       });
//       return;
//     }
//     const quantity = Number(editSelectedQuantity);
//     const existingItemIndex = editItems.findIndex(
//       (item) => item.productId === editSelectedProductId
//     );
//     if (existingItemIndex >= 0) {
//       const updatedItems = [...editItems];
//       const newQuantity = updatedItems[existingItemIndex].quantity + quantity;
//       if (product.quantity < newQuantity) {
//         toast({
//           title: "Error",
//           description: `Insufficient stock. Available: ${product.quantity}`,
//           variant: "destructive",
//         });
//         return;
//       }
//       updatedItems[existingItemIndex].quantity = newQuantity;
//       updatedItems[existingItemIndex].total =
//         updatedItems[existingItemIndex].price * newQuantity;
//       setEditItems(updatedItems);
//     } else {
//       if (product.quantity < quantity) {
//         toast({
//           title: "Error",
//           description: `Insufficient stock. Available: ${product.quantity}`,
//           variant: "destructive",
//         });
//         return;
//       }
//       const sellPrice = product.sellPrice || product.price || 0;
//       const newItem: InvoiceItem = {
//         productId: product.id!,
//         productName: product.name,
//         quantity: quantity,
//         price: sellPrice,
//         total: sellPrice * quantity,
//       };
//       setEditItems([...editItems, newItem]);
//     }
//     setEditSelectedProductId("");
//     setEditSelectedQuantity("");
//   };
//   const handleRemoveItem = (index: number) => {
//     setItems(items.filter((_, i) => i !== index));
//   };
//   const handleEditRemoveItem = (index: number) => {
//     setEditItems(editItems.filter((_, i) => i !== index));
//   };
//   const handleEditItemQuantity = (index: number, newQuantity: number) => {
//     if (newQuantity < 1) return;
//     const updatedItems = [...editItems];
//     const product = products.find(
//       (p) => p.id === updatedItems[index].productId
//     );
//     if (product && product.quantity < newQuantity) {
//       toast({
//         title: "Error",
//         description: `Insufficient stock. Available: ${product.quantity}`,
//         variant: "destructive",
//       });
//       return;
//     }
//     updatedItems[index].quantity = newQuantity;
//     updatedItems[index].total = updatedItems[index].price * newQuantity;
//     setEditItems(updatedItems);
//   };
//   const subtotal = items.reduce((sum, item) => sum + item.total, 0);
//   const discountAmount = (subtotal * discountPercent) / 100;
//   const totalAmount = subtotal - discountAmount;
//   const editSubtotal = editItems.reduce((sum, item) => sum + item.total, 0);
//   const editDiscountAmount = (editSubtotal * editDiscountPercent) / 100;
//   const editTotalAmount = editSubtotal - editDiscountAmount;
//   // Stock restore function for invoice deletion
//   const restoreProductStock = async (invoiceItems: InvoiceItem[]) => {
//     if (!user) return;
//     try {
//       console.log(
//         "[v0] Restoring stock for deleted invoice items:",
//         invoiceItems
//       );
//       for (const item of invoiceItems) {
//         const product = products.find((p) => p.id === item.productId);
//         if (product) {
//           const currentQuantity = product.quantity || 0;
//           const newQuantity = currentQuantity + item.quantity;
//           console.log(
//             `[v0] Restoring stock for ${product.name}: ${currentQuantity} -> ${newQuantity}`
//           );
//           // Update product stock in Firebase
//           await updateProduct(user.uid, item.productId, {
//             ...product,
//             quantity: newQuantity,
//           });
//         }
//       }
//       console.log("[v0] Stock restored successfully");
//     } catch (error) {
//       console.error("[v0] Error restoring product stock:", error);
//       throw error;
//     }
//   };
//   const handleSaveDraft = async () => {
//     if (items.length === 0) {
//       toast({
//         title: "Error",
//         description: "Add at least one item",
//         variant: "destructive",
//       });
//       return;
//     }
//     if (!user) return;
//     try {
//       const invoiceNumber = `INV-${Date.now()}`;
//       const customerId =
//         selectedCustomerId === "walk-in" ? "" : selectedCustomerId;
//       const selectedCustomer = customerId
//         ? customers.find((c) => c.id === customerId)
//         : null;
//       // Create invoice - Firebase service will handle stock automatically
//       await createInvoice(
//         {
//           invoiceNumber,
//           items,
//           totalAmount,
//           discountPercent,
//           status: "draft",
//           userId: user.uid,
//           customerId: customerId,
//           customerName: selectedCustomer?.name || "",
//           paidAmount: 0,
//           remainingAmount: totalAmount,
//           payments: [],
//         },
//         user.email || undefined
//       );
//       // Refresh data to get updated stock
//       await fetchData();
//       // Reset form
//       setItems([]);
//       setDiscountPercent(0);
//       setSelectedCustomerId("");
//       setSelectedProductId("");
//       setSelectedQuantity("");
//       setOpen(false);
//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice saved as draft successfully",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error creating draft invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text:
//           error instanceof Error
//             ? error.message
//             : "Failed to save draft invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };
//   const handleCreateInvoice = async () => {
//     if (items.length === 0) {
//       toast({
//         title: "Error",
//         description: "Add at least one item",
//         variant: "destructive",
//       });
//       return;
//     }
//     if (!user) return;
//     try {
//       const invoiceNumber = `INV-${Date.now()}`;
//       const customerId =
//         selectedCustomerId === "walk-in" ? "" : selectedCustomerId;
//       const selectedCustomer = customerId
//         ? customers.find((c) => c.id === customerId)
//         : null;
//       // Create invoice - Firebase service will handle stock automatically
//       await createInvoice(
//         {
//           invoiceNumber,
//           items,
//           totalAmount,
//           discountPercent,
//           status: "paid",
//           userId: user.uid,
//           customerId: customerId,
//           customerName: selectedCustomer?.name || "",
//           paidAmount: totalAmount,
//           remainingAmount: 0,
//           payments: [
//             {
//               amount: totalAmount,
//               method: "cash",
//               date: new Date().toISOString(),
//               note: "Full payment received",
//             },
//           ],
//         },
//         user.email || undefined
//       );
//       // Refresh data to get updated stock
//       await fetchData();
//       // Reset form
//       setItems([]);
//       setDiscountPercent(0);
//       setSelectedCustomerId("");
//       setSelectedProductId("");
//       setSelectedQuantity("");
//       setOpen(false);
//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice created successfully with full payment",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error creating invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text:
//           error instanceof Error ? error.message : "Failed to create invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };
//   // Mark as Paid function
//   const handleMarkAsPaid = async (invoice: Invoice) => {
//     if (!user) return;
//     const result = await Swal.fire({
//       title: "Mark as Paid?",
//       text: "This will update the invoice status to paid and record full payment.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, mark as paid!",
//     });
//     if (!result.isConfirmed) return;
//     try {
//       const updatedInvoiceData = {
//         ...invoice,
//         status: "paid",
//         paidAmount: invoice.totalAmount,
//         remainingAmount: 0,
//         payments: [
//           ...(invoice.payments || []),
//           {
//             amount: invoice.totalAmount - (invoice.paidAmount || 0),
//             method: "cash",
//             date: new Date().toISOString(),
//             note: "Full payment received",
//           },
//         ],
//       };
//       const cleanInvoiceData = Object.fromEntries(
//         Object.entries(updatedInvoiceData).filter(
//           ([_, value]) => value !== undefined
//         )
//       );
//       await updateInvoice(user.uid, invoice.id!, cleanInvoiceData);
//       const updatedInvoices = await getInvoices(user.uid);
//       setInvoices(updatedInvoices);
//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice marked as paid successfully",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error marking invoice as paid:", error);
//       Swal.fire({
//         title: "Error!",
//         text:
//           error instanceof Error
//             ? error.message
//             : "Failed to mark invoice as paid",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };
//   const handleEditSubmit = async () => {
//     if (editItems.length === 0) {
//       toast({
//         title: "Error",
//         description: "Add at least one item",
//         variant: "destructive",
//       });
//       return;
//     }
//     if (!user || !editingInvoice) return;
//     try {
//       const customerId =
//         editSelectedCustomerId === "walk-in" ? "" : editSelectedCustomerId;
//       const selectedCustomer = customerId
//         ? customers.find((c) => c.id === customerId)
//         : null;
//       const updatedInvoiceData = {
//         ...editingInvoice,
//         items: editItems,
//         totalAmount: editTotalAmount,
//         discountPercent: editDiscountPercent,
//         customerId: customerId || "",
//         customerName: selectedCustomer?.name || "",
//         remainingAmount: editTotalAmount - (editingInvoice.paidAmount || 0),
//       };
//       const cleanInvoiceData = Object.fromEntries(
//         Object.entries(updatedInvoiceData).filter(
//           ([_, value]) => value !== undefined
//         )
//       );
//       await updateInvoice(user.uid, editingInvoice.id!, cleanInvoiceData);
//       const updatedInvoices = await getInvoices(user.uid);
//       setInvoices(updatedInvoices);
//       setEditOpen(false);
//       setEditingInvoice(null);
//       setEditItems([]);
//       setEditDiscountPercent(0);
//       setEditSelectedCustomerId("");
//       setEditSelectedProductId("");
//       setEditSelectedQuantity("");
//       await Swal.fire({
//         title: "Success!",
//         text: "Invoice updated successfully",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error updating invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to update invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };
//   const handlePayment = async () => {
//     if (!selectedInvoice || !paymentAmount || Number(paymentAmount) <= 0) {
//       toast({
//         title: "Error",
//         description: "Please enter a valid payment amount",
//         variant: "destructive",
//       });
//       return;
//     }
//     if (!user) return;
//     const paymentValue = Number(paymentAmount);
//     const currentPaid = selectedInvoice.paidAmount || 0;
//     const remainingAmount =
//       selectedInvoice.remainingAmount ||
//       selectedInvoice.totalAmount - currentPaid;
//     if (paymentValue > remainingAmount) {
//       toast({
//         title: "Error",
//         description: `Payment amount cannot exceed remaining amount. Remaining: PKR ${remainingAmount.toLocaleString()}`,
//         variant: "destructive",
//       });
//       return;
//     }
//     try {
//       const newPaidAmount = currentPaid + paymentValue;
//       const newRemainingAmount = selectedInvoice.totalAmount - newPaidAmount;
//       const newPayment = {
//         amount: paymentValue,
//         method: paymentMethod,
//         date: new Date().toISOString(),
//         note: `Payment via ${paymentMethod}`,
//       };
//       const updatedPayments = [...(selectedInvoice.payments || []), newPayment];
//       let newStatus = selectedInvoice.status;
//       if (newRemainingAmount <= 0) {
//         newStatus = "paid";
//       } else if (newPaidAmount > 0) {
//         newStatus = "partial";
//       }
//       const updatedInvoiceData = {
//         ...selectedInvoice,
//         paidAmount: newPaidAmount,
//         remainingAmount: newRemainingAmount,
//         status: newStatus,
//         payments: updatedPayments,
//       };
//       const cleanInvoiceData = Object.fromEntries(
//         Object.entries(updatedInvoiceData).filter(
//           ([_, value]) => value !== undefined
//         )
//       );
//       await updateInvoice(user.uid, selectedInvoice.id!, cleanInvoiceData);
//       const updatedInvoices = await getInvoices(user.uid);
//       setInvoices(updatedInvoices);
//       setPaymentOpen(false);
//       setPaymentAmount("");
//       setPaymentMethod("cash");
//       await Swal.fire({
//         title: "Success!",
//         text: `Payment of PKR ${paymentValue.toLocaleString()} recorded successfully`,
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error recording payment:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to record payment",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };
//   const handleEdit = (invoice: Invoice) => {
//     setEditingInvoice(invoice);
//     setEditItems([...invoice.items]);
//     setEditDiscountPercent(invoice.discountPercent || 0);
//     setEditSelectedCustomerId(invoice.customerId || "walk-in");
//     setEditOpen(true);
//   };
//   // FIXED: Stock restoration on delete
//   const handleDelete = async (invoiceId: string) => {
//     if (!user) return;
//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "This will delete the invoice and restore product stock.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#000000",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, delete it!",
//     });
//     if (!result.isConfirmed) return;
//     try {
//       const invoiceToDelete = invoices.find((inv) => inv.id === invoiceId);
//       if (invoiceToDelete) {
//         // Restore product stock when invoice is deleted
//         await restoreProductStock(invoiceToDelete.items);
//       }
//       await deleteInvoice(user.uid, invoiceId);
//       // Refresh data to get updated stock
//       await fetchData();
//       await Swal.fire({
//         title: "Deleted!",
//         text: "Invoice has been deleted and stock restored.",
//         icon: "success",
//         confirmButtonColor: "#000000",
//       });
//     } catch (error) {
//       console.error("[v0] Error deleting invoice:", error);
//       Swal.fire({
//         title: "Error!",
//         text: "Failed to delete invoice",
//         icon: "error",
//         confirmButtonColor: "#000000",
//       });
//     }
//   };
//   const openPaymentDialog = (invoice: Invoice) => {
//     setSelectedInvoice(invoice);
//     setPaymentAmount("");
//     setPaymentMethod("cash");
//     setPaymentOpen(true);
//   };
//   const toggleInvoiceDetails = (invoiceId: string) => {
//     if (expandedInvoiceId === invoiceId) {
//       setExpandedInvoiceId(null);
//     } else {
//       setExpandedInvoiceId(invoiceId);
//     }
//   };
//   const getMobileModalClass = () => {
//     return isMobile
//       ? "fixed top-60 left-1/2 -translate-x-1/2 max-h-[80vh] overflow-y-auto rounded-xl"
//       : "";
//   };
//   return (
//     <div className="flex min-h-screen bg-gray-50">
//       <Sidebar />
//       <main className="flex-1 lg:ml-64 md:ml-64 md:pt-0 overflow-auto pt-16 lg:pt-0">
//         <div className="p-4 lg:p-6 max-w-7xl mx-auto w-full">
//           {/* Header Section */}
//           <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
//             <div className="w-full lg:w-auto">
//               <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
//                 Invoice Management
//               </h1>
//               <p className="text-gray-600 text-sm lg:text-base">
//                 Create and manage customer invoices
//               </p>
//             </div>
//             <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
//               <Button
//                 onClick={exportDetailedExcel}
//                 variant="outline"
//                 className="bg-white hover:bg-gray-50 text-gray-700 border-gray-300 w-full sm:w-auto justify-center"
//                 size="sm"
//               >
//                 <Download className="w-4 h-4 mr-2" />
//                 Export Excel
//               </Button>
//               <Dialog open={open} onOpenChange={setOpen}>
//                 <DialogTrigger asChild>
//                   <Button
//                     className="bg-gray-900 hover:bg-gray-800 text-white w-full sm:w-auto justify-center"
//                     size="sm"
//                   >
//                     <Plus className="w-4 h-4 mr-2" />
//                     New Invoice
//                   </Button>
//                 </DialogTrigger>
//                 <DialogContent
//                   className={`bg-white border-gray-300 text-black w-full md:max-w-2xl ${getMobileModalClass()}`}
//                 >
//                   <DialogHeader className="border-b border-gray-200 pb-4">
//                     <DialogTitle className="text-xl text-black">
//                       Create New Invoice
//                     </DialogTitle>
//                   </DialogHeader>
//                   <div className="space-y-4 mt-4">
//                     <div className="space-y-2">
//                       <label className="text-sm text-gray-700 mb-2 block">
//                         Select Customer (Optional)
//                       </label>
//                       <Select
//                         value={selectedCustomerId}
//                         onValueChange={setSelectedCustomerId}
//                       >
//                         <SelectTrigger className="bg-white border-gray-300 text-black">
//                           <SelectValue placeholder="Choose a customer" />
//                         </SelectTrigger>
//                         <SelectContent className="bg-white border-gray-300">
//                           <SelectItem value="walk-in" className="text-black">
//                             Walk-in Customer
//                           </SelectItem>
//                           {customers.length === 0 ? (
//                             <SelectItem value="no-customers" disabled>
//                               No customers available
//                             </SelectItem>
//                           ) : (
//                             customers.map((customer) => (
//                               <SelectItem
//                                 key={customer.id}
//                                 value={customer.id!}
//                                 className="text-black"
//                               >
//                                 {customer.name}{" "}
//                                 {customer.phone ? `(${customer.phone})` : ""}
//                               </SelectItem>
//                             ))
//                           )}
//                         </SelectContent>
//                       </Select>
//                     </div>
//                     <div className="space-y-2">
//                       <label className="text-sm text-gray-700 mb-2 block">
//                         Select Product
//                       </label>
//                       <Select
//                         value={selectedProductId}
//                         onValueChange={setSelectedProductId}
//                       >
//                         <SelectTrigger className="bg-white border-gray-300 text-black">
//                           <SelectValue placeholder="Choose a product" />
//                         </SelectTrigger>
//                         <SelectContent className="bg-white border-gray-300">
//                           {products.length === 0 ? (
//                             <SelectItem value="no-products" disabled>
//                               No products available
//                             </SelectItem>
//                           ) : (
//                             products
//                               .filter((p) => p.quantity > 0)
//                               .map((product) => (
//                                 <SelectItem
//                                   key={product.id}
//                                   value={product.id!}
//                                   className="text-black"
//                                 >
//                                   {product.name} (Stock: {product.quantity})
//                                 </SelectItem>
//                               ))
//                           )}
//                         </SelectContent>
//                       </Select>
//                     </div>
//                     <div className="flex flex-col sm:flex-row gap-2">
//                       <Input
//                         type="number"
//                         placeholder="Enter quantity"
//                         value={selectedQuantity}
//                         onChange={(e) => setSelectedQuantity(e.target.value)}
//                         className="bg-white border-gray-300 text-black flex-1"
//                         min="1"
//                       />
//                       <Button
//                         onClick={handleAddItem}
//                         className="bg-black hover:bg-gray-800 text-white sm:w-auto justify-center"
//                       >
//                         Add Item
//                       </Button>
//                     </div>
//                     {items.length > 0 && (
//                       <>
//                         <div className="border border-gray-200 rounded-lg overflow-hidden">
//                           <div className="overflow-x-auto">
//                             <Table>
//                               <TableHeader className="bg-gray-100">
//                                 <TableRow>
//                                   <TableHead className="text-black font-medium text-xs">
//                                     Product
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs w-20">
//                                     Qty
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs hidden xs:table-cell">
//                                     Price
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs">
//                                     Total
//                                   </TableHead>
//                                   <TableHead className="text-black font-medium text-xs w-16">
//                                     Action
//                                   </TableHead>
//                                 </TableRow>
//                               </TableHeader>
//                               <TableBody>
//                                 {items.map((item, idx) => (
//                                   <TableRow
//                                     key={idx}
//                                     className="border-t border-gray-100"
//                                   >
//                                     <TableCell className="text-black text-sm py-2">
//                                       <div
//                                         className="max-w-[120px] truncate"
//                                         title={item.productName}
//                                       >
//                                         {item.productName}
//                                       </div>
//                                     </TableCell>
//                                     <TableCell className="text-black text-sm py-2">
//                                       {item.quantity}
//                                     </TableCell>
//                                     <TableCell className="text-black text-sm py-2 hidden xs:table-cell">
//                                       PKR {item.price.toLocaleString()}
//                                     </TableCell>
//                                     <TableCell className="text-black font-semibold text-sm py-2">
//                                       PKR {item.total.toLocaleString()}
//                                     </TableCell>
//                                     <TableCell className="py-2">
//                                       <Button
//                                         size="sm"
//                                         variant="destructive"
//                                         onClick={() => handleRemoveItem(idx)}
//                                         className="bg-red-100 hover:bg-red-200 border-0 text-red-700 h-7 w-7 p-0"
//                                       >
//                                         ×
//                                       </Button>
//                                     </TableCell>
//                                   </TableRow>
//                                 ))}
//                               </TableBody>
//                             </Table>
//                           </div>
//                         </div>
//                         <div className="space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
//                           <div className="flex justify-between text-black text-sm">
//                             <span>Subtotal:</span>
//                             <span className="font-semibold">
//                               PKR {subtotal.toLocaleString()}
//                             </span>
//                           </div>
//                           <div>
//                             <label className="text-sm text-gray-700 mb-2 block">
//                               Discount (%)
//                             </label>
//                             <Input
//                               type="number"
//                               value={discountPercent}
//                               onChange={(e) =>
//                                 setDiscountPercent(
//                                   Math.max(0, Number(e.target.value))
//                                 )
//                               }
//                               className="bg-white border-gray-300 text-black"
//                               min="0"
//                               max="100"
//                             />
//                             <p className="text-xs text-gray-600 mt-1">
//                               Discount: - PKR {discountAmount.toLocaleString()}
//                             </p>
//                           </div>
//                           <div className="flex justify-between text-lg font-bold text-black pt-3 border-t border-gray-300">
//                             <span>Total:</span>
//                             <span>PKR {totalAmount.toLocaleString()}</span>
//                           </div>
//                         </div>
//                         <div className="flex flex-col sm:flex-row gap-2">
//                           <Button
//                             onClick={handleSaveDraft}
//                             className="flex-1 bg-gray-600 hover:bg-gray-700 text-white"
//                             size="sm"
//                           >
//                             Save as Draft
//                           </Button>
//                           <Button
//                             onClick={handleCreateInvoice}
//                             className="flex-1 bg-black hover:bg-gray-800 text-white"
//                             size="sm"
//                           >
//                             <Save className="w-4 h-4 mr-2" />
//                             Create Invoice
//                           </Button>
//                         </div>
//                       </>
//                     )}
//                     {items.length === 0 && (
//                       <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">
//                         <p className="text-gray-500 text-sm">
//                           Add items to create invoice
//                         </p>
//                       </div>
//                     )}
//                   </div>
//                 </DialogContent>
//               </Dialog>
//             </div>
//           </div>
//           {/* Search and Sort Section */}
//           <div className="flex flex-col lg:flex-row gap-4 mb-6">
//             <div className="flex-1">
//               <div className="relative max-w-md">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
//                 <Input
//                   placeholder="Search invoices by number, customer or status..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="pl-10 bg-white border-gray-300 text-gray-900 placeholder-gray-500"
//                 />
//               </div>
//             </div>
//             <div className="flex gap-2">
//               <Select
//                 value={sortField}
//                 onValueChange={(value: "date" | "total" | "status") =>
//                   handleSort(value)
//                 }
//               >
//                 <SelectTrigger className="bg-white border-gray-300 text-gray-900 w-40">
//                   <SelectValue placeholder="Sort by" />
//                 </SelectTrigger>
//                 <SelectContent className="bg-white border-gray-300">
//                   <SelectItem value="date" className="text-gray-900">
//                     Date
//                   </SelectItem>
//                   <SelectItem value="total" className="text-gray-900">
//                     Total Amount
//                   </SelectItem>
//                   <SelectItem value="status" className="text-gray-900">
//                     Status
//                   </SelectItem>
//                 </SelectContent>
//               </Select>
//               <Button
//                 variant="outline"
//                 onClick={() =>
//                   setSortDirection(sortDirection === "asc" ? "desc" : "asc")
//                 }
//                 className="bg-white border-gray-300 text-gray-900"
//               >
//                 <ArrowUpDown className="w-4 h-4" />
//                 {sortDirection === "asc" ? "Asc" : "Desc"}
//               </Button>
//             </div>
//           </div>
//           {/* Invoices Table - Desktop View */}
//           {loading ? (
//             <Card className="bg-white border-gray-200">
//               <CardContent className="flex justify-center items-center py-12">
//                 <div className="text-gray-600">Loading invoices...</div>
//               </CardContent>
//             </Card>
//           ) : filteredInvoices.length === 0 ? (
//             <Card className="bg-white border-gray-200">
//               <CardContent className="text-center py-12">
//                 <p className="text-gray-500 mb-4">
//                   {searchTerm
//                     ? "No invoices found matching your search"
//                     : "No invoices yet"}
//                 </p>
//                 <p className="text-gray-400 text-sm">
//                   {searchTerm
//                     ? "Try adjusting your search terms"
//                     : "Create your first invoice to get started"}
//                 </p>
//               </CardContent>
//             </Card>
//           ) : (
//             <>
//               {/* Desktop View (Hidden on Mobile) */}
//               <div className="hidden md:block">
//                 <Card className="bg-white border-gray-200 overflow-hidden">
//                   <div className="overflow-x-auto">
//                     <Table>
//                       <TableHeader className="bg-gray-50 border-b border-gray-200">
//                         <TableRow>
//                           <TableHead className="text-gray-700 font-semibold text-xs py-3 w-[120px]">
//                             Invoice #
//                           </TableHead>
//                           <TableHead className="text-gray-700 font-semibold text-xs py-3">
//                             Customer
//                           </TableHead>
//                           <TableHead className="text-gray-700 font-semibold text-xs py-3 w-16">
//                             Items
//                           </TableHead>
//                           <TableHead className="text-gray-700 font-semibold text-xs py-3 w-24">
//                             Total
//                           </TableHead>
//                           <TableHead className="text-gray-700 font-semibold text-xs py-3 w-24">
//                             Paid
//                           </TableHead>
//                           <TableHead className="text-gray-700 font-semibold text-xs py-3 w-28">
//                             Remaining
//                           </TableHead>
//                           <TableHead className="text-gray-700 font-semibold text-xs py-3 w-20">
//                             Discount
//                           </TableHead>
//                           <TableHead className="text-gray-700 font-semibold text-xs py-3 w-24">
//                             Status
//                           </TableHead>
//                           <TableHead className="text-gray-700 font-semibold text-xs py-3 w-40">
//                             Date
//                           </TableHead>
//                           <TableHead className="text-gray-700 font-semibold text-xs py-3 w-32">
//                             Actions
//                           </TableHead>
//                         </TableRow>
//                       </TableHeader>
//                       <TableBody>
//                         {filteredInvoices.map((invoice) => {
//                           const subtotal = invoice.items.reduce(
//                             (sum, item) => sum + item.total,
//                             0
//                           );
//                           const paidAmount = invoice.paidAmount || 0;
//                           const remainingAmount =
//                             invoice.remainingAmount ||
//                             invoice.totalAmount - paidAmount;
//                           return (
//                             <TableRow
//                               key={invoice.id}
//                               className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
//                             >
//                               <TableCell className="py-3">
//                                 <div className="text-gray-900 font-medium text-sm">
//                                   {invoice.invoiceNumber}
//                                 </div>
//                               </TableCell>
//                               <TableCell className="py-3">
//                                 <div
//                                   className="text-gray-700 text-sm max-w-[120px] truncate"
//                                   title={invoice.customerName || "Walk-in"}
//                                 >
//                                   {invoice.customerName || "Walk-in"}
//                                 </div>
//                               </TableCell>
//                               <TableCell className="py-3">
//                                 <span className="text-gray-700 text-sm bg-gray-100 px-2 py-1 rounded-full">
//                                   {invoice.items.length}
//                                 </span>
//                               </TableCell>
//                               <TableCell className="py-3">
//                                 <span className="text-gray-900 font-semibold text-sm">
//                                   PKR {invoice.totalAmount.toLocaleString()}
//                                 </span>
//                               </TableCell>
//                               <TableCell className="py-3">
//                                 <span className="text-green-600 font-semibold text-sm">
//                                   PKR {paidAmount.toLocaleString()}
//                                 </span>
//                               </TableCell>
//                               <TableCell className="py-3">
//                                 <span className="text-red-600 font-semibold text-sm">
//                                   PKR {remainingAmount.toLocaleString()}
//                                 </span>
//                               </TableCell>
//                               <TableCell className="py-3">
//                                 <span className="text-gray-700 text-sm">
//                                   {invoice.discountPercent || 0}%
//                                 </span>
//                               </TableCell>
//                               <TableCell className="py-3">
//                                 <span
//                                   className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                                     invoice.status === "paid"
//                                       ? "bg-green-100 text-green-800"
//                                       : invoice.status === "partial"
//                                       ? "bg-blue-100 text-blue-800"
//                                       : invoice.status === "sent"
//                                       ? "bg-yellow-100 text-yellow-800"
//                                       : "bg-gray-100 text-gray-800"
//                                   }`}
//                                 >
//                                   {invoice.status}
//                                 </span>
//                               </TableCell>
//                               <TableCell className="py-3">
//                                 <span className="text-gray-600 text-xs">
//                                   {invoice.createdAt
//                                     ? new Date(
//                                         invoice.createdAt
//                                       ).toLocaleDateString()
//                                     : "N/A"}
//                                 </span>
//                               </TableCell>
//                               <TableCell className="py-3">
//                                 <div className="flex items-center gap-1">
//                                   <Button
//                                     size="sm"
//                                     variant="ghost"
//                                     onClick={() => handleEdit(invoice)}
//                                     className="h-8 w-8 p-0 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
//                                     title="Edit"
//                                   >
//                                     <Edit className="w-4 h-4" />
//                                   </Button>
//                                   {invoice.status !== "paid" && (
//                                     <>
//                                       <Button
//                                         size="sm"
//                                         variant="ghost"
//                                         onClick={() =>
//                                           openPaymentDialog(invoice)
//                                         }
//                                         className="h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50"
//                                         title="Add Payment"
//                                       >
//                                         <DollarSign className="w-4 h-4" />
//                                       </Button>
//                                       {invoice.remainingAmount > 0 && (
//                                         <Button
//                                           size="sm"
//                                           variant="ghost"
//                                           onClick={() =>
//                                             handleMarkAsPaid(invoice)
//                                           }
//                                           className="h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50"
//                                           title="Mark as Paid"
//                                         >
//                                           <CheckCircle className="w-4 h-4" />
//                                         </Button>
//                                       )}
//                                     </>
//                                   )}
//                                   <Button
//                                     size="sm"
//                                     variant="ghost"
//                                     onClick={() => {
//                                       setSelectedInvoice(invoice);
//                                       setPrintOpen(true);
//                                     }}
//                                     className="h-8 w-8 p-0 text-gray-600 hover:text-blue-600 hover:bg-blue-50"
//                                     title="Print"
//                                   >
//                                     <Printer className="w-4 h-4" />
//                                   </Button>
//                                   <Button
//                                     size="sm"
//                                     variant="ghost"
//                                     onClick={() => handleDelete(invoice.id!)}
//                                     className="h-8 w-8 p-0 text-gray-600 hover:text-red-600 hover:bg-red-50"
//                                     title="Delete"
//                                   >
//                                     <Trash2 className="w-4 h-4" />
//                                   </Button>
//                                 </div>
//                               </TableCell>
//                             </TableRow>
//                           );
//                         })}
//                       </TableBody>
//                     </Table>
//                   </div>
//                 </Card>
//               </div>
//               {/* Mobile View (Visible only on Mobile) */}
//               <div className="md:hidden space-y-3">
//                 {filteredInvoices.map((invoice) => {
//                   const subtotal = invoice.items.reduce(
//                     (sum, item) => sum + item.total,
//                     0
//                   );
//                   const paidAmount = invoice.paidAmount || 0;
//                   const remainingAmount =
//                     invoice.remainingAmount ||
//                     invoice.totalAmount - paidAmount;
//                   const isExpanded = expandedInvoiceId === invoice.id;
//                   return (
//                     <Card
//                       key={invoice.id}
//                       className="bg-white border-gray-200 overflow-hidden"
//                     >
//                       <CardContent className="p-4">
//                         {/* Main Invoice Info */}
//                         <div className="flex justify-between items-start mb-3">
//                           <div>
//                             <h3 className="font-bold text-gray-900">
//                               {invoice.invoiceNumber}
//                             </h3>
//                             <p className="text-sm text-gray-600 mt-1">
//                               {invoice.customerName || "Walk-in"}
//                             </p>
//                           </div>
//                           <div className="text-right">
//                             <p className="font-bold text-gray-900">
//                               PKR {invoice.totalAmount.toLocaleString()}
//                             </p>
//                             <span
//                               className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1 ${
//                                 invoice.status === "paid"
//                                   ? "bg-green-100 text-green-800"
//                                   : invoice.status === "partial"
//                                   ? "bg-blue-100 text-blue-800"
//                                   : invoice.status === "sent"
//                                   ? "bg-yellow-100 text-yellow-800"
//                                   : "bg-gray-100 text-gray-800"
//                               }`}
//                             >
//                               {invoice.status}
//                             </span>
//                           </div>
//                         </div>
//                         {/* Quick Info Row */}
//                         <div className="grid grid-cols-2 gap-2 mb-3">
//                           <div className="text-sm">
//                             <span className="text-gray-600">Items:</span>{" "}
//                             <span className="font-medium">
//                               {invoice.items.length}
//                             </span>
//                           </div>
//                           <div className="text-sm">
//                             <span className="text-gray-600">Discount:</span>{" "}
//                             <span className="font-medium">
//                               {invoice.discountPercent || 0}%
//                             </span>
//                           </div>
//                           <div className="text-sm">
//                             <span className="text-gray-600">Paid:</span>{" "}
//                             <span className="font-medium text-green-600">
//                               PKR {paidAmount.toLocaleString()}
//                             </span>
//                           </div>
//                           <div className="text-sm">
//                             <span className="text-gray-600">Remaining:</span>{" "}
//                             <span className="font-medium text-red-600">
//                               PKR {remainingAmount.toLocaleString()}
//                             </span>
//                           </div>
//                         </div>
//                         {/* Expandable Details Section */}
//                         {isExpanded && (
//                           <div className="mt-4 pt-4 border-t border-gray-200 space-y-3">
//                             <div className="text-sm">
//                               <p className="text-gray-600">
//                                 <span className="font-medium">Date:</span>{" "}
//                                 {invoice.createdAt
//                                   ? new Date(
//                                       invoice.createdAt
//                                     ).toLocaleDateString()
//                                   : "N/A"}
//                               </p>
//                               <p className="text-gray-600 mt-1">
//                                 <span className="font-medium">Time:</span>{" "}
//                                 {invoice.createdAt
//                                   ? new Date(
//                                       invoice.createdAt
//                                     ).toLocaleTimeString()
//                                   : "N/A"}
//                               </p>
//                             </div>
//                             {/* Items Summary */}
//                             {invoice.items.length > 0 && (
//                               <div className="mt-3">
//                                 <h4 className="font-medium text-sm text-gray-700 mb-2">
//                                   Items:
//                                 </h4>
//                                 <div className="space-y-2">
//                                   {invoice.items.slice(0, 3).map((item, idx) => (
//                                     <div
//                                       key={idx}
//                                       className="flex justify-between text-sm"
//                                     >
//                                       <span className="text-gray-600">
//                                         {item.productName}
//                                       </span>
//                                       <span className="font-medium">
//                                         {item.quantity} × PKR{" "}
//                                         {item.price.toLocaleString()}
//                                       </span>
//                                     </div>
//                                   ))}
//                                   {invoice.items.length > 3 && (
//                                     <p className="text-xs text-gray-500">
//                                       +{invoice.items.length - 3} more items
//                                     </p>
//                                   )}
//                                 </div>
//                               </div>
//                             )}
//                             {/* Payment History */}
//                             {invoice.payments && invoice.payments.length > 0 && (
//                               <div className="mt-3">
//                                 <h4 className="font-medium text-sm text-gray-700 mb-2">
//                                   Payments:
//                                 </h4>
//                                 <div className="space-y-2">
//                                   {invoice.payments.map((payment, idx) => (
//                                     <div
//                                       key={idx}
//                                       className="flex justify-between text-sm"
//                                     >
//                                       <span className="text-gray-600">
//                                         {payment.method}
//                                       </span>
//                                       <span className="font-medium text-green-600">
//                                         PKR {payment.amount.toLocaleString()}
//                                       </span>
//                                     </div>
//                                   ))}
//                                 </div>
//                               </div>
//                             )}
//                           </div>
//                         )}
//                         {/* Action Buttons */}
//                         <div className="flex justify-between items-center mt-4">
//                           <Button
//                             size="sm"
//                             variant="outline"
//                             onClick={() => toggleInvoiceDetails(invoice.id!)}
//                             className="text-gray-600 border-gray-300"
//                           >
//                             {isExpanded ? (
//                               <>
//                                 <ChevronUp className="w-4 h-4 mr-1" />
//                                 Less Details
//                               </>
//                             ) : (
//                               <>
//                                 <Eye className="w-4 h-4 mr-1" />
//                                 View Details
//                               </>
//                             )}
//                           </Button>
//                           <div className="flex gap-1">
//                             {invoice.status !== "paid" && (
//                               <>
//                                 <Button
//                                   size="sm"
//                                   variant="ghost"
//                                   onClick={() => openPaymentDialog(invoice)}
//                                   className="h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50"
//                                   title="Add Payment"
//                                 >
//                                   <DollarSign className="w-4 h-4" />
//                                 </Button>
//                                 {invoice.remainingAmount > 0 && (
//                                   <Button
//                                     size="sm"
//                                     variant="ghost"
//                                     onClick={() => handleMarkAsPaid(invoice)}
//                                     className="h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50"
//                                     title="Mark as Paid"
//                                   >
//                                     <CheckCircle className="w-4 h-4" />
//                                   </Button>
//                                 )}
//                               </>
//                             )}
//                             <Button
//                               size="sm"
//                               variant="ghost"
//                               onClick={() => {
//                                 setSelectedInvoice(invoice);
//                                 setPrintOpen(true);
//                               }}
//                               className="h-8 w-8 p-0 text-gray-600 hover:text-blue-600 hover:bg-blue-50"
//                               title="Print"
//                             >
//                               <Printer className="w-4 h-4" />
//                             </Button>
//                             <Button
//                               size="sm"
//                               variant="ghost"
//                               onClick={() => handleDelete(invoice.id!)}
//                               className="h-8 w-8 p-0 text-gray-600 hover:text-red-600 hover:bg-red-50"
//                               title="Delete"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </Button>
//                           </div>
//                         </div>
//                       </CardContent>
//                     </Card>
//                   );
//                 })}
//               </div>
//             </>
//           )}
//           {/* Edit Invoice Dialog */}
//           <Dialog open={editOpen} onOpenChange={setEditOpen}>
//             <DialogContent
//               className={`
//                 bg-white border-gray-300 text-black w-full md:max-w-2xl
//                 md:max-h-[80vh]       /* PC: Height limit */
//                 md:overflow-y-auto    /* PC: Content scroll instead of cutting */
//                 ${getMobileModalClass()}
//               `}
//             >
//               <DialogHeader className="border-b border-gray-200 pb-4">
//                 <DialogTitle className="text-xl text-black">
//                   Edit Invoice
//                 </DialogTitle>
//               </DialogHeader>
//               <div className="space-y-4 mt-4">
//                 <div className="space-y-2">
//                   <label className="text-sm text-gray-700 mb-2 block">
//                     Select Customer (Optional)
//                   </label>
//                   <Select
//                     value={editSelectedCustomerId}
//                     onValueChange={setEditSelectedCustomerId}
//                   >
//                     <SelectTrigger className="bg-white border-gray-300 text-black">
//                       <SelectValue placeholder="Choose a customer" />
//                     </SelectTrigger>
//                     <SelectContent className="bg-white border-gray-300">
//                       <SelectItem value="walk-in" className="text-black">
//                         Walk-in Customer
//                       </SelectItem>
//                       {customers.length === 0 ? (
//                         <SelectItem value="no-customers" disabled>
//                           No customers available
//                         </SelectItem>
//                       ) : (
//                         customers.map((customer) => (
//                           <SelectItem
//                             key={customer.id}
//                             value={customer.id!}
//                             className="text-black"
//                           >
//                             {customer.name}{" "}
//                             {customer.phone ? `(${customer.phone})` : ""}
//                           </SelectItem>
//                         ))
//                       )}
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 <div className="space-y-2">
//                   <label className="text-sm text-gray-700 mb-2 block">
//                     Select Product
//                   </label>
//                   <Select
//                     value={editSelectedProductId}
//                     onValueChange={setEditSelectedProductId}
//                   >
//                     <SelectTrigger className="bg-white border-gray-300 text-black">
//                       <SelectValue placeholder="Choose a product" />
//                     </SelectTrigger>
//                     <SelectContent className="bg-white border-gray-300">
//                       {products.length === 0 ? (
//                         <SelectItem value="no-products" disabled>
//                           No products available
//                         </SelectItem>
//                       ) : (
//                         products
//                           .filter((p) => p.quantity > 0)
//                           .map((product) => (
//                             <SelectItem
//                               key={product.id}
//                               value={product.id!}
//                               className="text-black"
//                             >
//                               {product.name} (Stock: {product.quantity})
//                             </SelectItem>
//                           ))
//                       )}
//                     </SelectContent>
//                   </Select>
//                 </div>
//                 <div className="flex flex-col sm:flex-row gap-2">
//                   <Input
//                     type="number"
//                     placeholder="Enter quantity"
//                     value={editSelectedQuantity}
//                     onChange={(e) => setEditSelectedQuantity(e.target.value)}
//                     className="bg-white border-gray-300 text-black flex-1"
//                     min="1"
//                   />
//                   <Button
//                     onClick={handleEditAddItem}
//                     className="bg-black hover:bg-gray-800 text-white sm:w-auto justify-center"
//                   >
//                     Add Item
//                   </Button>
//                 </div>
//                 {editItems.length > 0 && (
//                   <>
//                     <div className="border border-gray-200 rounded-lg overflow-hidden">
//                       <div className="overflow-x-auto">
//                         <Table>
//                           <TableHeader className="bg-gray-100">
//                             <TableRow>
//                               <TableHead className="text-black font-medium text-xs">
//                                 Product
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs w-24">
//                                 Qty
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs hidden xs:table-cell">
//                                 Price
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs">
//                                 Total
//                               </TableHead>
//                               <TableHead className="text-black font-medium text-xs w-16">
//                                 Action
//                               </TableHead>
//                             </TableRow>
//                           </TableHeader>
//                           <TableBody>
//                             {editItems.map((item, idx) => (
//                               <TableRow
//                                 key={idx}
//                                 className="border-t border-gray-100"
//                               >
//                                 <TableCell className="text-black text-sm py-2">
//                                   <div
//                                     className="max-w-[120px] truncate"
//                                     title={item.productName}
//                                   >
//                                     {item.productName}
//                                   </div>
//                                 </TableCell>
//                                 <TableCell className="text-black text-sm py-2">
//                                   <Input
//                                     type="number"
//                                     value={item.quantity}
//                                     onChange={(e) =>
//                                       handleEditItemQuantity(
//                                         idx,
//                                         Math.max(1, Number(e.target.value))
//                                       )
//                                     }
//                                     className="w-20 bg-white border-gray-300 text-black text-xs h-7"
//                                     min={1}
//                                   />
//                                 </TableCell>
//                                 <TableCell className="text-black text-sm py-2 hidden xs:table-cell">
//                                   PKR {item.price.toLocaleString()}
//                                 </TableCell>
//                                 <TableCell className="text-black font-semibold text-sm py-2">
//                                   PKR {item.total.toLocaleString()}
//                                 </TableCell>
//                                 <TableCell className="py-2">
//                                   <Button
//                                     size="sm"
//                                     variant="destructive"
//                                     onClick={() => handleEditRemoveItem(idx)}
//                                     className="bg-red-100 hover:bg-red-200 border-0 text-red-700 h-7 w-7 p-0"
//                                   >
//                                     ×
//                                   </Button>
//                                 </TableCell>
//                               </TableRow>
//                             ))}
//                           </TableBody>
//                         </Table>
//                       </div>
//                     </div>
//                     <div className="space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
//                       <div className="flex justify-between text-black text-sm">
//                         <span>Subtotal:</span>
//                         <span className="font-semibold">
//                           PKR {editSubtotal.toLocaleString()}
//                         </span>
//                       </div>
//                       <div>
//                         <label className="text-sm text-gray-700 mb-2 block">
//                           Discount (%)
//                         </label>
//                         <Input
//                           type="number"
//                           value={editDiscountPercent}
//                           onChange={(e) =>
//                             setEditDiscountPercent(
//                               Math.max(0, Number(e.target.value))
//                             )
//                           }
//                           className="bg-white border-gray-300 text-black"
//                           min="0"
//                           max="100"
//                         />
//                         <p className="text-xs text-gray-600 mt-1">
//                           Discount: - PKR {editDiscountAmount.toLocaleString()}
//                         </p>
//                       </div>
//                       <div className="flex justify-between text-lg font-bold text-black pt-3 border-t border-gray-300">
//                         <span>Total:</span>
//                         <span>PKR {editTotalAmount.toLocaleString()}</span>
//                       </div>
//                     </div>
//                   </>
//                 )}
//                 <Button
//                   onClick={handleEditSubmit}
//                   className="w-full bg-black hover:bg-gray-800 text-white"
//                   disabled={editItems.length === 0}
//                 >
//                   Update Invoice
//                 </Button>
//               </div>
//             </DialogContent>
//           </Dialog>
//           {/* Payment Dialog */}
//           <Dialog open={paymentOpen} onOpenChange={setPaymentOpen}>
//             <DialogContent
//               className={`bg-white border-gray-300 text-black w-full md:max-w-md ${getMobileModalClass()}`}
//             >
//               <DialogHeader className="border-b border-gray-200 pb-4">
//                 <DialogTitle className="text-xl text-black">
//                   Record Payment
//                 </DialogTitle>
//               </DialogHeader>
//               {selectedInvoice && (
//                 <div className="space-y-4 mt-4">
//                   <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-2">
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Invoice:</span>{" "}
//                       {selectedInvoice.invoiceNumber}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Customer:</span>{" "}
//                       {selectedInvoice.customerName || "Walk-in"}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Total Amount:</span> PKR{" "}
//                       {selectedInvoice.totalAmount.toLocaleString()}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Paid Amount:</span> PKR{" "}
//                       {(selectedInvoice.paidAmount || 0).toLocaleString()}
//                     </p>
//                     <p className="text-sm text-black">
//                       <span className="font-semibold">Remaining:</span> PKR{" "}
//                       {(
//                         selectedInvoice.remainingAmount ||
//                         selectedInvoice.totalAmount -
//                           (selectedInvoice.paidAmount || 0)
//                       ).toLocaleString()}
//                     </p>
//                   </div>
//                   <div>
//                     <label className="text-sm text-gray-700 mb-2 block">
//                       Payment Amount (PKR)
//                     </label>
//                     <Input
//                       type="number"
//                       placeholder="0"
//                       value={paymentAmount}
//                       onChange={(e) => setPaymentAmount(e.target.value)}
//                       className="bg-white border-gray-300 text-black"
//                       min="0"
//                       max={
//                         selectedInvoice.remainingAmount ||
//                         selectedInvoice.totalAmount -
//                           (selectedInvoice.paidAmount || 0)
//                       }
//                     />
//                     <p className="text-xs text-gray-500 mt-1">
//                       Maximum allowed: PKR{" "}
//                       {(
//                         selectedInvoice.remainingAmount ||
//                         selectedInvoice.totalAmount -
//                           (selectedInvoice.paidAmount || 0)
//                       ).toLocaleString()}
//                     </p>
//                   </div>
//                   <div>
//                     <label className="text-sm text-gray-700 mb-2 block">
//                       Payment Method
//                     </label>
//                     <Select
//                       value={paymentMethod}
//                       onValueChange={(value: "cash" | "card" | "bank") =>
//                         setPaymentMethod(value)
//                       }
//                     >
//                       <SelectTrigger className="bg-white border-gray-300 text-black">
//                         <SelectValue placeholder="Select payment method" />
//                       </SelectTrigger>
//                       <SelectContent className="bg-white border-gray-300">
//                         <SelectItem value="cash" className="text-black">
//                           Cash
//                         </SelectItem>
//                         <SelectItem value="card" className="text-black">
//                           Card
//                         </SelectItem>
//                         <SelectItem value="bank" className="text-black">
//                           Bank Transfer
//                         </SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>
//                   <Button
//                     onClick={handlePayment}
//                     className="w-full bg-black hover:bg-gray-800 text-white"
//                   >
//                     Record Payment
//                   </Button>
//                 </div>
//               )}
//             </DialogContent>
//           </Dialog>
//           <Dialog open={printOpen} onOpenChange={setPrintOpen}>
//             <DialogContent
//               className={`bg-white border-gray-300 text-black w-full max-w-3xl p-0 h-150 ${
//                 isMobile
//                   ? "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-h-[90vh] overflow-y-auto rounded-xl shadow-lg w-[95vw]"
//                   : ""
//               }`}
//             >
//               <DialogHeader className="sr-only">
//                 <DialogTitle>Print Invoice</DialogTitle>
//               </DialogHeader>
//               {selectedInvoice && (
//                 <div className="p-4 lg:p-8 bg-white text-black print:p-0 min-w-0 overflow-x-auto">
//                   <div className="w-full">
//                     {/* INVOICE PRINT CONTENT - SEPARATED FOR CLEAN CODE */}
//                     <InvoicePrintContent
//                       invoice={selectedInvoice}
//                       storeProfile={storeProfile}
//                     />
//                     {/* Print/Close Buttons (Hidden ONLY during printing) */}
//                     <div className="flex flex-col lg:flex-row gap-3 mt-6 lg:mt-8 no-print print:hidden">
//                       <Button
//                         onClick={() => window.print()}
//                         className="flex-1 bg-black hover:bg-gray-800 text-white print:hidden"
//                       >
//                         Print Invoice
//                       </Button>
//                       <Button
//                         onClick={() => setPrintOpen(false)}
//                         variant="outline"
//                         className="flex-1 border-gray-300 print:hidden"
//                       >
//                         Close
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </DialogContent>
//           </Dialog>
//         </div>
//       </main>
//     </div>
//   );
// }
// // SEPARATE COMPONENT FOR PRINT CONTENT FOR CLEAN CODE
// function InvoicePrintContent({ invoice, storeProfile }: {
//   invoice: Invoice,
//   storeProfile: StoreProfile | null
// }) {
//   const subtotal = invoice.items.reduce((sum, item) => sum + item.total, 0);
//   const paidAmount = invoice.paidAmount || 0;
//   const remainingAmount = invoice.remainingAmount || invoice.totalAmount - paidAmount;
//   const discountPercent = invoice.discountPercent || 0;
//   const discountAmount = (subtotal * discountPercent) / 100;
//   return (
//     <>
//       {/* Invoice Header Section (Hidden in Print) */}
//       <div className="mb-6 lg:mb-8 pb-4 lg:pb-6 border-b-2 border-gray-300">
//         <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
//           <div>
//             <h1 className="text-2xl lg:text-3xl font-bold text-black print:hidden">
//               INVOICE
//             </h1>
//             <p className="text-gray-600 mt-2 text-sm lg:text-base print:hidden">
//               Professional Invoice Billing
//             </p>
//           </div>
//           <div className="text-left lg:text-right print:hidden">
//             <div className="border-2 border-blue-600 rounded-lg p-3 text-center">
//               <p className="text-base lg:text-lg font-bold text-blue-600">
//                 {storeProfile?.storeName || "Store Name"}
//               </p>
//               <p className="text-sm text-blue-600">
//                 {storeProfile?.phone || "0300-0000000"}
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//       {/* Invoice Details Section */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8">
//         <div>
//           <h3 className="font-bold text-base lg:text-lg text-black ml-2">
//             {storeProfile?.storeName || "Store Name"}
//           </h3>
//           <p className="text-sm ml-2 mb-2">
//             {storeProfile?.phone || "0300-0000000"}
//           </p>
//           <h3 className="font-bold text-base lg:text-lg mb-2 ml-2 text-black print:hidden">
//             Invoice Details
//           </h3>
//           <p className="text-xs lg:text-sm text-gray-700 ml-2">
//             <span className="font-semibold">Invoice #:</span>{" "}
//             {invoice.invoiceNumber}
//           </p>
//           <p className="text-xs lg:text-sm text-gray-700 ml-2">
//             <span className="font-semibold">Date:</span>{" "}
//             {invoice.createdAt
//               ? new Date(invoice.createdAt).toLocaleDateString()
//               : "N/A"}
//           </p>
//           <p className="text-xs lg:text-sm text-gray-700 ml-2">
//             <span className="font-semibold">Time:</span>{" "}
//             {invoice.createdAt
//               ? new Date(invoice.createdAt).toLocaleTimeString()
//               : "N/A"}
//           </p>
//           <p className="text-xs lg:text-sm text-gray-700 ml-2">
//             <span className="font-semibold">Customer:</span>{" "}
//             {invoice.customerName || "Walk-in Customer"}
//           </p>
//           <p className="text-xs lg:text-sm text-gray-700 ml-2">
//             <span className="font-semibold">Status:</span>{" "}
//             {invoice.status.toUpperCase()}
//           </p>
//         </div>
//         <div className="text-left lg:text-right print:hidden">
//           <h3 className="font-bold text-base lg:text-lg mb-2 text-black ml-2">
//             {storeProfile?.storeName || "Store Name"}
//           </h3>
//           <p className="text-xs lg:text-sm text-gray-600 ml-2">
//             Premium Business Suite
//           </p>
//           <p className="text-xs lg:text-sm text-gray-600 mt-2 ml-2">
//             Generated on {new Date().toLocaleDateString()}
//             {invoice.createdAt
//               ? new Date(invoice.createdAt).toLocaleTimeString()
//               : "N/A"}
//           </p>
//         </div>
//       </div>
//       {/* Items Table Section (KEEP in Print) */}
//       <div className="overflow-x-auto">
//         <table className="w-full mb-6 lg:mb-8 border-collapse text-sm lg:text-base min-w-full">
//           <thead>
//             <tr className="bg-black text-white">
//               <th className="text-left p-2 lg:p-3 font-bold text-sm w-auto">
//                 Product Name
//               </th>
//               <th className="text-center p-2 lg:p-3 font-bold text-sm w-[15%]">
//                 Quantity
//               </th>
//               <th className="text-right p-2 lg:p-3 font-bold text-sm hidden sm:table-cell w-[20%]">
//                 Unit Price
//               </th>
//               <th className="text-right p-2 lg:p-3 font-bold text-sm w-[20%]">
//                 Total
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {invoice.items.map((item, idx) => (
//               <tr
//                 key={idx}
//                 className="border-b border-gray-300 hover:bg-gray-50"
//               >
//                 <td className="p-2 lg:p-3 text-black text-sm">
//                   {item.productName}
//                 </td>
//                 <td className="p-2 lg:p-3 text-center text-black font-semibold text-sm">
//                   {item.quantity}
//                 </td>
//                 <td className="p-2 lg:p-3 text-right text-black hidden sm:table-cell text-sm">
//                   PKR {item.price.toLocaleString()}
//                 </td>
//                 <td className="p-2 lg:p-3 text-right text-black font-bold text-sm">
//                   PKR {item.total.toLocaleString()}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//       {/* Totals Summary Section (KEEP in Print) */}
//       <div className="flex justify-center mb-6 lg:mb-8">
//         <div className="w-full sm:max-w-sm lg:w-96">
//           <div className="flex justify-between py-2 border-t-2 border-gray-300 ml-2">
//             <span className="font-semibold text-gray-700 text-sm">
//               Subtotal:
//             </span>
//             <span className="text-black text-sm mr-2">
//               PKR {subtotal.toLocaleString()}
//             </span>
//           </div>
//           {discountPercent > 0 && (
//             <div className="flex justify-between py-2 text-red-600 text-sm ml-2">
//               <span className="font-semibold">
//                 Discount ({discountPercent}%):
//               </span>
//               <span className="mr-2">
//                 - PKR {discountAmount.toLocaleString()}
//               </span>
//             </div>
//           )}
//           <div className="flex justify-between py-3 text-base lg:text-lg font-bold bg-gray-100 px-3 rounded border-b-2 border-gray-300">
//             <span className="text-black">Total Amount:</span>
//             <span className="text-black">
//               PKR {invoice.totalAmount.toLocaleString()}
//             </span>
//           </div>
//           {paidAmount > 0 && (
//             <>
//               <div className="flex justify-between py-2 text-green-600 border-t border-gray-300 text-sm ml-2">
//                 <span className="font-semibold">Paid Amount:</span>
//                 <span className="mr-2">PKR {paidAmount.toLocaleString()}</span>
//               </div>
//               <div className="flex justify-between py-2 text-red-600 text-sm ml-2">
//                 <span className="font-semibold">Remaining Amount:</span>
//                 <span className="mr-2">PKR {remainingAmount.toLocaleString()}</span>
//               </div>
//             </>
//           )}
//         </div>
//       </div>
//       {/* Middle Store Detail Footer / Stamp (HIDE in Print) */}
//       <div className="flex justify-center my-6 lg:my-8 print:hidden">
//         <div className="border-2 border-blue-600 px-4 lg:px-6 py-3 lg:py-4 text-center">
//           <p className="text-base lg:text-lg font-bold text-blue-600">
//             {storeProfile?.storeName || "STORE NAME"}
//           </p>
//           <p className="text-sm text-blue-600 mt-1">
//             {storeProfile?.phone || "0300-1234567"}
//           </p>
//         </div>
//       </div>
//       {/* Final Thank You Message (KEEP in Print) */}
//       <div className="border-t-2 border-gray-300 pt-4 lg:pt-6 text-center text-xs lg:text-sm text-gray-600">
//         <p className="mb-2">Thank you for your business!</p>
//         <p>
//           This is a computer-generated invoice - No signature required
//         </p>
//       </div>
//     </>
//   );
// }
__turbopack_context__.s([
    "default",
    ()=>InvoicesPage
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
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/select.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$sidebar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/sidebar.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/plus.js [app-ssr] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-ssr] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$printer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Printer$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/printer.js [app-ssr] (ecmascript) <export default as Printer>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$pen$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Edit$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/square-pen.js [app-ssr] (ecmascript) <export default as Edit>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$save$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Save$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/save.js [app-ssr] (ecmascript) <export default as Save>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dollar$2d$sign$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__DollarSign$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/dollar-sign.js [app-ssr] (ecmascript) <export default as DollarSign>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [app-ssr] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/download.js [app-ssr] (ecmascript) <export default as Download>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-down.js [app-ssr] (ecmascript) <export default as ArrowUpDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hooks/use-toast.ts [app-ssr] (ecmascript)");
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
function InvoicesPage() {
    const [user] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$firebase$2d$hooks$2f$auth$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAuthState"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["auth"]);
    const { toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useToast"])();
    const [products, setProducts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [invoices, setInvoices] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [customers, setCustomers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [storeProfile, setStoreProfile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [editOpen, setEditOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [printOpen, setPrintOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [paymentOpen, setPaymentOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedInvoice, setSelectedInvoice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [editingInvoice, setEditingInvoice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [items, setItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [editItems, setEditItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [selectedProductId, setSelectedProductId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [editSelectedProductId, setEditSelectedProductId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [selectedQuantity, setSelectedQuantity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [editSelectedQuantity, setEditSelectedQuantity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [discountPercent, setDiscountPercent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [editDiscountPercent, setEditDiscountPercent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [selectedCustomerId, setSelectedCustomerId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [editSelectedCustomerId, setEditSelectedCustomerId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [paymentAmount, setPaymentAmount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [paymentMethod, setPaymentMethod] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("cash");
    const [searchTerm, setSearchTerm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [sortField, setSortField] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("date");
    const [sortDirection, setSortDirection] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("desc");
    // Mobile detection like stock page
    const [isMobile, setIsMobile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const checkMobile = ()=>{
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return ()=>{
            window.removeEventListener("resize", checkMobile);
        };
    }, []);
    const fetchData = async ()=>{
        if (!user) return;
        try {
            const [productsData, invoicesData, customersData, profileData] = await Promise.all([
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getProducts"])(user.uid),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getInvoices"])(user.uid),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getCustomers"])(user.uid),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getStoreProfile"])(user.uid)
            ]);
            setProducts(productsData);
            setInvoices(invoicesData);
            setCustomers(customersData);
            setStoreProfile(profileData);
        } catch (error) {
            console.error("[v0] Error loading invoice data:", error);
            toast({
                title: "Error",
                description: "Failed to load data",
                variant: "destructive"
            });
        } finally{
            setLoading(false);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        fetchData();
    }, [
        user,
        toast
    ]);
    // Reset form when dialog opens/closes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!open) {
            setItems([]);
            setSelectedProductId("");
            setSelectedQuantity("");
            setDiscountPercent(0);
            setSelectedCustomerId("");
        }
    }, [
        open
    ]);
    // Sort invoices
    const sortedInvoices = [
        ...invoices
    ].sort((a, b)=>{
        let aValue, bValue;
        switch(sortField){
            case "date":
                aValue = a.createdAt ? new Date(a.createdAt).getTime() : 0;
                bValue = b.createdAt ? new Date(b.createdAt).getTime() : 0;
                break;
            case "total":
                aValue = a.totalAmount;
                bValue = b.totalAmount;
                break;
            case "status":
                aValue = a.status;
                bValue = b.status;
                break;
            default:
                aValue = a.createdAt ? new Date(a.createdAt).getTime() : 0;
                bValue = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        }
        if (sortDirection === "asc") {
            return aValue > bValue ? 1 : -1;
        } else {
            return aValue < bValue ? 1 : -1;
        }
    });
    // Filter invoices based on search term
    const filteredInvoices = sortedInvoices.filter((invoice)=>invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) || invoice.customerName && invoice.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || invoice.status.toLowerCase().includes(searchTerm.toLowerCase()));
    // Handle sort
    const handleSort = (field)=>{
        if (sortField === field) {
            setSortDirection(sortDirection === "asc" ? "desc" : "asc");
        } else {
            setSortField(field);
            setSortDirection("desc");
        }
    };
    // Excel Export Function
    const exportToExcel = ()=>{
        if (invoices.length === 0) {
            toast({
                title: "Error",
                description: "No invoices to export",
                variant: "destructive"
            });
            return;
        }
        try {
            const headers = [
                "Invoice #",
                "Customer",
                "Items",
                "Total",
                "Paid",
                "Remaining",
                "Discount",
                "Status",
                "Date & Time"
            ];
            const csvData = invoices.map((invoice)=>{
                const subtotal = invoice.items.reduce((sum, item)=>sum + item.total, 0);
                const paidAmount = invoice.paidAmount || 0;
                const remainingAmount = invoice.remainingAmount || invoice.totalAmount - paidAmount;
                const discountPercent = invoice.discountPercent || 0;
                return [
                    invoice.invoiceNumber,
                    invoice.customerName || "Walk-in",
                    invoice.items.length,
                    `PKR ${invoice.totalAmount.toLocaleString()}`,
                    `PKR ${paidAmount.toLocaleString()}`,
                    `PKR ${remainingAmount.toLocaleString()}`,
                    `${discountPercent}%`,
                    invoice.status,
                    invoice.createdAt ? new Date(invoice.createdAt).toLocaleString() : "N/A"
                ];
            });
            const csvContent = [
                headers,
                ...csvData
            ].map((row)=>row.map((field)=>`"${field}"`).join(",")).join("\n");
            const blob = new Blob([
                csvContent
            ], {
                type: "text/csv;charset=utf-8;"
            });
            const link = document.createElement("a");
            const url = URL.createObjectURL(blob);
            link.setAttribute("href", url);
            link.setAttribute("download", `invoices_${new Date().toISOString().split("T")[0]}.csv`);
            link.style.visibility = "hidden";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            toast({
                title: "Success",
                description: "Invoices exported successfully"
            });
        } catch (error) {
            console.error("[v0] Error exporting to Excel:", error);
            toast({
                title: "Error",
                description: "Failed to export invoices",
                variant: "destructive"
            });
        }
    };
    // Advanced Excel Export with more details
    const exportDetailedExcel = async ()=>{
        if (invoices.length === 0) {
            toast({
                title: "Error",
                description: "No invoices to export",
                variant: "destructive"
            });
            return;
        }
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
            title: "Export Options",
            text: "Choose export format",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Detailed Export",
            cancelButtonText: "Simple Export",
            confirmButtonColor: "#000000",
            cancelButtonColor: "#6b7280"
        });
        if (result.isConfirmed) {
            exportDetailedFormat();
        } else {
            exportToExcel();
        }
    };
    const exportDetailedFormat = ()=>{
        try {
            const headers = [
                "Invoice #",
                "Customer",
                "Product Name",
                "Quantity",
                "Unit Price",
                "Line Total",
                "Subtotal",
                "Discount %",
                "Discount Amount",
                "Total Amount",
                "Paid Amount",
                "Remaining Amount",
                "Status",
                "Date & Time",
                "Payment Method"
            ];
            const csvData = [];
            invoices.forEach((invoice)=>{
                const subtotal = invoice.items.reduce((sum, item)=>sum + item.total, 0);
                const paidAmount = invoice.paidAmount || 0;
                const remainingAmount = invoice.remainingAmount || invoice.totalAmount - paidAmount;
                const discountPercent = invoice.discountPercent || 0;
                const discountAmount = subtotal * discountPercent / 100;
                if (invoice.items.length > 0) {
                    invoice.items.forEach((item, index)=>{
                        csvData.push([
                            invoice.invoiceNumber,
                            invoice.customerName || "Walk-in",
                            item.productName,
                            item.quantity.toString(),
                            `PKR ${item.price.toLocaleString()}`,
                            `PKR ${item.total.toLocaleString()}`,
                            index === 0 ? `PKR ${subtotal.toLocaleString()}` : "",
                            index === 0 ? `${discountPercent}%` : "",
                            index === 0 ? `PKR ${discountAmount.toLocaleString()}` : "",
                            index === 0 ? `PKR ${invoice.totalAmount.toLocaleString()}` : "",
                            index === 0 ? `PKR ${paidAmount.toLocaleString()}` : "",
                            index === 0 ? `PKR ${remainingAmount.toLocaleString()}` : "",
                            index === 0 ? invoice.status : "",
                            index === 0 ? invoice.createdAt ? new Date(invoice.createdAt).toLocaleString() : "N/A" : "",
                            index === 0 ? invoice.payments?.[0]?.method || "N/A" : ""
                        ]);
                    });
                } else {
                    csvData.push([
                        invoice.invoiceNumber,
                        invoice.customerName || "Walk-in",
                        "No Items",
                        "0",
                        "PKR 0",
                        "PKR 0",
                        "PKR 0",
                        "0%",
                        "PKR 0",
                        `PKR ${invoice.totalAmount.toLocaleString()}`,
                        `PKR ${paidAmount.toLocaleString()}`,
                        `PKR ${remainingAmount.toLocaleString()}`,
                        invoice.status,
                        invoice.createdAt ? new Date(invoice.createdAt).toLocaleString() : "N/A",
                        invoice.payments?.[0]?.method || "N/A"
                    ]);
                }
            });
            const csvContent = [
                headers,
                ...csvData
            ].map((row)=>row.map((field)=>`"${field}"`).join(",")).join("\n");
            const blob = new Blob([
                csvContent
            ], {
                type: "text/csv;charset=utf-8;"
            });
            const link = document.createElement("a");
            const url = URL.createObjectURL(blob);
            link.setAttribute("href", url);
            link.setAttribute("download", `detailed_invoices_${new Date().toISOString().split("T")[0]}.csv`);
            link.style.visibility = "hidden";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            toast({
                title: "Success",
                description: "Detailed invoices exported successfully"
            });
        } catch (error) {
            console.error("[v0] Error exporting detailed Excel:", error);
            toast({
                title: "Error",
                description: "Failed to export detailed invoices",
                variant: "destructive"
            });
        }
    };
    const handleAddItem = ()=>{
        if (!selectedProductId) {
            toast({
                title: "Error",
                description: "Please select a product",
                variant: "destructive"
            });
            return;
        }
        if (!selectedQuantity || Number(selectedQuantity) < 1) {
            toast({
                title: "Error",
                description: "Please enter a valid quantity",
                variant: "destructive"
            });
            return;
        }
        const product = products.find((p)=>p.id === selectedProductId);
        if (!product) {
            toast({
                title: "Error",
                description: "Product not found",
                variant: "destructive"
            });
            return;
        }
        const quantity = Number(selectedQuantity);
        if (product.quantity < quantity) {
            toast({
                title: "Error",
                description: `Insufficient stock. Available: ${product.quantity}`,
                variant: "destructive"
            });
            return;
        }
        const sellPrice = product.sellPrice || product.price || 0;
        const newItem = {
            productId: product.id,
            productName: product.name,
            quantity: quantity,
            price: sellPrice,
            total: sellPrice * quantity
        };
        setItems([
            ...items,
            newItem
        ]);
        setSelectedProductId("");
        setSelectedQuantity("");
    };
    const handleEditAddItem = ()=>{
        if (!editSelectedProductId) {
            toast({
                title: "Error",
                description: "Please select a product",
                variant: "destructive"
            });
            return;
        }
        if (!editSelectedQuantity || Number(editSelectedQuantity) < 1) {
            toast({
                title: "Error",
                description: "Please enter a valid quantity",
                variant: "destructive"
            });
            return;
        }
        const product = products.find((p)=>p.id === editSelectedProductId);
        if (!product) {
            toast({
                title: "Error",
                description: "Product not found",
                variant: "destructive"
            });
            return;
        }
        const quantity = Number(editSelectedQuantity);
        const existingItemIndex = editItems.findIndex((item)=>item.productId === editSelectedProductId);
        if (existingItemIndex >= 0) {
            const updatedItems = [
                ...editItems
            ];
            const newQuantity = updatedItems[existingItemIndex].quantity + quantity;
            if (product.quantity < newQuantity) {
                toast({
                    title: "Error",
                    description: `Insufficient stock. Available: ${product.quantity}`,
                    variant: "destructive"
                });
                return;
            }
            updatedItems[existingItemIndex].quantity = newQuantity;
            updatedItems[existingItemIndex].total = updatedItems[existingItemIndex].price * newQuantity;
            setEditItems(updatedItems);
        } else {
            if (product.quantity < quantity) {
                toast({
                    title: "Error",
                    description: `Insufficient stock. Available: ${product.quantity}`,
                    variant: "destructive"
                });
                return;
            }
            const sellPrice = product.sellPrice || product.price || 0;
            const newItem = {
                productId: product.id,
                productName: product.name,
                quantity: quantity,
                price: sellPrice,
                total: sellPrice * quantity
            };
            setEditItems([
                ...editItems,
                newItem
            ]);
        }
        setEditSelectedProductId("");
        setEditSelectedQuantity("");
    };
    const handleRemoveItem = (index)=>{
        setItems(items.filter((_, i)=>i !== index));
    };
    const handleEditRemoveItem = (index)=>{
        setEditItems(editItems.filter((_, i)=>i !== index));
    };
    const handleEditItemQuantity = (index, newQuantity)=>{
        if (newQuantity < 1) return;
        const updatedItems = [
            ...editItems
        ];
        const product = products.find((p)=>p.id === updatedItems[index].productId);
        if (product && product.quantity < newQuantity) {
            toast({
                title: "Error",
                description: `Insufficient stock. Available: ${product.quantity}`,
                variant: "destructive"
            });
            return;
        }
        updatedItems[index].quantity = newQuantity;
        updatedItems[index].total = updatedItems[index].price * newQuantity;
        setEditItems(updatedItems);
    };
    const subtotal = items.reduce((sum, item)=>sum + item.total, 0);
    const discountAmount = subtotal * discountPercent / 100;
    const totalAmount = subtotal - discountAmount;
    const editSubtotal = editItems.reduce((sum, item)=>sum + item.total, 0);
    const editDiscountAmount = editSubtotal * editDiscountPercent / 100;
    const editTotalAmount = editSubtotal - editDiscountAmount;
    // Stock restore function for invoice deletion
    const restoreProductStock = async (invoiceItems)=>{
        if (!user) return;
        try {
            console.log("[v0] Restoring stock for deleted invoice items:", invoiceItems);
            for (const item of invoiceItems){
                const product = products.find((p)=>p.id === item.productId);
                if (product) {
                    const currentQuantity = product.quantity || 0;
                    const newQuantity = currentQuantity + item.quantity;
                    console.log(`[v0] Restoring stock for ${product.name}: ${currentQuantity} -> ${newQuantity}`);
                    // Update product stock in Firebase
                    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["updateProduct"])(user.uid, item.productId, {
                        ...product,
                        quantity: newQuantity
                    });
                }
            }
            console.log("[v0] Stock restored successfully");
        } catch (error) {
            console.error("[v0] Error restoring product stock:", error);
            throw error;
        }
    };
    const handleSaveDraft = async ()=>{
        if (items.length === 0) {
            toast({
                title: "Error",
                description: "Add at least one item",
                variant: "destructive"
            });
            return;
        }
        if (!user) return;
        try {
            const invoiceNumber = `INV-${Date.now()}`;
            const customerId = selectedCustomerId === "walk-in" ? "" : selectedCustomerId;
            const selectedCustomer = customerId ? customers.find((c)=>c.id === customerId) : null;
            // Create invoice - Firebase service will handle stock automatically
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createInvoice"])({
                invoiceNumber,
                items,
                totalAmount,
                discountPercent,
                status: "draft",
                userId: user.uid,
                customerId: customerId,
                customerName: selectedCustomer?.name || "",
                paidAmount: 0,
                remainingAmount: totalAmount,
                payments: []
            }, user.email || undefined);
            // Refresh data to get updated stock
            await fetchData();
            // Reset form
            setItems([]);
            setDiscountPercent(0);
            setSelectedCustomerId("");
            setSelectedProductId("");
            setSelectedQuantity("");
            setOpen(false);
            await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                title: "Success!",
                text: "Invoice saved as draft successfully",
                icon: "success",
                confirmButtonColor: "#000000"
            });
        } catch (error) {
            console.error("[v0] Error creating draft invoice:", error);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                title: "Error!",
                text: error instanceof Error ? error.message : "Failed to save draft invoice",
                icon: "error",
                confirmButtonColor: "#000000"
            });
        }
    };
    const handleCreateInvoice = async ()=>{
        if (items.length === 0) {
            toast({
                title: "Error",
                description: "Add at least one item",
                variant: "destructive"
            });
            return;
        }
        if (!user) return;
        try {
            const invoiceNumber = `INV-${Date.now()}`;
            const customerId = selectedCustomerId === "walk-in" ? "" : selectedCustomerId;
            const selectedCustomer = customerId ? customers.find((c)=>c.id === customerId) : null;
            // Create invoice - Firebase service will handle stock automatically
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createInvoice"])({
                invoiceNumber,
                items,
                totalAmount,
                discountPercent,
                status: "paid",
                userId: user.uid,
                customerId: customerId,
                customerName: selectedCustomer?.name || "",
                paidAmount: totalAmount,
                remainingAmount: 0,
                payments: [
                    {
                        amount: totalAmount,
                        method: "cash",
                        date: new Date().toISOString(),
                        note: "Full payment received"
                    }
                ]
            }, user.email || undefined);
            // Refresh data to get updated stock
            await fetchData();
            // Reset form
            setItems([]);
            setDiscountPercent(0);
            setSelectedCustomerId("");
            setSelectedProductId("");
            setSelectedQuantity("");
            setOpen(false);
            await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                title: "Success!",
                text: "Invoice created successfully with full payment",
                icon: "success",
                confirmButtonColor: "#000000"
            });
        } catch (error) {
            console.error("[v0] Error creating invoice:", error);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                title: "Error!",
                text: error instanceof Error ? error.message : "Failed to create invoice",
                icon: "error",
                confirmButtonColor: "#000000"
            });
        }
    };
    // Mark as Paid function
    const handleMarkAsPaid = async (invoice)=>{
        if (!user) return;
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
            title: "Mark as Paid?",
            text: "This will update the invoice status to paid and record full payment.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#000000",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, mark as paid!"
        });
        if (!result.isConfirmed) return;
        try {
            const updatedInvoiceData = {
                ...invoice,
                status: "paid",
                paidAmount: invoice.totalAmount,
                remainingAmount: 0,
                payments: [
                    ...invoice.payments || [],
                    {
                        amount: invoice.totalAmount - (invoice.paidAmount || 0),
                        method: "cash",
                        date: new Date().toISOString(),
                        note: "Full payment received"
                    }
                ]
            };
            const cleanInvoiceData = Object.fromEntries(Object.entries(updatedInvoiceData).filter(([_, value])=>value !== undefined));
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["updateInvoice"])(user.uid, invoice.id, cleanInvoiceData);
            const updatedInvoices = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getInvoices"])(user.uid);
            setInvoices(updatedInvoices);
            await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                title: "Success!",
                text: "Invoice marked as paid successfully",
                icon: "success",
                confirmButtonColor: "#000000"
            });
        } catch (error) {
            console.error("[v0] Error marking invoice as paid:", error);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                title: "Error!",
                text: error instanceof Error ? error.message : "Failed to mark invoice as paid",
                icon: "error",
                confirmButtonColor: "#000000"
            });
        }
    };
    const handleEditSubmit = async ()=>{
        if (editItems.length === 0) {
            toast({
                title: "Error",
                description: "Add at least one item",
                variant: "destructive"
            });
            return;
        }
        if (!user || !editingInvoice) return;
        try {
            const customerId = editSelectedCustomerId === "walk-in" ? "" : editSelectedCustomerId;
            const selectedCustomer = customerId ? customers.find((c)=>c.id === customerId) : null;
            const updatedInvoiceData = {
                ...editingInvoice,
                items: editItems,
                totalAmount: editTotalAmount,
                discountPercent: editDiscountPercent,
                customerId: customerId || "",
                customerName: selectedCustomer?.name || "",
                remainingAmount: editTotalAmount - (editingInvoice.paidAmount || 0)
            };
            const cleanInvoiceData = Object.fromEntries(Object.entries(updatedInvoiceData).filter(([_, value])=>value !== undefined));
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["updateInvoice"])(user.uid, editingInvoice.id, cleanInvoiceData);
            const updatedInvoices = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getInvoices"])(user.uid);
            setInvoices(updatedInvoices);
            setEditOpen(false);
            setEditingInvoice(null);
            setEditItems([]);
            setEditDiscountPercent(0);
            setEditSelectedCustomerId("");
            setEditSelectedProductId("");
            setEditSelectedQuantity("");
            await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                title: "Success!",
                text: "Invoice updated successfully",
                icon: "success",
                confirmButtonColor: "#000000"
            });
        } catch (error) {
            console.error("[v0] Error updating invoice:", error);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                title: "Error!",
                text: "Failed to update invoice",
                icon: "error",
                confirmButtonColor: "#000000"
            });
        }
    };
    const handlePayment = async ()=>{
        if (!selectedInvoice || !paymentAmount || Number(paymentAmount) <= 0) {
            toast({
                title: "Error",
                description: "Please enter a valid payment amount",
                variant: "destructive"
            });
            return;
        }
        if (!user) return;
        const paymentValue = Number(paymentAmount);
        const currentPaid = selectedInvoice.paidAmount || 0;
        const remainingAmount = selectedInvoice.remainingAmount || selectedInvoice.totalAmount - currentPaid;
        if (paymentValue > remainingAmount) {
            toast({
                title: "Error",
                description: `Payment amount cannot exceed remaining amount. Remaining: PKR ${remainingAmount.toLocaleString()}`,
                variant: "destructive"
            });
            return;
        }
        try {
            const newPaidAmount = currentPaid + paymentValue;
            const newRemainingAmount = selectedInvoice.totalAmount - newPaidAmount;
            const newPayment = {
                amount: paymentValue,
                method: paymentMethod,
                date: new Date().toISOString(),
                note: `Payment via ${paymentMethod}`
            };
            const updatedPayments = [
                ...selectedInvoice.payments || [],
                newPayment
            ];
            let newStatus = selectedInvoice.status;
            if (newRemainingAmount <= 0) {
                newStatus = "paid";
            } else if (newPaidAmount > 0) {
                newStatus = "partial";
            }
            const updatedInvoiceData = {
                ...selectedInvoice,
                paidAmount: newPaidAmount,
                remainingAmount: newRemainingAmount,
                status: newStatus,
                payments: updatedPayments
            };
            const cleanInvoiceData = Object.fromEntries(Object.entries(updatedInvoiceData).filter(([_, value])=>value !== undefined));
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["updateInvoice"])(user.uid, selectedInvoice.id, cleanInvoiceData);
            const updatedInvoices = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getInvoices"])(user.uid);
            setInvoices(updatedInvoices);
            setPaymentOpen(false);
            setPaymentAmount("");
            setPaymentMethod("cash");
            await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                title: "Success!",
                text: `Payment of PKR ${paymentValue.toLocaleString()} recorded successfully`,
                icon: "success",
                confirmButtonColor: "#000000"
            });
        } catch (error) {
            console.error("[v0] Error recording payment:", error);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                title: "Error!",
                text: "Failed to record payment",
                icon: "error",
                confirmButtonColor: "#000000"
            });
        }
    };
    const handleEdit = (invoice)=>{
        setEditingInvoice(invoice);
        setEditItems([
            ...invoice.items
        ]);
        setEditDiscountPercent(invoice.discountPercent || 0);
        setEditSelectedCustomerId(invoice.customerId || "walk-in");
        setEditOpen(true);
    };
    // FIXED: Stock restoration on delete
    const handleDelete = async (invoiceId)=>{
        if (!user) return;
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
            title: "Are you sure?",
            text: "This will delete the invoice and restore product stock.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#000000",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        });
        if (!result.isConfirmed) return;
        try {
            const invoiceToDelete = invoices.find((inv)=>inv.id === invoiceId);
            if (invoiceToDelete) {
                // Restore product stock when invoice is deleted
                await restoreProductStock(invoiceToDelete.items);
            }
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deleteInvoice"])(user.uid, invoiceId);
            // Refresh data to get updated stock
            await fetchData();
            await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                title: "Deleted!",
                text: "Invoice has been deleted and stock restored.",
                icon: "success",
                confirmButtonColor: "#000000"
            });
        } catch (error) {
            console.error("[v0] Error deleting invoice:", error);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                title: "Error!",
                text: "Failed to delete invoice",
                icon: "error",
                confirmButtonColor: "#000000"
            });
        }
    };
    const openPaymentDialog = (invoice)=>{
        setSelectedInvoice(invoice);
        setPaymentAmount("");
        setPaymentMethod("cash");
        setPaymentOpen(true);
    };
    // Helper function to check insufficient stock
    const checkInsufficientStock = (productId, quantity)=>{
        const product = products.find((p)=>p.id === productId);
        if (!product) return true; // product not found
        return product.quantity < quantity;
    };
    // Component for showing insufficient stock error
    const InsufficientStockCheck = ({ productId, quantity, products })=>{
        const product = products.find((p)=>p.id === productId);
        if (!product) return null;
        if (product.quantity < quantity) {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-xs text-red-600 font-medium mt-1",
                children: [
                    "⚠️ Insufficient stock. Available: ",
                    product.quantity
                ]
            }, void 0, true, {
                fileName: "[project]/app/invoices/page.tsx",
                lineNumber: 5642,
                columnNumber: 7
            }, this);
        }
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-xs text-green-600 font-medium mt-1",
            children: [
                "✓ Stock available: ",
                product.quantity
            ]
        }, void 0, true, {
            fileName: "[project]/app/invoices/page.tsx",
            lineNumber: 5649,
            columnNumber: 5
        }, this);
    };
    // Custom class for mobile modal handling
    const getMobileModalClassRP = ()=>{
        return isMobile ? "fixed top-65 left-1/2 -translate-x-1/2 max-h-[80vh] overflow-y-scroll rounded-xl" : "";
    };
    const getMobileModalClassE = ()=>{
        return isMobile ? "fixed top-85 left-1/2 -translate-x-1/2 max-h-[80vh] overflow-y-scroll rounded-xl" : "";
    };
    const getMobileModalClass = ()=>{
        return isMobile ? "fixed top-80 left-1/2 -translate-x-1/2 max-h-[80vh] overflow-y-auto rounded-xl" : "";
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex min-h-screen bg-gray-50",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$sidebar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Sidebar"], {}, void 0, false, {
                fileName: "[project]/app/invoices/page.tsx",
                lineNumber: 5675,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "flex-1 lg:ml-64 md:ml-64 md:pt-0 overflow-auto pt-16 lg:pt-0",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-4 lg:p-6 max-w-7xl mx-auto w-full",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-full lg:w-auto",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            className: "text-2xl lg:text-3xl font-bold text-gray-900 mb-2",
                                            children: "Invoice Management"
                                        }, void 0, false, {
                                            fileName: "[project]/app/invoices/page.tsx",
                                            lineNumber: 5681,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-gray-600 text-sm lg:text-base",
                                            children: "Create and manage customer invoices"
                                        }, void 0, false, {
                                            fileName: "[project]/app/invoices/page.tsx",
                                            lineNumber: 5684,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/invoices/page.tsx",
                                    lineNumber: 5680,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col sm:flex-row gap-3 w-full lg:w-auto",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            onClick: exportDetailedExcel,
                                            variant: "outline",
                                            className: "bg-white hover:bg-gray-50 text-gray-700 border-gray-300 w-full sm:w-auto justify-center",
                                            size: "sm",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"], {
                                                    className: "w-4 h-4 mr-2"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/invoices/page.tsx",
                                                    lineNumber: 5695,
                                                    columnNumber: 17
                                                }, this),
                                                "Export Excel"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/invoices/page.tsx",
                                            lineNumber: 5689,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Dialog"], {
                                            open: open,
                                            onOpenChange: setOpen,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogTrigger"], {
                                                    asChild: true,
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                        className: "bg-gray-900 hover:bg-gray-800 text-white w-full sm:w-auto justify-center",
                                                        size: "sm",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                className: "w-4 h-4 mr-2"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 5704,
                                                                columnNumber: 21
                                                            }, this),
                                                            "New Invoice"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 5700,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/invoices/page.tsx",
                                                    lineNumber: 5699,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogContent"], {
                                                    className: `bg-white border-gray-300 text-black w-full md:max-w-2xl max-h-[90vh] overflow-y-auto ${getMobileModalClass()}`,
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogHeader"], {
                                                            className: "border-b border-gray-200 pb-4",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogTitle"], {
                                                                className: "text-xl text-black",
                                                                children: "Create New Invoice"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 5920,
                                                                columnNumber: 5
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/invoices/page.tsx",
                                                            lineNumber: 5919,
                                                            columnNumber: 3
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "space-y-4 mt-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "space-y-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "text-sm text-gray-700 mb-2 block",
                                                                            children: "Select Customer (Optional)"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                            lineNumber: 5926,
                                                                            columnNumber: 7
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Select"], {
                                                                            value: selectedCustomerId,
                                                                            onValueChange: setSelectedCustomerId,
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                                                                    className: "bg-white border-gray-300 text-black",
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectValue"], {
                                                                                        placeholder: "Choose a customer"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                                        lineNumber: 5934,
                                                                                        columnNumber: 11
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                                    lineNumber: 5933,
                                                                                    columnNumber: 9
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectContent"], {
                                                                                    className: "bg-white border-gray-300",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                                            value: "walk-in",
                                                                                            className: "text-black",
                                                                                            children: "Walk-in Customer"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                                            lineNumber: 5937,
                                                                                            columnNumber: 11
                                                                                        }, this),
                                                                                        customers.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                                            value: "no-customers",
                                                                                            disabled: true,
                                                                                            children: "No customers available"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                                            lineNumber: 5941,
                                                                                            columnNumber: 13
                                                                                        }, this) : customers.map((customer)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                                                value: customer.id,
                                                                                                className: "text-black",
                                                                                                children: [
                                                                                                    customer.name,
                                                                                                    " ",
                                                                                                    customer.phone ? `(${customer.phone})` : ""
                                                                                                ]
                                                                                            }, customer.id, true, {
                                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                                lineNumber: 5946,
                                                                                                columnNumber: 15
                                                                                            }, this))
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                                    lineNumber: 5936,
                                                                                    columnNumber: 9
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                            lineNumber: 5929,
                                                                            columnNumber: 7
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                    lineNumber: 5925,
                                                                    columnNumber: 5
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "space-y-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "text-sm text-gray-700 mb-2 block",
                                                                            children: "Select Product"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                            lineNumber: 5961,
                                                                            columnNumber: 7
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Select"], {
                                                                            value: selectedProductId,
                                                                            onValueChange: setSelectedProductId,
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                                                                    className: "bg-white border-gray-300 text-black",
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectValue"], {
                                                                                        placeholder: "Choose a product"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                                        lineNumber: 5969,
                                                                                        columnNumber: 11
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                                    lineNumber: 5968,
                                                                                    columnNumber: 9
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectContent"], {
                                                                                    className: "bg-white border-gray-300",
                                                                                    children: products.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                                        value: "no-products",
                                                                                        disabled: true,
                                                                                        children: "No products available"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                                        lineNumber: 5973,
                                                                                        columnNumber: 13
                                                                                    }, this) : products.map((product)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                                            value: product.id,
                                                                                            className: `text-black ${product.quantity === 0 ? "opacity-50 cursor-not-allowed" : ""}`,
                                                                                            disabled: product.quantity === 0,
                                                                                            children: [
                                                                                                product.name,
                                                                                                " (",
                                                                                                product.quantity,
                                                                                                " in stock)"
                                                                                            ]
                                                                                        }, product.id, true, {
                                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                                            lineNumber: 5978,
                                                                                            columnNumber: 15
                                                                                        }, this))
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                                    lineNumber: 5971,
                                                                                    columnNumber: 9
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                            lineNumber: 5964,
                                                                            columnNumber: 7
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                    lineNumber: 5960,
                                                                    columnNumber: 5
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "grid grid-cols-2 gap-3",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "space-y-2",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                                    className: "text-sm text-gray-700 mb-2 block",
                                                                                    children: "Quantity"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                                    lineNumber: 5998,
                                                                                    columnNumber: 9
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                                                                    type: "number",
                                                                                    placeholder: "0",
                                                                                    value: selectedQuantity,
                                                                                    onChange: (e)=>setSelectedQuantity(e.target.value),
                                                                                    className: "bg-white border-gray-300 text-black",
                                                                                    min: "1",
                                                                                    onKeyDown: (e)=>{
                                                                                        if (e.key === "Enter") {
                                                                                            handleAddItem();
                                                                                        }
                                                                                    }
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                                    lineNumber: 6001,
                                                                                    columnNumber: 9
                                                                                }, this),
                                                                                selectedProductId && selectedQuantity && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InsufficientStockCheck, {
                                                                                    productId: selectedProductId,
                                                                                    quantity: Number(selectedQuantity),
                                                                                    products: products
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                                    lineNumber: 6016,
                                                                                    columnNumber: 11
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                            lineNumber: 5997,
                                                                            columnNumber: 7
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex items-end",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                                onClick: handleAddItem,
                                                                                className: "w-full bg-gray-900 hover:bg-gray-800 text-white",
                                                                                disabled: selectedProductId && selectedQuantity ? checkInsufficientStock(selectedProductId, Number(selectedQuantity)) : false,
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                                        className: "w-4 h-4 mr-2"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                                        lineNumber: 6031,
                                                                                        columnNumber: 11
                                                                                    }, this),
                                                                                    " Add Item"
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 6024,
                                                                                columnNumber: 9
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                            lineNumber: 6023,
                                                                            columnNumber: 7
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                    lineNumber: 5996,
                                                                    columnNumber: 5
                                                                }, this),
                                                                items.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "mt-4",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                                    className: "text-lg font-semibold text-black mb-2",
                                                                                    children: [
                                                                                        "Invoice Items (",
                                                                                        items.length,
                                                                                        ")"
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                                    lineNumber: 6039,
                                                                                    columnNumber: 11
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                    className: "overflow-x-auto border rounded-lg",
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Table"], {
                                                                                        children: [
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHeader"], {
                                                                                                className: "bg-gray-50",
                                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableRow"], {
                                                                                                    children: [
                                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                                                                            className: "text-black text-sm",
                                                                                                            children: "Product"
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                                                            lineNumber: 6046,
                                                                                                            columnNumber: 19
                                                                                                        }, this),
                                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                                                                            className: "text-center text-black text-sm w-[80px]",
                                                                                                            children: "Qty"
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                                                            lineNumber: 6049,
                                                                                                            columnNumber: 19
                                                                                                        }, this),
                                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                                                                            className: "text-right text-black text-sm",
                                                                                                            children: "Price"
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                                                            lineNumber: 6052,
                                                                                                            columnNumber: 19
                                                                                                        }, this),
                                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                                                                            className: "text-right text-black text-sm w-[40px]"
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                                                            lineNumber: 6055,
                                                                                                            columnNumber: 19
                                                                                                        }, this)
                                                                                                    ]
                                                                                                }, void 0, true, {
                                                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                                                    lineNumber: 6045,
                                                                                                    columnNumber: 17
                                                                                                }, this)
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                                lineNumber: 6044,
                                                                                                columnNumber: 15
                                                                                            }, this),
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableBody"], {
                                                                                                children: items.map((item, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableRow"], {
                                                                                                        children: [
                                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                                                                                className: "font-medium text-sm text-black",
                                                                                                                children: item.productName
                                                                                                            }, void 0, false, {
                                                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                                                lineNumber: 6061,
                                                                                                                columnNumber: 21
                                                                                                            }, this),
                                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                                                                                className: "text-center text-sm text-gray-700",
                                                                                                                children: item.quantity
                                                                                                            }, void 0, false, {
                                                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                                                lineNumber: 6064,
                                                                                                                columnNumber: 21
                                                                                                            }, this),
                                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                                                                                className: "text-right text-sm text-black font-semibold",
                                                                                                                children: [
                                                                                                                    "PKR ",
                                                                                                                    item.total.toLocaleString()
                                                                                                                ]
                                                                                                            }, void 0, true, {
                                                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                                                lineNumber: 6067,
                                                                                                                columnNumber: 21
                                                                                                            }, this),
                                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                                                                                className: "text-right",
                                                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                                                                    size: "sm",
                                                                                                                    variant: "ghost",
                                                                                                                    onClick: ()=>handleRemoveItem(index),
                                                                                                                    className: "h-8 w-8 p-0 text-red-600 hover:bg-red-50",
                                                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                                                                                        className: "w-4 h-4"
                                                                                                                    }, void 0, false, {
                                                                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                                                                        lineNumber: 6077,
                                                                                                                        columnNumber: 25
                                                                                                                    }, this)
                                                                                                                }, void 0, false, {
                                                                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                                                                    lineNumber: 6071,
                                                                                                                    columnNumber: 23
                                                                                                                }, this)
                                                                                                            }, void 0, false, {
                                                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                                                lineNumber: 6070,
                                                                                                                columnNumber: 21
                                                                                                            }, this)
                                                                                                        ]
                                                                                                    }, index, true, {
                                                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                                                        lineNumber: 6060,
                                                                                                        columnNumber: 19
                                                                                                    }, this))
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                                lineNumber: 6058,
                                                                                                columnNumber: 15
                                                                                            }, this)
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                                        lineNumber: 6043,
                                                                                        columnNumber: 13
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                                    lineNumber: 6042,
                                                                                    columnNumber: 11
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                            lineNumber: 6038,
                                                                            columnNumber: 9
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "space-y-2 mt-4",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                                    className: "text-sm text-gray-700 mb-2 block",
                                                                                    children: "Discount (%)"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                                    lineNumber: 6088,
                                                                                    columnNumber: 11
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                                                                    type: "number",
                                                                                    placeholder: "0",
                                                                                    value: discountPercent,
                                                                                    onChange: (e)=>setDiscountPercent(Math.max(0, Number(e.target.value))),
                                                                                    className: "bg-white border-gray-300 text-black placeholder-gray-400",
                                                                                    min: "0",
                                                                                    max: "100"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                                    lineNumber: 6091,
                                                                                    columnNumber: 11
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                    className: "text-xs text-gray-600 mt-1",
                                                                                    children: [
                                                                                        "Discount: - PKR ",
                                                                                        discountAmount.toLocaleString()
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                                    lineNumber: 6104,
                                                                                    columnNumber: 11
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                            lineNumber: 6087,
                                                                            columnNumber: 9
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex justify-between text-base md:text-lg font-bold text-black pt-2 border-t border-gray-300",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    children: "Total:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                                    lineNumber: 6109,
                                                                                    columnNumber: 11
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    children: [
                                                                                        "PKR ",
                                                                                        totalAmount.toLocaleString()
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                                    lineNumber: 6110,
                                                                                    columnNumber: 11
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                            lineNumber: 6108,
                                                                            columnNumber: 9
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex gap-3 pt-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                            onClick: handleSaveDraft,
                                                                            className: "w-full bg-gray-500 hover:bg-gray-600 text-white border-0 flex-1",
                                                                            disabled: items.length === 0,
                                                                            children: "Save as Draft"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                            lineNumber: 6115,
                                                                            columnNumber: 7
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                            onClick: handleCreateInvoice,
                                                                            className: "w-full bg-black hover:bg-gray-900 text-white border-0 flex-1",
                                                                            disabled: items.length === 0,
                                                                            children: "Create Invoice (Paid)"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                            lineNumber: 6122,
                                                                            columnNumber: 7
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                    lineNumber: 6114,
                                                                    columnNumber: 5
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/invoices/page.tsx",
                                                            lineNumber: 5924,
                                                            columnNumber: 3
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/invoices/page.tsx",
                                                    lineNumber: 5916,
                                                    columnNumber: 1
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/invoices/page.tsx",
                                            lineNumber: 5698,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Dialog"], {
                                            open: editOpen,
                                            onOpenChange: setEditOpen,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogContent"], {
                                                className: `bg-white border-gray-300 text-black w-full md:max-w-2xl max-h-[90vh] overflow-y-auto ${getMobileModalClassE()}`,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogHeader"], {
                                                        className: "border-b border-gray-200 pb-4",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogTitle"], {
                                                            className: "text-xl text-black",
                                                            children: [
                                                                "Edit Invoice: ",
                                                                editingInvoice?.invoiceNumber
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/invoices/page.tsx",
                                                            lineNumber: 6142,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6141,
                                                        columnNumber: 19
                                                    }, this),
                                                    editingInvoice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "space-y-4 mt-4",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "space-y-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                        className: "text-sm text-gray-700 mb-2 block",
                                                                        children: "Select Customer (Optional)"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6149,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Select"], {
                                                                        value: editSelectedCustomerId,
                                                                        onValueChange: setEditSelectedCustomerId,
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                                                                className: "bg-white border-gray-300 text-black",
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectValue"], {
                                                                                    placeholder: "Choose a customer"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                                    lineNumber: 6157,
                                                                                    columnNumber: 29
                                                                                }, this)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 6156,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectContent"], {
                                                                                className: "bg-white border-gray-300",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                                        value: "walk-in",
                                                                                        className: "text-black",
                                                                                        children: "Walk-in Customer"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                                        lineNumber: 6160,
                                                                                        columnNumber: 29
                                                                                    }, this),
                                                                                    customers.map((customer)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                                            value: customer.id,
                                                                                            className: "text-black",
                                                                                            children: [
                                                                                                customer.name,
                                                                                                " ",
                                                                                                customer.phone ? `(${customer.phone})` : ""
                                                                                            ]
                                                                                        }, customer.id, true, {
                                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                                            lineNumber: 6164,
                                                                                            columnNumber: 31
                                                                                        }, this))
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 6159,
                                                                                columnNumber: 27
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6152,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6148,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "space-y-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                        className: "text-sm text-gray-700 mb-2 block",
                                                                        children: "Add Product"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6178,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Select"], {
                                                                        value: editSelectedProductId,
                                                                        onValueChange: setEditSelectedProductId,
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                                                                className: "bg-white border-gray-300 text-black",
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectValue"], {
                                                                                    placeholder: "Choose a product to add"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                                    lineNumber: 6186,
                                                                                    columnNumber: 29
                                                                                }, this)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 6185,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectContent"], {
                                                                                className: "bg-white border-gray-300",
                                                                                children: products.map((product)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                                        value: product.id,
                                                                                        className: "text-black",
                                                                                        children: [
                                                                                            product.name,
                                                                                            " (",
                                                                                            product.quantity,
                                                                                            " in stock)"
                                                                                        ]
                                                                                    }, product.id, true, {
                                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                                        lineNumber: 6190,
                                                                                        columnNumber: 31
                                                                                    }, this))
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 6188,
                                                                                columnNumber: 27
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6181,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6177,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "grid grid-cols-2 gap-3",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "space-y-2",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                                className: "text-sm text-gray-700 mb-2 block",
                                                                                children: "Quantity to Add"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 6204,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                                                                type: "number",
                                                                                placeholder: "0",
                                                                                value: editSelectedQuantity,
                                                                                onChange: (e)=>setEditSelectedQuantity(e.target.value),
                                                                                className: "bg-white border-gray-300 text-black",
                                                                                min: "1",
                                                                                onKeyDown: (e)=>{
                                                                                    if (e.key === "Enter") {
                                                                                        handleEditAddItem();
                                                                                    }
                                                                                }
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 6207,
                                                                                columnNumber: 27
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6203,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex items-end",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                            onClick: handleEditAddItem,
                                                                            className: "w-full bg-gray-900 hover:bg-gray-800 text-white",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                                    className: "w-4 h-4 mr-2"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                                    lineNumber: 6228,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                " Add Item"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                            lineNumber: 6224,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6223,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6202,
                                                                columnNumber: 23
                                                            }, this),
                                                            editItems.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "mt-4",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                                className: "text-lg font-semibold text-black mb-2",
                                                                                children: [
                                                                                    "Items on Invoice (",
                                                                                    editItems.length,
                                                                                    ")"
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 6236,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "overflow-x-auto border rounded-lg",
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Table"], {
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHeader"], {
                                                                                            className: "bg-gray-50",
                                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableRow"], {
                                                                                                children: [
                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                                                                        className: "text-black text-sm",
                                                                                                        children: "Product"
                                                                                                    }, void 0, false, {
                                                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                                                        lineNumber: 6243,
                                                                                                        columnNumber: 37
                                                                                                    }, this),
                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                                                                        className: "text-center text-black text-sm w-[80px]",
                                                                                                        children: "Qty"
                                                                                                    }, void 0, false, {
                                                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                                                        lineNumber: 6246,
                                                                                                        columnNumber: 37
                                                                                                    }, this),
                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                                                                        className: "text-right text-black text-sm",
                                                                                                        children: "Price"
                                                                                                    }, void 0, false, {
                                                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                                                        lineNumber: 6249,
                                                                                                        columnNumber: 37
                                                                                                    }, this),
                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                                                                        className: "text-right text-black text-sm w-[40px]"
                                                                                                    }, void 0, false, {
                                                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                                                        lineNumber: 6252,
                                                                                                        columnNumber: 37
                                                                                                    }, this)
                                                                                                ]
                                                                                            }, void 0, true, {
                                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                                lineNumber: 6242,
                                                                                                columnNumber: 35
                                                                                            }, this)
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                                            lineNumber: 6241,
                                                                                            columnNumber: 33
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableBody"], {
                                                                                            children: editItems.map((item, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableRow"], {
                                                                                                    children: [
                                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                                                                            className: "font-medium text-sm text-black",
                                                                                                            children: item.productName
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                                                            lineNumber: 6258,
                                                                                                            columnNumber: 39
                                                                                                        }, this),
                                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                                                                            className: "text-center text-sm text-gray-700",
                                                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                                                                                                type: "number",
                                                                                                                value: item.quantity,
                                                                                                                onChange: (e)=>handleEditItemQuantity(index, Number(e.target.value)),
                                                                                                                min: "1",
                                                                                                                className: "w-full h-8 p-1 text-center bg-white border-gray-300 text-black"
                                                                                                            }, void 0, false, {
                                                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                                                lineNumber: 6262,
                                                                                                                columnNumber: 41
                                                                                                            }, this)
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                                                            lineNumber: 6261,
                                                                                                            columnNumber: 39
                                                                                                        }, this),
                                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                                                                            className: "text-right text-sm text-black font-semibold",
                                                                                                            children: [
                                                                                                                "PKR ",
                                                                                                                item.total.toLocaleString()
                                                                                                            ]
                                                                                                        }, void 0, true, {
                                                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                                                            lineNumber: 6275,
                                                                                                            columnNumber: 39
                                                                                                        }, this),
                                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                                                                            className: "text-right",
                                                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                                                                size: "sm",
                                                                                                                variant: "ghost",
                                                                                                                onClick: ()=>handleEditRemoveItem(index),
                                                                                                                className: "h-8 w-8 p-0 text-red-600 hover:bg-red-50",
                                                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                                                                                    className: "w-4 h-4"
                                                                                                                }, void 0, false, {
                                                                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                                                                    lineNumber: 6287,
                                                                                                                    columnNumber: 43
                                                                                                                }, this)
                                                                                                            }, void 0, false, {
                                                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                                                lineNumber: 6279,
                                                                                                                columnNumber: 41
                                                                                                            }, this)
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                                                            lineNumber: 6278,
                                                                                                            columnNumber: 39
                                                                                                        }, this)
                                                                                                    ]
                                                                                                }, index, true, {
                                                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                                                    lineNumber: 6257,
                                                                                                    columnNumber: 37
                                                                                                }, this))
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                                            lineNumber: 6255,
                                                                                            columnNumber: 33
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                                    lineNumber: 6240,
                                                                                    columnNumber: 31
                                                                                }, this)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 6239,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6235,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "space-y-2 mt-4",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                                className: "text-sm text-gray-700 mb-2 block",
                                                                                children: "Discount (%)"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 6298,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                                                                type: "number",
                                                                                placeholder: "0",
                                                                                value: editDiscountPercent,
                                                                                onChange: (e)=>setEditDiscountPercent(Math.max(0, Number(e.target.value))),
                                                                                className: "bg-white border-gray-300 text-black placeholder-gray-400",
                                                                                min: "0",
                                                                                max: "100"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 6301,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "text-xs text-gray-600 mt-1",
                                                                                children: [
                                                                                    "Discount: - PKR",
                                                                                    " ",
                                                                                    editDiscountAmount.toLocaleString()
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 6314,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6297,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex justify-between text-base md:text-lg font-bold text-black pt-2 border-t border-gray-300",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                children: "Total:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 6320,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                children: [
                                                                                    "PKR ",
                                                                                    editTotalAmount.toLocaleString()
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 6321,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6319,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                onClick: handleEditSubmit,
                                                                className: "w-full bg-black hover:bg-gray-900 text-white border-0",
                                                                disabled: editItems.length === 0,
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$save$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Save$3e$__["Save"], {
                                                                        className: "w-4 h-4 mr-2"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6330,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    " Save Changes"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6325,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6147,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/invoices/page.tsx",
                                                lineNumber: 6138,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/invoices/page.tsx",
                                            lineNumber: 6137,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/invoices/page.tsx",
                                    lineNumber: 5688,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/invoices/page.tsx",
                            lineNumber: 5679,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col sm:flex-row gap-3 mb-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative flex-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                            className: "absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400"
                                        }, void 0, false, {
                                            fileName: "[project]/app/invoices/page.tsx",
                                            lineNumber: 6342,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                            type: "text",
                                            placeholder: "Search by invoice # or customer name",
                                            value: searchTerm,
                                            onChange: (e)=>setSearchTerm(e.target.value),
                                            className: "pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full bg-white text-black"
                                        }, void 0, false, {
                                            fileName: "[project]/app/invoices/page.tsx",
                                            lineNumber: 6343,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/invoices/page.tsx",
                                    lineNumber: 6341,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Select"], {
                                    value: sortField,
                                    onValueChange: (value)=>handleSort(value),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                            className: "bg-white border-gray-300 text-black w-full sm:w-auto",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectValue"], {
                                                placeholder: "Sort By"
                                            }, void 0, false, {
                                                fileName: "[project]/app/invoices/page.tsx",
                                                lineNumber: 6358,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/invoices/page.tsx",
                                            lineNumber: 6357,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectContent"], {
                                            className: "bg-white border-gray-300",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                    value: "date",
                                                    className: "text-black",
                                                    children: "Date"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/invoices/page.tsx",
                                                    lineNumber: 6361,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                    value: "total",
                                                    className: "text-black",
                                                    children: "Total Amount"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/invoices/page.tsx",
                                                    lineNumber: 6364,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                    value: "status",
                                                    className: "text-black",
                                                    children: "Status"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/invoices/page.tsx",
                                                    lineNumber: 6367,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/invoices/page.tsx",
                                            lineNumber: 6360,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/invoices/page.tsx",
                                    lineNumber: 6351,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: ()=>setSortDirection(sortDirection === "asc" ? "desc" : "asc"),
                                    variant: "outline",
                                    className: "bg-white hover:bg-gray-50 text-gray-700 border-gray-300 w-full sm:w-auto",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpDown$3e$__["ArrowUpDown"], {
                                            className: "w-4 h-4"
                                        }, void 0, false, {
                                            fileName: "[project]/app/invoices/page.tsx",
                                            lineNumber: 6379,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "ml-2 hidden sm:inline",
                                            children: sortDirection === "asc" ? "Asc" : "Desc"
                                        }, void 0, false, {
                                            fileName: "[project]/app/invoices/page.tsx",
                                            lineNumber: 6380,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/invoices/page.tsx",
                                    lineNumber: 6372,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/invoices/page.tsx",
                            lineNumber: 6340,
                            columnNumber: 11
                        }, this),
                        loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex justify-center items-center h-64",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-gray-600",
                                children: "Loading invoices..."
                            }, void 0, false, {
                                fileName: "[project]/app/invoices/page.tsx",
                                lineNumber: 6389,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/invoices/page.tsx",
                            lineNumber: 6388,
                            columnNumber: 13
                        }, this) : invoices.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                            className: "bg-gray-50 border-gray-200",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                                className: "pt-12 text-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-gray-600",
                                    children: "No invoices yet. Create your first invoice to get started."
                                }, void 0, false, {
                                    fileName: "[project]/app/invoices/page.tsx",
                                    lineNumber: 6394,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/invoices/page.tsx",
                                lineNumber: 6393,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/invoices/page.tsx",
                            lineNumber: 6392,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "hidden md:block overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Table"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHeader"], {
                                        className: "bg-gray-100 border-b border-gray-200",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableRow"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                    className: "text-black font-semibold text-sm",
                                                    children: "Invoice #"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/invoices/page.tsx",
                                                    lineNumber: 6404,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                    className: "text-black font-semibold text-sm hidden sm:table-cell",
                                                    children: "Customer"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/invoices/page.tsx",
                                                    lineNumber: 6407,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                    className: "text-black font-semibold text-sm hidden xs:table-cell",
                                                    children: "Items"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/invoices/page.tsx",
                                                    lineNumber: 6410,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                    className: "text-black font-semibold text-sm",
                                                    children: "Total"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/invoices/page.tsx",
                                                    lineNumber: 6413,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                    className: "text-black font-semibold text-sm hidden md:table-cell",
                                                    children: "Paid"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/invoices/page.tsx",
                                                    lineNumber: 6416,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                    className: "text-black font-semibold text-sm hidden lg:table-cell",
                                                    children: "Remaining"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/invoices/page.tsx",
                                                    lineNumber: 6419,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                    className: "text-black font-semibold text-sm hidden xl:table-cell",
                                                    children: "Status"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/invoices/page.tsx",
                                                    lineNumber: 6422,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                    className: "text-black font-semibold text-sm hidden xl:table-cell",
                                                    children: "Date"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/invoices/page.tsx",
                                                    lineNumber: 6425,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                                    className: "text-black font-semibold text-sm text-right w-[150px]",
                                                    children: "Actions"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/invoices/page.tsx",
                                                    lineNumber: 6428,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/invoices/page.tsx",
                                            lineNumber: 6403,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/invoices/page.tsx",
                                        lineNumber: 6402,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableBody"], {
                                        children: filteredInvoices.map((invoice)=>{
                                            const subtotal = invoice.items.reduce((sum, item)=>sum + item.total, 0);
                                            const paidAmount = invoice.paidAmount || 0;
                                            const remainingAmount = invoice.remainingAmount || invoice.totalAmount - paidAmount;
                                            const isFullyPaid = remainingAmount <= 0;
                                            const getStatusClasses = (status)=>{
                                                switch(status){
                                                    case "paid":
                                                        return "bg-green-100 text-green-800";
                                                    case "partial":
                                                        return "bg-blue-100 text-blue-800";
                                                    case "draft":
                                                        return "bg-gray-100 text-gray-800";
                                                    default:
                                                        return "bg-red-100 text-red-800";
                                                }
                                            };
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableRow"], {
                                                className: "border-b border-gray-100 hover:bg-gray-50",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                        className: "py-3",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-gray-900 font-medium text-sm",
                                                            children: invoice.invoiceNumber
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/invoices/page.tsx",
                                                            lineNumber: 6464,
                                                            columnNumber: 27
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6463,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                        className: "py-3 hidden sm:table-cell",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-gray-700 text-sm max-w-[120px] truncate",
                                                            title: invoice.customerName || "Walk-in",
                                                            children: invoice.customerName || "Walk-in"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/invoices/page.tsx",
                                                            lineNumber: 6469,
                                                            columnNumber: 27
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6468,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                        className: "py-3 hidden xs:table-cell",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-gray-700 text-sm bg-gray-100 px-2 py-1 rounded-full",
                                                            children: invoice.items.length
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/invoices/page.tsx",
                                                            lineNumber: 6477,
                                                            columnNumber: 27
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6476,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                        className: "py-3",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-gray-900 font-semibold text-sm",
                                                            children: [
                                                                "PKR ",
                                                                invoice.totalAmount.toLocaleString()
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/invoices/page.tsx",
                                                            lineNumber: 6482,
                                                            columnNumber: 27
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6481,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                        className: "py-3 hidden md:table-cell",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-gray-700 text-sm",
                                                            children: [
                                                                "PKR ",
                                                                paidAmount.toLocaleString()
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/invoices/page.tsx",
                                                            lineNumber: 6487,
                                                            columnNumber: 27
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6486,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                        className: "py-3 hidden lg:table-cell",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: `text-sm font-medium ${isFullyPaid ? "text-green-600" : "text-red-600"}`,
                                                            children: [
                                                                "PKR ",
                                                                remainingAmount.toLocaleString()
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/invoices/page.tsx",
                                                            lineNumber: 6492,
                                                            columnNumber: 27
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6491,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                        className: "py-3 hidden xl:table-cell",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: `px-2 py-1 text-xs font-semibold rounded-full uppercase ${getStatusClasses(invoice.status)}`,
                                                            children: invoice.status
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/invoices/page.tsx",
                                                            lineNumber: 6501,
                                                            columnNumber: 27
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6500,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                        className: "py-3 hidden xl:table-cell",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-gray-600 text-xs",
                                                            children: invoice.createdAt ? new Date(invoice.createdAt).toLocaleDateString() : "N/A"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/invoices/page.tsx",
                                                            lineNumber: 6510,
                                                            columnNumber: 27
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6509,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                        className: "py-3 text-right",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center justify-end gap-1",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                    size: "sm",
                                                                    variant: "ghost",
                                                                    onClick: ()=>handleEdit(invoice),
                                                                    className: "h-8 w-8 p-0 text-gray-600 hover:text-gray-900 hover:bg-gray-100",
                                                                    title: "Edit",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$pen$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Edit$3e$__["Edit"], {
                                                                        className: "w-4 h-4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6525,
                                                                        columnNumber: 31
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                    lineNumber: 6518,
                                                                    columnNumber: 29
                                                                }, this),
                                                                !isFullyPaid && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                    children: [
                                                                        remainingAmount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                            size: "sm",
                                                                            variant: "ghost",
                                                                            onClick: ()=>openPaymentDialog(invoice),
                                                                            className: "h-8 w-8 p-0 text-gray-600 hover:text-blue-600 hover:bg-blue-50",
                                                                            title: "Record Payment",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dollar$2d$sign$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__DollarSign$3e$__["DollarSign"], {
                                                                                className: "w-4 h-4"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 6537,
                                                                                columnNumber: 37
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                            lineNumber: 6530,
                                                                            columnNumber: 35
                                                                        }, this),
                                                                        remainingAmount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                            size: "sm",
                                                                            variant: "ghost",
                                                                            onClick: ()=>handleMarkAsPaid(invoice),
                                                                            className: "h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50",
                                                                            title: "Mark as Paid",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                                                className: "w-4 h-4"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 6548,
                                                                                columnNumber: 37
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                            lineNumber: 6541,
                                                                            columnNumber: 35
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                    size: "sm",
                                                                    variant: "ghost",
                                                                    onClick: ()=>{
                                                                        setSelectedInvoice(invoice);
                                                                        setPrintOpen(true);
                                                                    },
                                                                    className: "h-8 w-8 p-0 text-gray-600 hover:text-blue-600 hover:bg-blue-50",
                                                                    title: "Print",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$printer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Printer$3e$__["Printer"], {
                                                                        className: "w-4 h-4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6563,
                                                                        columnNumber: 31
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                    lineNumber: 6553,
                                                                    columnNumber: 29
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                    size: "sm",
                                                                    variant: "ghost",
                                                                    onClick: ()=>handleDelete(invoice.id),
                                                                    className: "h-8 w-8 p-0 text-gray-600 hover:text-red-600 hover:bg-red-50",
                                                                    title: "Delete",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                                                        className: "w-4 h-4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6572,
                                                                        columnNumber: 31
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                    lineNumber: 6565,
                                                                    columnNumber: 29
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/invoices/page.tsx",
                                                            lineNumber: 6517,
                                                            columnNumber: 27
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6516,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, invoice.id, true, {
                                                fileName: "[project]/app/invoices/page.tsx",
                                                lineNumber: 6459,
                                                columnNumber: 23
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/app/invoices/page.tsx",
                                        lineNumber: 6433,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/invoices/page.tsx",
                                lineNumber: 6401,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/invoices/page.tsx",
                            lineNumber: 6400,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "md:hidden space-y-3",
                            children: filteredInvoices.map((invoice)=>{
                                const paidAmount = invoice.paidAmount || 0;
                                const remainingAmount = invoice.remainingAmount || invoice.totalAmount - paidAmount;
                                const isFullyPaid = remainingAmount <= 0;
                                const getStatusClasses = (status)=>{
                                    switch(status){
                                        case "paid":
                                            return "bg-green-100 text-green-800";
                                        case "partial":
                                            return "bg-blue-100 text-blue-800";
                                        case "draft":
                                            return "bg-gray-100 text-gray-800";
                                        default:
                                            return "bg-red-100 text-red-800";
                                    }
                                };
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                                    className: "shadow-sm border-gray-200",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                                        className: "p-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-between items-start mb-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm font-medium text-gray-900",
                                                                children: [
                                                                    "Invoice # ",
                                                                    invoice.invoiceNumber
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6610,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs text-gray-500 mt-1",
                                                                children: invoice.customerName || "Walk-in Customer"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6613,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6609,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: `px-2 py-0.5 text-xs font-semibold rounded-full uppercase ${getStatusClasses(invoice.status)}`,
                                                        children: invoice.status
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6617,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/invoices/page.tsx",
                                                lineNumber: 6608,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-1 text-sm",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex justify-between",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-gray-600",
                                                                children: "Total:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6627,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-semibold text-black",
                                                                children: [
                                                                    "PKR ",
                                                                    invoice.totalAmount.toLocaleString()
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6628,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6626,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex justify-between",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-gray-600",
                                                                children: "Remaining:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6633,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: `font-semibold ${isFullyPaid ? "text-green-600" : "text-red-600"}`,
                                                                children: [
                                                                    "PKR ",
                                                                    remainingAmount.toLocaleString()
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6634,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6632,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex justify-between text-xs pt-1 border-t border-gray-100",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-gray-500",
                                                                children: [
                                                                    invoice.items.length,
                                                                    " items"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6643,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-gray-500",
                                                                children: invoice.createdAt ? new Date(invoice.createdAt).toLocaleDateString() : "N/A"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6646,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6642,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/invoices/page.tsx",
                                                lineNumber: 6625,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-end gap-2 mt-3 border-t border-gray-100 pt-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                        size: "sm",
                                                        variant: "ghost",
                                                        onClick: ()=>handleEdit(invoice),
                                                        className: "h-8 w-8 p-0 text-gray-600 hover:text-gray-900 hover:bg-gray-100",
                                                        title: "Edit",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$pen$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Edit$3e$__["Edit"], {
                                                            className: "w-4 h-4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/invoices/page.tsx",
                                                            lineNumber: 6661,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6654,
                                                        columnNumber: 23
                                                    }, this),
                                                    !isFullyPaid && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                        children: [
                                                            remainingAmount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                size: "sm",
                                                                variant: "ghost",
                                                                onClick: ()=>openPaymentDialog(invoice),
                                                                className: "h-8 w-8 p-0 text-gray-600 hover:text-blue-600 hover:bg-blue-50",
                                                                title: "Record Payment",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dollar$2d$sign$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__DollarSign$3e$__["DollarSign"], {
                                                                    className: "w-4 h-4"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                    lineNumber: 6673,
                                                                    columnNumber: 31
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6666,
                                                                columnNumber: 29
                                                            }, this),
                                                            remainingAmount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                size: "sm",
                                                                variant: "ghost",
                                                                onClick: ()=>handleMarkAsPaid(invoice),
                                                                className: "h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50",
                                                                title: "Mark as Paid",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                                    className: "w-4 h-4"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                    lineNumber: 6684,
                                                                    columnNumber: 31
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6677,
                                                                columnNumber: 29
                                                            }, this)
                                                        ]
                                                    }, void 0, true),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                        size: "sm",
                                                        variant: "ghost",
                                                        onClick: ()=>{
                                                            setSelectedInvoice(invoice);
                                                            setPrintOpen(true);
                                                        },
                                                        className: "h-8 w-8 p-0 text-gray-600 hover:text-blue-600 hover:bg-blue-50",
                                                        title: "Print",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$printer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Printer$3e$__["Printer"], {
                                                            className: "w-4 h-4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/invoices/page.tsx",
                                                            lineNumber: 6699,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6689,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                        size: "sm",
                                                        variant: "ghost",
                                                        onClick: ()=>handleDelete(invoice.id),
                                                        className: "h-8 w-8 p-0 text-gray-600 hover:text-red-600 hover:bg-red-50",
                                                        title: "Delete",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                                            className: "w-4 h-4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/invoices/page.tsx",
                                                            lineNumber: 6708,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6701,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/invoices/page.tsx",
                                                lineNumber: 6653,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/invoices/page.tsx",
                                        lineNumber: 6607,
                                        columnNumber: 19
                                    }, this)
                                }, invoice.id, false, {
                                    fileName: "[project]/app/invoices/page.tsx",
                                    lineNumber: 6606,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/app/invoices/page.tsx",
                            lineNumber: 6585,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Dialog"], {
                            open: paymentOpen,
                            onOpenChange: setPaymentOpen,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogContent"], {
                                className: `bg-white border-gray-300 text-black w-full md:max-w-md ${getMobileModalClassRP()}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogHeader"], {
                                        className: "border-b border-gray-200 pb-4",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogTitle"], {
                                            className: "text-xl text-black",
                                            children: [
                                                "Record Payment for ",
                                                selectedInvoice?.invoiceNumber
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/invoices/page.tsx",
                                            lineNumber: 6723,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/invoices/page.tsx",
                                        lineNumber: 6722,
                                        columnNumber: 15
                                    }, this),
                                    selectedInvoice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-4 mt-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-between text-sm",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-gray-700",
                                                        children: "Total Amount:"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6730,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-semibold text-black",
                                                        children: [
                                                            "PKR ",
                                                            selectedInvoice.totalAmount.toLocaleString()
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6731,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/invoices/page.tsx",
                                                lineNumber: 6729,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-between text-sm",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-gray-700",
                                                        children: "Paid so far:"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6736,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-semibold text-green-600",
                                                        children: [
                                                            "PKR ",
                                                            (selectedInvoice.paidAmount || 0).toLocaleString()
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6737,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/invoices/page.tsx",
                                                lineNumber: 6735,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-between text-base font-bold pb-2 border-b border-gray-300",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-red-600",
                                                        children: "Remaining Amount:"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6742,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-red-600",
                                                        children: [
                                                            "PKR",
                                                            " ",
                                                            (selectedInvoice.remainingAmount || selectedInvoice.totalAmount - (selectedInvoice.paidAmount || 0)).toLocaleString()
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6743,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/invoices/page.tsx",
                                                lineNumber: 6741,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "text-sm text-gray-700 mb-2 block",
                                                        children: "Payment Amount (PKR)"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6753,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                                        type: "number",
                                                        placeholder: "0",
                                                        value: paymentAmount,
                                                        onChange: (e)=>setPaymentAmount(e.target.value),
                                                        className: "bg-white border-gray-300 text-black",
                                                        min: "0",
                                                        max: selectedInvoice.remainingAmount || selectedInvoice.totalAmount - (selectedInvoice.paidAmount || 0)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6756,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs text-gray-500 mt-1",
                                                        children: [
                                                            "Maximum allowed: PKR",
                                                            " ",
                                                            (selectedInvoice.remainingAmount || selectedInvoice.totalAmount - (selectedInvoice.paidAmount || 0)).toLocaleString()
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6769,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/invoices/page.tsx",
                                                lineNumber: 6752,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "text-sm text-gray-700 mb-2 block",
                                                        children: "Payment Method"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6779,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Select"], {
                                                        value: paymentMethod,
                                                        onValueChange: (value)=>setPaymentMethod(value),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                                                className: "bg-white border-gray-300 text-black",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectValue"], {
                                                                    placeholder: "Select payment method"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                    lineNumber: 6789,
                                                                    columnNumber: 25
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6788,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectContent"], {
                                                                className: "bg-white border-gray-300",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                        value: "cash",
                                                                        className: "text-black",
                                                                        children: "Cash"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6792,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                        value: "card",
                                                                        className: "text-black",
                                                                        children: "Card"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6795,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                        value: "bank",
                                                                        className: "text-black",
                                                                        children: "Bank Transfer"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6798,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6791,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6782,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/invoices/page.tsx",
                                                lineNumber: 6778,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                onClick: handlePayment,
                                                className: "w-full bg-black hover:bg-gray-800 text-white",
                                                children: "Record Payment"
                                            }, void 0, false, {
                                                fileName: "[project]/app/invoices/page.tsx",
                                                lineNumber: 6804,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/invoices/page.tsx",
                                        lineNumber: 6728,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/invoices/page.tsx",
                                lineNumber: 6719,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/invoices/page.tsx",
                            lineNumber: 6718,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Dialog"], {
                            open: printOpen,
                            onOpenChange: setPrintOpen,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogContent"], {
                                // 2. ✅ FIX: Print Reset Styles applied to DialogContent to prevent clipping/cut sign
                                className: `bg-white border-gray-300 text-black w-full max-w-3xl p-0 
                ${isMobile ? "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-h-[90vh] overflow-y-auto rounded-xl shadow-lg w-[95vw]" : ""}
                
                // Crucial Print Fixes
                  print:!max-w-full print:!w-full print:!h-auto print:!overflow-visible 
                  print:!shadow-none print:!border-none print:!p-0 print:!m-0 print:!rounded-none
              `,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogHeader"], {
                                        className: "sr-only",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogTitle"], {
                                            children: "Print Invoice"
                                        }, void 0, false, {
                                            fileName: "[project]/app/invoices/page.tsx",
                                            lineNumber: 6832,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/invoices/page.tsx",
                                        lineNumber: 6831,
                                        columnNumber: 15
                                    }, this),
                                    selectedInvoice && //  <div className="p-4 lg:p-8 bg-white text-black print:p-0 min-w-0 overflow-x-auto print:overflow-x-visible print:w-full max-h-[90vh] overflow-y-auto print:min-h-0 print:h-auto">
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "p-4 lg:p-8 bg-white text-black print:p-0 min-w-0 overflow-x-auto print:overflow-x-visible print:w-full max-h-[90vh] overflow-y-auto print:h-auto",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-full",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mb-6 lg:mb-8 pb-4 lg:pb-6 border-b-2 border-gray-300 ",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                                        className: "text-2xl lg:text-3xl font-bold text-black print:hidden",
                                                                        children: "INVOICE"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6843,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-gray-600 mt-2 text-sm lg:text-base print:hidden",
                                                                        children: "Professional Invoice Billing"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6846,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6841,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "ml-2 mb-1 text-[40px] hidden print:block",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                                    className: "font-bold",
                                                                    children: "INVOICE"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                    lineNumber: 6865,
                                                                    columnNumber: 27
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6864,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "hidden print:block fixed right-2 top-4 border z-10 border-black",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                    className: "bg-red-500 text-white relative z-10 p-2 rounded",
                                                                    children: "1"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                    lineNumber: 6868,
                                                                    columnNumber: 27
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6867,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "hidden print:block",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                        className: " text-[22px] font-semibold lg:text-lg text-black ml-2.5",
                                                                        children: storeProfile?.storeName || "Store Name"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6873,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-[16px] ml-3",
                                                                        children: storeProfile?.phone || "0300-1234567"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6876,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6872,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6840,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/invoices/page.tsx",
                                                    lineNumber: 6839,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                className: "font-bold text-base lg:text-lg mb-2 ml-2 text-black hidden print:block",
                                                                children: "Invoice Details"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6887,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "text-left print:hidden ml-2 mb-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                        className: "font-bold text-base lg:text-lg text-black",
                                                                        children: storeProfile?.storeName || "Store Name"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6892,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-xs lg:text-sm text-gray-600  ",
                                                                        children: "Premium Business Suite"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6895,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6891,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs lg:text-sm text-gray-700 ml-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-semibold",
                                                                        children: "Invoice #:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6901,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    " ",
                                                                    selectedInvoice.invoiceNumber
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6900,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs lg:text-sm text-gray-700 ml-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-semibold",
                                                                        children: "Date:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6905,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    " ",
                                                                    selectedInvoice.createdAt ? new Date(selectedInvoice.createdAt).toLocaleDateString() : "N/A"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6904,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs lg:text-sm text-gray-700 ml-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-semibold",
                                                                        children: "Time:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6913,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    " ",
                                                                    selectedInvoice.createdAt ? new Date(selectedInvoice.createdAt).toLocaleTimeString() : "N/A"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6912,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs lg:text-sm text-gray-700 ml-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-semibold",
                                                                        children: "Customer:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6921,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    " ",
                                                                    selectedInvoice.customerName || "Walk-in Customer"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6920,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs lg:text-sm text-gray-700 ml-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-semibold",
                                                                        children: "Status:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6925,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    " ",
                                                                    selectedInvoice.status.toUpperCase()
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6924,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6885,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/invoices/page.tsx",
                                                    lineNumber: 6884,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "overflow-x-auto",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                                        className: "w-full mb-6 lg:mb-8 border-collapse text-sm lg:text-base min-w-full",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                                    className: "bg-black text-white",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                            className: "text-left p-2 lg:p-3 font-bold text-sm w-auto print:text-black",
                                                                            children: "Product Name"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                            lineNumber: 6982,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                            className: "text-center p-2 lg:p-3 font-bold text-sm w-[15%] print:text-black",
                                                                            children: "Quantity"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                            lineNumber: 6985,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                            className: "text-right p-2 lg:p-3 font-bold text-sm hidden sm:table-cell w-[20%] print:text-black print:table-cell",
                                                                            children: "Unit Price"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                            lineNumber: 6988,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                            className: "text-right p-2 lg:p-3 font-bold text-sm w-[20%] print:text-black",
                                                                            children: "Total"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/invoices/page.tsx",
                                                                            lineNumber: 6991,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/invoices/page.tsx",
                                                                    lineNumber: 6981,
                                                                    columnNumber: 27
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6980,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                                                children: selectedInvoice.items.map((item, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableRow"], {
                                                                        className: "border-b border-gray-300 hover:bg-gray-50",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                                                className: "p-2 lg:p-3 text-black text-sm print:text-black",
                                                                                children: item.productName
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 7002,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                                                className: "p-2 lg:p-3 text-center text-black font-semibold text-sm print:text-black",
                                                                                children: item.quantity
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 7005,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                                                className: "p-2 lg:p-3 text-right text-black hidden sm:table-cell text-sm print:text-black print:table-cell",
                                                                                children: [
                                                                                    "PKR ",
                                                                                    item.price.toLocaleString()
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 7008,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                                                className: "p-2 lg:p-3 text-right text-black font-bold text-sm print:text-black",
                                                                                children: [
                                                                                    "PKR ",
                                                                                    item.total.toLocaleString()
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 7011,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        ]
                                                                    }, idx, true, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 6998,
                                                                        columnNumber: 29
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 6996,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 6979,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/invoices/page.tsx",
                                                    lineNumber: 6978,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex justify-center mb-6 lg:mb-8",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "w-full sm:max-w-sm lg:w-96",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between py-2 border-t-2 border-gray-300",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-semibold text-gray-700 text-sm ml-2",
                                                                        children: "Subtotal:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 7024,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-black text-sm mr-2",
                                                                        children: [
                                                                            "PKR",
                                                                            " ",
                                                                            selectedInvoice.items.reduce((sum, item)=>sum + item.total, 0).toLocaleString()
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 7027,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 7023,
                                                                columnNumber: 25
                                                            }, this),
                                                            (selectedInvoice.discountPercent || 0) > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between py-2 text-red-600 text-sm ml-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-semibold",
                                                                        children: [
                                                                            "Discount (",
                                                                            selectedInvoice.discountPercent,
                                                                            "%):"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 7036,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "mr-2",
                                                                        children: [
                                                                            "- PKR",
                                                                            " ",
                                                                            (selectedInvoice.items.reduce((sum, item)=>sum + item.total, 0) * selectedInvoice.discountPercent / 100).toLocaleString()
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 7039,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 7035,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between py-3 text-base lg:text-lg font-bold bg-gray-100 px-3 rounded border-b-2 border-gray-300",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-black",
                                                                        children: "Total Amount:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 7053,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-black",
                                                                        children: [
                                                                            "PKR ",
                                                                            selectedInvoice.totalAmount.toLocaleString()
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 7054,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 7052,
                                                                columnNumber: 25
                                                            }, this),
                                                            (selectedInvoice.paidAmount || 0) > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex justify-between py-2 text-green-600 border-t border-gray-300 text-sm ml-2",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "font-semibold",
                                                                                children: "Paid Amount:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 7062,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                children: [
                                                                                    "PKR",
                                                                                    " ",
                                                                                    (selectedInvoice.paidAmount || 0).toLocaleString()
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 7065,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 7061,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex justify-between py-2 text-red-600 text-sm ml-2",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "font-semibold",
                                                                                children: "Remaining Amount:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 7073,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                children: [
                                                                                    "PKR",
                                                                                    " ",
                                                                                    (selectedInvoice.remainingAmount || selectedInvoice.totalAmount - (selectedInvoice.paidAmount || 0)).toLocaleString()
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                                lineNumber: 7076,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/invoices/page.tsx",
                                                                        lineNumber: 7072,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 7022,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/invoices/page.tsx",
                                                    lineNumber: 7021,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex justify-center my-6 lg:my-8 hidden print:flex",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "border-2 border-blue-600 px-4 lg:px-6 py-3 lg:py-4 text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-base lg:text-lg font-bold text-blue-600",
                                                                children: storeProfile?.storeName || "STORE NAME"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 7093,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-blue-600 mt-1",
                                                                children: storeProfile?.phone || "0300-1234567"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/invoices/page.tsx",
                                                                lineNumber: 7096,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/invoices/page.tsx",
                                                        lineNumber: 7092,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/invoices/page.tsx",
                                                    lineNumber: 7091,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "border-t-2 border-gray-300 pt-4 lg:pt-6 text-center text-xs lg:text-sm text-gray-600",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mb-2",
                                                            children: "Thank you for your business!"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/invoices/page.tsx",
                                                            lineNumber: 7104,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            children: "This is a computer-generated invoice - No signature required"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/invoices/page.tsx",
                                                            lineNumber: 7105,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/invoices/page.tsx",
                                                    lineNumber: 7103,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-col lg:flex-row gap-3 mt-6 lg:mt-8 no-print print:hidden",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                            onClick: ()=>window.print(),
                                                            className: "flex-1 bg-black hover:bg-gray-800 text-white",
                                                            children: "Print Invoice"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/invoices/page.tsx",
                                                            lineNumber: 7113,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                            onClick: ()=>setPrintOpen(false),
                                                            variant: "outline",
                                                            className: "flex-1 border-gray-300",
                                                            children: "Close"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/invoices/page.tsx",
                                                            lineNumber: 7119,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/invoices/page.tsx",
                                                    lineNumber: 7112,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/invoices/page.tsx",
                                            lineNumber: 6837,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/invoices/page.tsx",
                                        lineNumber: 6836,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/invoices/page.tsx",
                                lineNumber: 6817,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/invoices/page.tsx",
                            lineNumber: 6816,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/invoices/page.tsx",
                    lineNumber: 5677,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/invoices/page.tsx",
                lineNumber: 5676,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/invoices/page.tsx",
        lineNumber: 5674,
        columnNumber: 5
    }, this);
} // 'use client'
 // import { useEffect, useState } from 'react'
 // import { useAuthState } from 'react-firebase-hooks/auth'
 // import { auth } from '@/lib/firebase'
 // import { getProducts, getInvoices, createInvoice, deleteInvoice, getStoreProfile, getCustomers, Product, Invoice, InvoiceItem, StoreProfile, Customer, updateProduct } from '@/lib/firebase-service'
 // import { Button } from '@/components/ui/button'
 // import { Input } from '@/components/ui/input'
 // import { Card, CardContent } from '@/components/ui/card'
 // import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
 // import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
 // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
 // import { Sidebar } from '@/components/sidebar'
 // import { Plus, Trash2, Printer } from 'lucide-react'
 // import { useToast } from '@/hooks/use-toast'
 // import Swal from 'sweetalert2'
 // export default function InvoicesPage() {
 //   const [user] = useAuthState(auth)
 //   const { toast } = useToast()
 //   const [products, setProducts] = useState<Product[]>([])
 //   const [invoices, setInvoices] = useState<Invoice[]>([])
 //   const [customers, setCustomers] = useState<Customer[]>([])
 //   const [storeProfile, setStoreProfile] = useState<StoreProfile | null>(null)
 //   const [loading, setLoading] = useState(true)
 //   const [open, setOpen] = useState(false)
 //   const [printOpen, setPrintOpen] = useState(false)
 //   const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null)
 //   const [items, setItems] = useState<InvoiceItem[]>([])
 //   const [selectedProductId, setSelectedProductId] = useState('')
 //   const [selectedQuantity, setSelectedQuantity] = useState(1)
 //   const [discountPercent, setDiscountPercent] = useState(0)
 //   const [selectedCustomerId, setSelectedCustomerId] = useState('')
 //   useEffect(() => {
 //     const fetchData = async () => {
 //       if (!user) return
 //       try {
 //         const [productsData, invoicesData, customersData, profileData] = await Promise.all([
 //           getProducts(user.uid),
 //           getInvoices(user.uid),
 //           getCustomers(user.uid),
 //           getStoreProfile(user.uid)
 //         ])
 //         setProducts(productsData)
 //         setInvoices(invoicesData)
 //         setCustomers(customersData)
 //         setStoreProfile(profileData)
 //       } catch (error) {
 //         console.error('[v0] Error loading invoice data:', error)
 //         toast({ title: 'Error', description: 'Failed to load data', variant: 'destructive' })
 //       } finally {
 //         setLoading(false)
 //       }
 //     }
 //     fetchData()
 //   }, [user, toast])
 //   const handleAddItem = () => {
 //     if (!selectedProductId) {
 //       toast({ title: 'Error', description: 'Please select a product', variant: 'destructive' })
 //       return
 //     }
 //     const product = products.find(p => p.id === selectedProductId)
 //     if (!product) {
 //       toast({ title: 'Error', description: 'Product not found', variant: 'destructive' })
 //       return
 //     }
 //     if (product.quantity < selectedQuantity) {
 //       toast({
 //         title: 'Error',
 //         description: `Insufficient stock. Available: ${product.quantity}`,
 //         variant: 'destructive'
 //       })
 //       return
 //     }
 //     const sellPrice = product.sellPrice || product.price || 0
 //     const newItem: InvoiceItem = {
 //       productId: product.id!,
 //       productName: product.name,
 //       quantity: selectedQuantity,
 //       price: sellPrice,
 //       total: sellPrice * selectedQuantity
 //     }
 //     setItems([...items, newItem])
 //     setSelectedProductId('')
 //     setSelectedQuantity(1)
 //   }
 //   const handleRemoveItem = (index: number) => {
 //     setItems(items.filter((_, i) => i !== index))
 //   }
 //   const subtotal = items.reduce((sum, item) => sum + item.total, 0)
 //   const discountAmount = (subtotal * discountPercent) / 100
 //   const totalAmount = subtotal - discountAmount
 //   const handleSubmit = async () => {
 //     if (items.length === 0) {
 //       toast({ title: 'Error', description: 'Add at least one item', variant: 'destructive' })
 //       return
 //     }
 //     if (!user) return
 //     try {
 //       const invoiceNumber = `INV-${Date.now()}`
 //       const customerId = selectedCustomerId === 'walk-in' ? '' : selectedCustomerId
 //       const selectedCustomer = customerId ? customers.find(c => c.id === customerId) : null
 //       await createInvoice({
 //         invoiceNumber,
 //         items,
 //         totalAmount,
 //         discountPercent,
 //         status: 'draft',
 //         userId: user.uid,
 //         customerId: customerId,
 //         customerName: selectedCustomer?.name
 //       }, user.email || undefined)
 //       const updatedInvoices = await getInvoices(user.uid)
 //       const updatedProducts = await getProducts(user.uid)
 //       setInvoices(updatedInvoices)
 //       setProducts(updatedProducts)
 //       setItems([])
 //       setDiscountPercent(0)
 //       setSelectedCustomerId('')
 //       setOpen(false)
 //       await Swal.fire({
 //         title: 'Success!',
 //         text: 'Invoice created successfully',
 //         icon: 'success',
 //         confirmButtonColor: '#000000'
 //       })
 //     } catch (error) {
 //       console.error('[v0] Error creating invoice:', error)
 //       Swal.fire({
 //         title: 'Error!',
 //         text: 'Failed to create invoice',
 //         icon: 'error',
 //         confirmButtonColor: '#000000'
 //       })
 //     }
 //   }
 //   const handleDelete = async (invoiceId: string) => {
 //     if (!user) return
 //     const result = await Swal.fire({
 //       title: 'Are you sure?',
 //       text: 'This will delete the invoice and restore product stock.',
 //       icon: 'warning',
 //       showCancelButton: true,
 //       confirmButtonColor: '#000000',
 //       cancelButtonColor: '#d33',
 //       confirmButtonText: 'Yes, delete it!'
 //     })
 //     if (!result.isConfirmed) return
 //     try {
 //       const invoiceToDelete = invoices.find(inv => inv.id === invoiceId)
 //       if (invoiceToDelete) {
 //         for (const item of invoiceToDelete.items) {
 //           const product = products.find(p => p.id === item.productId)
 //           if (product) {
 //             const newQuantity = (product.quantity || 0) + item.quantity
 //             await updateProduct(user.uid, item.productId, {
 //               ...product,
 //               quantity: newQuantity
 //             })
 //           }
 //         }
 //       }
 //       await deleteInvoice(user.uid, invoiceId)
 //       setInvoices(invoices.filter(inv => inv.id !== invoiceId))
 //       await Swal.fire({
 //         title: 'Deleted!',
 //         text: 'Invoice has been deleted and stock restored.',
 //         icon: 'success',
 //         confirmButtonColor: '#000000'
 //       })
 //     } catch (error) {
 //       console.error('[v0] Error deleting invoice:', error)
 //       Swal.fire({
 //         title: 'Error!',
 //         text: 'Failed to delete invoice',
 //         icon: 'error',
 //         confirmButtonColor: '#000000'
 //       })
 //     }
 //   }
 //   return (
 //     <div className="flex h-screen bg-white">
 //       <Sidebar />
 //       <main className="flex-1 md:ml-64 overflow-auto pt-16 md:pt-0 min-h-screen">
 //         <div className="p-4 md:p-8 max-w-7xl mx-auto">
 //           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
 //             <div>
 //               <h1 className="text-2xl md:text-4xl font-bold text-black mb-2">
 //                 Invoice Management
 //               </h1>
 //               <p className="text-gray-600 text-sm md:text-base">Create and manage customer invoices</p>
 //             </div>
 //             <Dialog open={open} onOpenChange={setOpen}>
 //               <DialogTrigger asChild>
 //                 <Button onClick={() => { setItems([]); setSelectedCustomerId(''); }} className="bg-black hover:bg-gray-900 text-white border-0 w-full md:w-auto">
 //                   <Plus className="w-5 h-5 mr-2" />
 //                   New Invoice
 //                 </Button>
 //               </DialogTrigger>
 //               <DialogContent className="bg-white border-gray-300 text-black w-full max-h-96 overflow-y-auto">
 //                 <DialogHeader>
 //                   <DialogTitle className="text-xl text-black">Create New Invoice</DialogTitle>
 //                 </DialogHeader>
 //                 <div className="space-y-4">
 //                   <div className="space-y-2">
 //                     <label className="text-sm font-medium text-gray-700">Select Customer (Optional)</label>
 //                     <Select value={selectedCustomerId} onValueChange={setSelectedCustomerId}>
 //                       <SelectTrigger className="bg-white border-gray-300 text-black">
 //                         <SelectValue placeholder="Choose a customer" />
 //                       </SelectTrigger>
 //                       <SelectContent className="bg-white border-gray-300">
 //                         <SelectItem value="walk-in" className="text-black">Walk-in Customer</SelectItem>
 //                         {customers.length === 0 ? (
 //                           <SelectItem value="no-customers" disabled>No customers available</SelectItem>
 //                         ) : (
 //                           customers.map(customer => (
 //                             <SelectItem key={customer.id} value={customer.id!} className="text-black">
 //                               {customer.name} {customer.phone ? `(${customer.phone})` : ''}
 //                             </SelectItem>
 //                           ))
 //                         )}
 //                       </SelectContent>
 //                     </Select>
 //                   </div>
 //                   <div className="space-y-2">
 //                     <label className="text-sm font-medium text-gray-700">Select Product</label>
 //                     <Select value={selectedProductId} onValueChange={setSelectedProductId}>
 //                       <SelectTrigger className="bg-white border-gray-300 text-black">
 //                         <SelectValue placeholder="Choose a product" />
 //                       </SelectTrigger>
 //                       <SelectContent className="bg-white border-gray-300">
 //                         {products.length === 0 ? (
 //                           <SelectItem value="no-products" disabled>No products available</SelectItem>
 //                         ) : (
 //                           products.filter(p => p.quantity > 0).map(product => (
 //                             <SelectItem key={product.id} value={product.id!} className="text-black">
 //                               {product.name} (Stock: {product.quantity})
 //                             </SelectItem>
 //                           ))
 //                         )}
 //                       </SelectContent>
 //                     </Select>
 //                   </div>
 //                   <div className="flex gap-2">
 //                     <Input
 //                       type="number"
 //                       placeholder="Quantity"
 //                       value={selectedQuantity}
 //                       onChange={(e) => setSelectedQuantity(Math.max(1, Number(e.target.value)))}
 //                       className="bg-white border-gray-300 text-black placeholder-gray-400"
 //                       min={1}
 //                     />
 //                     <Button onClick={handleAddItem} className="bg-black hover:bg-gray-900 text-white border-0">Add</Button>
 //                   </div>
 //                   {items.length > 0 && (
 //                     <>
 //                       <div className="border border-gray-300 rounded-lg overflow-hidden">
 //                         <Table>
 //                           <TableHeader className="bg-gray-100">
 //                             <TableRow>
 //                               <TableHead className="text-black text-xs md:text-sm">Product</TableHead>
 //                               <TableHead className="text-black text-xs md:text-sm">Qty</TableHead>
 //                               <TableHead className="text-black text-xs md:text-sm hidden sm:table-cell">Price</TableHead>
 //                               <TableHead className="text-black text-xs md:text-sm">Total</TableHead>
 //                               <TableHead className="text-black text-xs md:text-sm">Action</TableHead>
 //                             </TableRow>
 //                           </TableHeader>
 //                           <TableBody>
 //                             {items.map((item, idx) => (
 //                               <TableRow key={idx} className="border-t border-gray-200">
 //                                 <TableCell className="text-black text-xs md:text-sm">{item.productName}</TableCell>
 //                                 <TableCell className="text-black text-xs md:text-sm">{item.quantity}</TableCell>
 //                                 <TableCell className="text-black hidden sm:table-cell text-xs md:text-sm">PKR {item.price.toLocaleString()}</TableCell>
 //                                 <TableCell className="text-black font-semibold text-xs md:text-sm">PKR {item.total.toLocaleString()}</TableCell>
 //                                 <TableCell>
 //                                   <Button
 //                                     size="sm"
 //                                     variant="destructive"
 //                                     onClick={() => handleRemoveItem(idx)}
 //                                     className="bg-red-100 hover:bg-red-200 border-0 text-red-600 text-xs p-1 h-7"
 //                                   >
 //                                     X
 //                                   </Button>
 //                                 </TableCell>
 //                               </TableRow>
 //                             ))}
 //                           </TableBody>
 //                         </Table>
 //                       </div>
 //                       <div className="space-y-2 p-3 md:p-4 bg-gray-50 rounded-lg border border-gray-300">
 //                         <div className="flex justify-between text-gray-700 text-sm md:text-base">
 //                           <span>Subtotal:</span>
 //                           <span className="font-semibold">PKR {subtotal.toLocaleString()}</span>
 //                         </div>
 //                         <div>
 //                           <label className="text-sm text-gray-700 mb-1 block">Discount (%)</label>
 //                           <Input
 //                             type="number"
 //                             value={discountPercent}
 //                             onChange={(e) => setDiscountPercent(Math.max(0, Number(e.target.value)))}
 //                             className="bg-white border-gray-300 text-black placeholder-gray-400"
 //                             min="0"
 //                             max="100"
 //                           />
 //                           <p className="text-xs text-gray-600 mt-1">Discount: - PKR {discountAmount.toLocaleString()}</p>
 //                         </div>
 //                         <div className="flex justify-between text-base md:text-lg font-bold text-black pt-2 border-t border-gray-300">
 //                           <span>Total:</span>
 //                           <span>PKR {totalAmount.toLocaleString()}</span>
 //                         </div>
 //                       </div>
 //                     </>
 //                   )}
 //                   <Button onClick={handleSubmit} className="w-full bg-black hover:bg-gray-900 text-white border-0" disabled={items.length === 0}>
 //                     Create Invoice
 //                   </Button>
 //                 </div>
 //               </DialogContent>
 //             </Dialog>
 //           </div>
 //           {loading ? (
 //             <div className="flex justify-center items-center h-64">
 //               <div className="text-gray-600">Loading invoices...</div>
 //             </div>
 //           ) : invoices.length === 0 ? (
 //             <Card className="bg-gray-50 border-gray-200">
 //               <CardContent className="pt-12 text-center">
 //                 <p className="text-gray-600">No invoices yet. Create your first invoice to get started.</p>
 //               </CardContent>
 //             </Card>
 //           ) : (
 //             <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
 //               <Table>
 //                 <TableHeader className="bg-gray-100 border-b border-gray-200">
 //                   <TableRow>
 //                     <TableHead className="text-black font-semibold text-xs md:text-sm">Invoice #</TableHead>
 //                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden sm:table-cell">Customer</TableHead>
 //                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden sm:table-cell">Items</TableHead>
 //                     <TableHead className="text-black font-semibold text-xs md:text-sm">Total</TableHead>
 //                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden md:table-cell">Discount</TableHead>
 //                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden lg:table-cell">Status</TableHead>
 //                     <TableHead className="text-black font-semibold text-xs md:text-sm hidden xl:table-cell">Date & Time</TableHead>
 //                     <TableHead className="text-black font-semibold text-xs md:text-sm">Actions</TableHead>
 //                   </TableRow>
 //                 </TableHeader>
 //                 <TableBody>
 //                   {invoices.map(invoice => {
 //                     const subtotal = invoice.items.reduce((sum, item) => sum + item.total, 0)
 //                     return (
 //                       <TableRow key={invoice.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
 //                         <TableCell className="text-black font-medium text-xs md:text-sm">{invoice.invoiceNumber}</TableCell>
 //                         <TableCell className="text-gray-700 text-xs md:text-sm hidden sm:table-cell">{invoice.customerName || 'Walk-in'}</TableCell>
 //                         <TableCell className="text-gray-700 text-xs md:text-sm hidden sm:table-cell">{invoice.items.length}</TableCell>
 //                         <TableCell className="text-black font-semibold text-xs md:text-sm">PKR {invoice.totalAmount.toLocaleString()}</TableCell>
 //                         <TableCell className="text-gray-700 text-xs md:text-sm hidden md:table-cell">{invoice.discountPercent || 0}%</TableCell>
 //                         <TableCell className="hidden lg:table-cell">
 //                           <span className={`px-2 py-1 rounded text-xs font-semibold ${
 //                             invoice.status === 'paid' ? 'bg-green-100 text-green-700' :
 //                             invoice.status === 'sent' ? 'bg-blue-100 text-blue-700' :
 //                             'bg-yellow-100 text-yellow-700'
 //                           }`}>
 //                             {invoice.status}
 //                           </span>
 //                         </TableCell>
 //                         <TableCell className="text-gray-600 text-xs hidden xl:table-cell">
 //                           {invoice.createdAt ? new Date(invoice.createdAt).toLocaleString() : 'N/A'}
 //                         </TableCell>
 //                         <TableCell>
 //                           <div className="flex gap-1 md:gap-2">
 //                             <Button size="sm" variant="outline" onClick={() => { setSelectedInvoice(invoice); setPrintOpen(true) }} className="border-gray-300 hover:bg-gray-100 p-1 h-8 w-8">
 //                               <Printer className="w-4 h-4" />
 //                             </Button>
 //                             <Button size="sm" variant="destructive" onClick={() => handleDelete(invoice.id!)} className="bg-red-100 hover:bg-red-200 border-0 text-red-600 p-1 h-8 w-8">
 //                               <Trash2 className="w-4 h-4" />
 //                             </Button>
 //                           </div>
 //                         </TableCell>
 //                       </TableRow>
 //                     )
 //                   })}
 //                 </TableBody>
 //               </Table>
 //             </div>
 //           )}
 // <Dialog open={printOpen} onOpenChange={setPrintOpen}>
 //   <DialogContent className="bg-white border-0 max-h-screen overflow-y-auto">
 //     <DialogHeader className="sr-only">
 //       <DialogTitle>Print Invoice</DialogTitle>
 //     </DialogHeader>
 //     {selectedInvoice && (
 //       <div className="p-4 md:p-8 bg-white text-black">
 //         <div className="mb-6 md:mb-8 pb-4 md:pb-6 border-b-2 border-gray-300">
 //           <div className="flex justify-between items-start">
 //             <div>
 //               <h1 className="text-3xl md:text-4xl font-bold text-black">INVOICE</h1>
 //               <p className="text-gray-600 mt-2 text-sm md:text-base">Professional Invoice Billing</p>
 //             </div>
 //             <div className="text-right">
 //               <div className="border-2 border-blue-600 rounded-lg p-3 text-center">
 //                 <p className="text-lg font-bold text-blue-600">{storeProfile?.storeName || 'Store Name'}</p>
 //                 <p className="text-sm text-blue-600">{storeProfile?.phone || '0300-0000000'}</p>
 //               </div>
 //             </div>
 //           </div>
 //         </div>
 //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8">
 //           <div>
 //             <h3 className="font-bold text-base md:text-lg mb-2 text-black">Invoice Details</h3>
 //             <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Invoice #:</span> {selectedInvoice.invoiceNumber}</p>
 //             <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Date:</span> {selectedInvoice.createdAt ? new Date(selectedInvoice.createdAt).toLocaleDateString() : 'N/A'}</p>
 //             <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Time:</span> {selectedInvoice.createdAt ? new Date(selectedInvoice.createdAt).toLocaleTimeString() : 'N/A'}</p>
 //             <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Customer:</span> {selectedInvoice.customerName || 'Walk-in Customer'}</p>
 //             <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Status:</span> {selectedInvoice.status.toUpperCase()}</p>
 //             <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Added By:</span> {selectedInvoice.userEmail}</p>
 //           </div>
 //           <div className="text-left md:text-right">
 //             <h3 className="font-bold text-base md:text-lg mb-2 text-black">{storeProfile?.storeName || 'Store Name'}</h3>
 //             <p className="text-xs md:text-sm text-gray-600">Premium Business Suite</p>
 //             <p className="text-xs md:text-sm text-gray-600 mt-4">Generated on {new Date().toLocaleDateString()}</p>
 //           </div>
 //         </div>
 //         <table className="w-full mb-6 md:mb-8 border-collapse text-sm md:text-base">
 //           <thead>
 //             <tr className="bg-black text-white">
 //               <th className="text-left p-2 md:p-3 font-bold">Product Name</th>
 //               <th className="text-center p-2 md:p-3 font-bold">Quantity</th>
 //               <th className="text-right p-2 md:p-3 font-bold hidden sm:table-cell">Unit Price</th>
 //               <th className="text-right p-2 md:p-3 font-bold">Total</th>
 //             </tr>
 //           </thead>
 //           <tbody>
 //             {selectedInvoice.items.map((item, idx) => (
 //               <tr key={idx} className="border-b border-gray-300 hover:bg-gray-50">
 //                 <td className="p-2 md:p-3 text-black">{item.productName}</td>
 //                 <td className="p-2 md:p-3 text-center text-black font-semibold">{item.quantity}</td>
 //                 <td className="p-2 md:p-3 text-right text-black hidden sm:table-cell">PKR {item.price.toLocaleString()}</td>
 //                 <td className="p-2 md:p-3 text-right text-black font-bold">PKR {item.total.toLocaleString()}</td>
 //               </tr>
 //             ))}
 //           </tbody>
 //         </table>
 //         <div className="flex justify-end mb-6 md:mb-8">
 //           <div className="w-full md:w-96">
 //             <div className="flex justify-between py-2 border-t-2 border-gray-300">
 //               <span className="font-semibold text-gray-700">Subtotal:</span>
 //               <span className="text-black">PKR {selectedInvoice.items.reduce((sum, item) => sum + item.total, 0).toLocaleString()}</span>
 //             </div>
 //             {(selectedInvoice.discountPercent || 0) > 0 && (
 //               <div className="flex justify-between py-2 text-red-600">
 //                 <span className="font-semibold">Discount ({selectedInvoice.discountPercent}%):</span>
 //                 <span>- PKR {(selectedInvoice.items.reduce((sum, item) => sum + item.total, 0) * selectedInvoice.discountPercent! / 100).toLocaleString()}</span>
 //               </div>
 //             )}
 //             <div className="flex justify-between py-3 text-base md:text-lg font-bold bg-gray-100 px-3 rounded border-b-2 border-gray-300">
 //               <span className="text-black">Total Amount:</span>
 //               <span className="text-black">PKR {selectedInvoice.totalAmount.toLocaleString()}</span>
 //             </div>
 //           </div>
 //         </div>
 //         <div className="flex justify-center my-6 md:my-8">
 //           <div className="border-2 border-blue-600 px-6 py-4 text-center">
 //             <p className="text-lg md:text-xl font-bold text-blue-600">{storeProfile?.storeName || 'STORE NAME'}</p>
 //             <p className="text-sm md:text-base text-blue-600 mt-1">{storeProfile?.phone || '0300-1234567'}</p>
 //             <p className="text-xs text-blue-600 mt-3">★</p>
 //           </div>
 //         </div>
 //         <div className="border-t-2 border-gray-300 pt-4 md:pt-6 text-center text-xs md:text-sm text-gray-600">
 //           <p className="mb-2">Thank you for your business!</p>
 //           <p>This is a computer-generated invoice - No signature required</p>
 //           <p className="mt-4 text-xs text-gray-500">NEXUS ERP System © 2025 - Premium Business Solutions</p>
 //         </div>
 //         <div className="flex flex-col md:flex-row gap-3 mt-6 md:mt-8 no-print">
 //           <Button onClick={() => window.print()} className="flex-1 bg-black hover:bg-gray-900 text-white border-0 print:hidden">
 //             Print Invoice
 //           </Button>
 //           <Button onClick={() => setPrintOpen(false)} variant="outline" className="flex-1 border-gray-300 print:hidden">
 //             Close
 //           </Button>
 //         </div>
 //       </div>
 //     )}
 //   </DialogContent>
 // </Dialog>
 //         </div>
 //       </main>
 //     </div>
 //   )
 // }
 //all correct but commit
 // "use client";
 // import { useEffect, useState } from "react";
 // import { useAuthState } from "react-firebase-hooks/auth";
 // import { auth } from "@/lib/firebase";
 // import {
 //   getProducts,
 //   getInvoices,
 //   createInvoice,
 //   deleteInvoice,
 //   getStoreProfile,
 //   getCustomers,
 //   Product,
 //   Invoice,
 //   InvoiceItem,
 //   StoreProfile,
 //   Customer,
 //   updateProduct,
 //   updateInvoice,
 // } from "@/lib/firebase-service";
 // import { Button } from "@/components/ui/button";
 // import { Input } from "@/components/ui/input";
 // import { Card, CardContent } from "@/components/ui/card";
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
 // import {
 //   Select,
 //   SelectContent,
 //   SelectItem,
 //   SelectTrigger,
 //   SelectValue,
 // } from "@/components/ui/select";
 // import { Sidebar } from "@/components/sidebar";
 // import {
 //   Plus,
 //   Trash2,
 //   Printer,
 //   Edit,
 //   Save,
 //   DollarSign,
 //   CheckCircle,
 //   Download,
 //   Search,
 //   ArrowUpDown,
 //   X,
 // } from "lucide-react";
 // import { useToast } from "@/hooks/use-toast";
 // import Swal from "sweetalert2";
 // export default function InvoicesPage() {
 //   const [user] = useAuthState(auth);
 //   const { toast } = useToast();
 //   const [products, setProducts] = useState<Product[]>([]);
 //   const [invoices, setInvoices] = useState<Invoice[]>([]);
 //   const [customers, setCustomers] = useState<Customer[]>([]);
 //   const [storeProfile, setStoreProfile] = useState<StoreProfile | null>(null);
 //   const [loading, setLoading] = useState(true);
 //   const [open, setOpen] = useState(false);
 //   const [editOpen, setEditOpen] = useState(false);
 //   const [printOpen, setPrintOpen] = useState(false);
 //   const [paymentOpen, setPaymentOpen] = useState(false);
 //   const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
 //   const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);
 //   const [items, setItems] = useState<InvoiceItem[]>([]);
 //   const [editItems, setEditItems] = useState<InvoiceItem[]>([]);
 //   const [selectedProductId, setSelectedProductId] = useState("");
 //   const [editSelectedProductId, setEditSelectedProductId] = useState("");
 //   const [selectedQuantity, setSelectedQuantity] = useState("");
 //   const [editSelectedQuantity, setEditSelectedQuantity] = useState("");
 //   const [discountPercent, setDiscountPercent] = useState(0);
 //   const [editDiscountPercent, setEditDiscountPercent] = useState(0);
 //   const [selectedCustomerId, setSelectedCustomerId] = useState("");
 //   const [editSelectedCustomerId, setEditSelectedCustomerId] = useState("");
 //   const [paymentAmount, setPaymentAmount] = useState("");
 //   const [paymentMethod, setPaymentMethod] = useState<"cash" | "card" | "bank">(
 //     "cash"
 //   );
 //   const [searchTerm, setSearchTerm] = useState("");
 //   const [sortField, setSortField] = useState<"date" | "total" | "status">(
 //     "date"
 //   );
 //   const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
 //   // Mobile detection like stock page
 //   const [isMobile, setIsMobile] = useState(false);
 //   useEffect(() => {
 //     const checkMobile = () => {
 //       setIsMobile(window.innerWidth < 768);
 //     };
 //     checkMobile();
 //     window.addEventListener("resize", checkMobile);
 //     return () => {
 //       window.removeEventListener("resize", checkMobile);
 //     };
 //   }, []);
 //   const fetchData = async () => {
 //     if (!user) return;
 //     try {
 //       const [productsData, invoicesData, customersData, profileData] =
 //         await Promise.all([
 //           getProducts(user.uid),
 //           getInvoices(user.uid),
 //           getCustomers(user.uid),
 //           getStoreProfile(user.uid),
 //         ]);
 //       setProducts(productsData);
 //       setInvoices(invoicesData);
 //       setCustomers(customersData);
 //       setStoreProfile(profileData);
 //     } catch (error) {
 //       console.error("[v0] Error loading invoice data:", error);
 //       toast({
 //         title: "Error",
 //         description: "Failed to load data",
 //         variant: "destructive",
 //       });
 //     } finally {
 //       setLoading(false);
 //     }
 //   };
 //   useEffect(() => {
 //     fetchData();
 //   }, [user, toast]);
 //   // Reset form when dialog opens/closes
 //   useEffect(() => {
 //     if (!open) {
 //       setItems([]);
 //       setSelectedProductId("");
 //       setSelectedQuantity("");
 //       setDiscountPercent(0);
 //       setSelectedCustomerId("");
 //     }
 //   }, [open]);
 //   // Sort invoices
 //   const sortedInvoices = [...invoices].sort((a, b) => {
 //     let aValue: any, bValue: any;
 //     switch (sortField) {
 //       case "date":
 //         aValue = a.createdAt ? new Date(a.createdAt).getTime() : 0;
 //         bValue = b.createdAt ? new Date(b.createdAt).getTime() : 0;
 //         break;
 //       case "total":
 //         aValue = a.totalAmount;
 //         bValue = b.totalAmount;
 //         break;
 //       case "status":
 //         aValue = a.status;
 //         bValue = b.status;
 //         break;
 //       default:
 //         aValue = a.createdAt ? new Date(a.createdAt).getTime() : 0;
 //         bValue = b.createdAt ? new Date(b.createdAt).getTime() : 0;
 //     }
 //     if (sortDirection === "asc") {
 //       return aValue > bValue ? 1 : -1;
 //     } else {
 //       return aValue < bValue ? 1 : -1;
 //     }
 //   });
 //   // Filter invoices based on search term
 //   const filteredInvoices = sortedInvoices.filter(
 //     (invoice) =>
 //       invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
 //       (invoice.customerName &&
 //         invoice.customerName
 //           .toLowerCase()
 //           .includes(searchTerm.toLowerCase())) ||
 //       invoice.status.toLowerCase().includes(searchTerm.toLowerCase())
 //   );
 //   // Handle sort
 //   const handleSort = (field: "date" | "total" | "status") => {
 //     if (sortField === field) {
 //       setSortDirection(sortDirection === "asc" ? "desc" : "asc");
 //     } else {
 //       setSortField(field);
 //       setSortDirection("desc");
 //     }
 //   };
 //   // Excel Export Function
 //   const exportToExcel = () => {
 //     if (invoices.length === 0) {
 //       toast({
 //         title: "Error",
 //         description: "No invoices to export",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     try {
 //       const headers = [
 //         "Invoice #",
 //         "Customer",
 //         "Items",
 //         "Total",
 //         "Paid",
 //         "Remaining",
 //         "Discount",
 //         "Status",
 //         "Date & Time",
 //       ];
 //       const csvData = invoices.map((invoice) => {
 //         const subtotal = invoice.items.reduce(
 //           (sum, item) => sum + item.total,
 //           0
 //         );
 //         const paidAmount = invoice.paidAmount || 0;
 //         const remainingAmount =
 //           invoice.remainingAmount || invoice.totalAmount - paidAmount;
 //         const discountPercent = invoice.discountPercent || 0;
 //         return [
 //           invoice.invoiceNumber,
 //           invoice.customerName || "Walk-in",
 //           invoice.items.length,
 //           `PKR ${invoice.totalAmount.toLocaleString()}`,
 //           `PKR ${paidAmount.toLocaleString()}`,
 //           `PKR ${remainingAmount.toLocaleString()}`,
 //           `${discountPercent}%`,
 //           invoice.status,
 //           invoice.createdAt
 //             ? new Date(invoice.createdAt).toLocaleString()
 //             : "N/A",
 //         ];
 //       });
 //       const csvContent = [headers, ...csvData]
 //         .map((row) => row.map((field) => `"${field}"`).join(","))
 //         .join("\n");
 //       const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
 //       const link = document.createElement("a");
 //       const url = URL.createObjectURL(blob);
 //       link.setAttribute("href", url);
 //       link.setAttribute(
 //         "download",
 //         `invoices_${new Date().toISOString().split("T")[0]}.csv`
 //       );
 //       link.style.visibility = "hidden";
 //       document.body.appendChild(link);
 //       link.click();
 //       document.body.removeChild(link);
 //       toast({
 //         title: "Success",
 //         description: "Invoices exported successfully",
 //       });
 //     } catch (error) {
 //       console.error("[v0] Error exporting to Excel:", error);
 //       toast({
 //         title: "Error",
 //         description: "Failed to export invoices",
 //         variant: "destructive",
 //       });
 //     }
 //   };
 //   // Advanced Excel Export with more details
 //   const exportDetailedExcel = async () => {
 //     if (invoices.length === 0) {
 //       toast({
 //         title: "Error",
 //         description: "No invoices to export",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     const result = await Swal.fire({
 //       title: "Export Options",
 //       text: "Choose export format",
 //       icon: "question",
 //       showCancelButton: true,
 //       confirmButtonText: "Detailed Export",
 //       cancelButtonText: "Simple Export",
 //       confirmButtonColor: "#000000",
 //       cancelButtonColor: "#6b7280",
 //     });
 //     if (result.isConfirmed) {
 //       exportDetailedFormat();
 //     } else {
 //       exportToExcel();
 //     }
 //   };
 //   const exportDetailedFormat = () => {
 //     try {
 //       const headers = [
 //         "Invoice #",
 //         "Customer",
 //         "Product Name",
 //         "Quantity",
 //         "Unit Price",
 //         "Line Total",
 //         "Subtotal",
 //         "Discount %",
 //         "Discount Amount",
 //         "Total Amount",
 //         "Paid Amount",
 //         "Remaining Amount",
 //         "Status",
 //         "Date & Time",
 //         "Payment Method",
 //       ];
 //       const csvData: string[][] = [];
 //       invoices.forEach((invoice) => {
 //         const subtotal = invoice.items.reduce(
 //           (sum, item) => sum + item.total,
 //           0
 //         );
 //         const paidAmount = invoice.paidAmount || 0;
 //         const remainingAmount =
 //           invoice.remainingAmount || invoice.totalAmount - paidAmount;
 //         const discountPercent = invoice.discountPercent || 0;
 //         const discountAmount = (subtotal * discountPercent) / 100;
 //         if (invoice.items.length > 0) {
 //           invoice.items.forEach((item, index) => {
 //             csvData.push([
 //               invoice.invoiceNumber,
 //               invoice.customerName || "Walk-in",
 //               item.productName,
 //               item.quantity.toString(),
 //               `PKR ${item.price.toLocaleString()}`,
 //               `PKR ${item.total.toLocaleString()}`,
 //               index === 0 ? `PKR ${subtotal.toLocaleString()}` : "",
 //               index === 0 ? `${discountPercent}%` : "",
 //               index === 0 ? `PKR ${discountAmount.toLocaleString()}` : "",
 //               index === 0 ? `PKR ${invoice.totalAmount.toLocaleString()}` : "",
 //               index === 0 ? `PKR ${paidAmount.toLocaleString()}` : "",
 //               index === 0 ? `PKR ${remainingAmount.toLocaleString()}` : "",
 //               index === 0 ? invoice.status : "",
 //               index === 0
 //                 ? invoice.createdAt
 //                   ? new Date(invoice.createdAt).toLocaleString()
 //                   : "N/A"
 //                 : "",
 //               index === 0 ? invoice.payments?.[0]?.method || "N/A" : "",
 //             ]);
 //           });
 //         } else {
 //           csvData.push([
 //             invoice.invoiceNumber,
 //             invoice.customerName || "Walk-in",
 //             "No Items",
 //             "0",
 //             "PKR 0",
 //             "PKR 0",
 //             "PKR 0",
 //             "0%",
 //             "PKR 0",
 //             `PKR ${invoice.totalAmount.toLocaleString()}`,
 //             `PKR ${paidAmount.toLocaleString()}`,
 //             `PKR ${remainingAmount.toLocaleString()}`,
 //             invoice.status,
 //             invoice.createdAt
 //               ? new Date(invoice.createdAt).toLocaleString()
 //               : "N/A",
 //             invoice.payments?.[0]?.method || "N/A",
 //           ]);
 //         }
 //       });
 //       const csvContent = [headers, ...csvData]
 //         .map((row) => row.map((field) => `"${field}"`).join(","))
 //         .join("\n");
 //       const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
 //       const link = document.createElement("a");
 //       const url = URL.createObjectURL(blob);
 //       link.setAttribute("href", url);
 //       link.setAttribute(
 //         "download",
 //         `detailed_invoices_${new Date().toISOString().split("T")[0]}.csv`
 //       );
 //       link.style.visibility = "hidden";
 //       document.body.appendChild(link);
 //       link.click();
 //       document.body.removeChild(link);
 //       toast({
 //         title: "Success",
 //         description: "Detailed invoices exported successfully",
 //       });
 //     } catch (error) {
 //       console.error("[v0] Error exporting detailed Excel:", error);
 //       toast({
 //         title: "Error",
 //         description: "Failed to export detailed invoices",
 //         variant: "destructive",
 //       });
 //     }
 //   };
 //   const handleAddItem = () => {
 //     if (!selectedProductId) {
 //       toast({
 //         title: "Error",
 //         description: "Please select a product",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     if (!selectedQuantity || Number(selectedQuantity) < 1) {
 //       toast({
 //         title: "Error",
 //         description: "Please enter a valid quantity",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     const product = products.find((p) => p.id === selectedProductId);
 //     if (!product) {
 //       toast({
 //         title: "Error",
 //         description: "Product not found",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     const quantity = Number(selectedQuantity);
 //     if (product.quantity < quantity) {
 //       toast({
 //         title: "Error",
 //         description: `Insufficient stock. Available: ${product.quantity}`,
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     const sellPrice = product.sellPrice || product.price || 0;
 //     const newItem: InvoiceItem = {
 //       productId: product.id!,
 //       productName: product.name,
 //       quantity: quantity,
 //       price: sellPrice,
 //       total: sellPrice * quantity,
 //     };
 //     setItems([...items, newItem]);
 //     setSelectedProductId("");
 //     setSelectedQuantity("");
 //   };
 //   const handleEditAddItem = () => {
 //     if (!editSelectedProductId) {
 //       toast({
 //         title: "Error",
 //         description: "Please select a product",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     if (!editSelectedQuantity || Number(editSelectedQuantity) < 1) {
 //       toast({
 //         title: "Error",
 //         description: "Please enter a valid quantity",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     const product = products.find((p) => p.id === editSelectedProductId);
 //     if (!product) {
 //       toast({
 //         title: "Error",
 //         description: "Product not found",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     const quantity = Number(editSelectedQuantity);
 //     const existingItemIndex = editItems.findIndex(
 //       (item) => item.productId === editSelectedProductId
 //     );
 //     if (existingItemIndex >= 0) {
 //       const updatedItems = [...editItems];
 //       const newQuantity = updatedItems[existingItemIndex].quantity + quantity;
 //       if (product.quantity < newQuantity) {
 //         toast({
 //           title: "Error",
 //           description: `Insufficient stock. Available: ${product.quantity}`,
 //           variant: "destructive",
 //         });
 //         return;
 //       }
 //       updatedItems[existingItemIndex].quantity = newQuantity;
 //       updatedItems[existingItemIndex].total =
 //         updatedItems[existingItemIndex].price * newQuantity;
 //       setEditItems(updatedItems);
 //     } else {
 //       if (product.quantity < quantity) {
 //         toast({
 //           title: "Error",
 //           description: `Insufficient stock. Available: ${product.quantity}`,
 //           variant: "destructive",
 //         });
 //         return;
 //       }
 //       const sellPrice = product.sellPrice || product.price || 0;
 //       const newItem: InvoiceItem = {
 //         productId: product.id!,
 //         productName: product.name,
 //         quantity: quantity,
 //         price: sellPrice,
 //         total: sellPrice * quantity,
 //       };
 //       setEditItems([...editItems, newItem]);
 //     }
 //     setEditSelectedProductId("");
 //     setEditSelectedQuantity("");
 //   };
 //   const handleRemoveItem = (index: number) => {
 //     setItems(items.filter((_, i) => i !== index));
 //   };
 //   const handleEditRemoveItem = (index: number) => {
 //     setEditItems(editItems.filter((_, i) => i !== index));
 //   };
 //   const handleEditItemQuantity = (index: number, newQuantity: number) => {
 //     if (newQuantity < 1) return;
 //     const updatedItems = [...editItems];
 //     const product = products.find(
 //       (p) => p.id === updatedItems[index].productId
 //     );
 //     if (product && product.quantity < newQuantity) {
 //       toast({
 //         title: "Error",
 //         description: `Insufficient stock. Available: ${product.quantity}`,
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     updatedItems[index].quantity = newQuantity;
 //     updatedItems[index].total = updatedItems[index].price * newQuantity;
 //     setEditItems(updatedItems);
 //   };
 //   const subtotal = items.reduce((sum, item) => sum + item.total, 0);
 //   const discountAmount = (subtotal * discountPercent) / 100;
 //   const totalAmount = subtotal - discountAmount;
 //   const editSubtotal = editItems.reduce((sum, item) => sum + item.total, 0);
 //   const editDiscountAmount = (editSubtotal * editDiscountPercent) / 100;
 //   const editTotalAmount = editSubtotal - editDiscountAmount;
 //   // Stock restore function for invoice deletion
 //   const restoreProductStock = async (invoiceItems: InvoiceItem[]) => {
 //     if (!user) return;
 //     try {
 //       console.log(
 //         "[v0] Restoring stock for deleted invoice items:",
 //         invoiceItems
 //       );
 //       for (const item of invoiceItems) {
 //         const product = products.find((p) => p.id === item.productId);
 //         if (product) {
 //           const currentQuantity = product.quantity || 0;
 //           const newQuantity = currentQuantity + item.quantity;
 //           console.log(
 //             `[v0] Restoring stock for ${product.name}: ${currentQuantity} -> ${newQuantity}`
 //           );
 //           // Update product stock in Firebase
 //           await updateProduct(user.uid, item.productId, {
 //             ...product,
 //             quantity: newQuantity,
 //           });
 //         }
 //       }
 //       console.log("[v0] Stock restored successfully");
 //     } catch (error) {
 //       console.error("[v0] Error restoring product stock:", error);
 //       throw error;
 //     }
 //   };
 //   const handleSaveDraft = async () => {
 //     if (items.length === 0) {
 //       toast({
 //         title: "Error",
 //         description: "Add at least one item",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     if (!user) return;
 //     try {
 //       const invoiceNumber = `INV-${Date.now()}`;
 //       const customerId =
 //         selectedCustomerId === "walk-in" ? "" : selectedCustomerId;
 //       const selectedCustomer = customerId
 //         ? customers.find((c) => c.id === customerId)
 //         : null;
 //       // Create invoice - Firebase service will handle stock automatically
 //       await createInvoice(
 //         {
 //           invoiceNumber,
 //           items,
 //           totalAmount,
 //           discountPercent,
 //           status: "draft",
 //           userId: user.uid,
 //           customerId: customerId,
 //           customerName: selectedCustomer?.name || "",
 //           paidAmount: 0,
 //           remainingAmount: totalAmount,
 //           payments: [],
 //         },
 //         user.email || undefined
 //       );
 //       // Refresh data to get updated stock
 //       await fetchData();
 //       // Reset form
 //       setItems([]);
 //       setDiscountPercent(0);
 //       setSelectedCustomerId("");
 //       setSelectedProductId("");
 //       setSelectedQuantity("");
 //       setOpen(false);
 //       await Swal.fire({
 //         title: "Success!",
 //         text: "Invoice saved as draft successfully",
 //         icon: "success",
 //         confirmButtonColor: "#000000",
 //       });
 //     } catch (error) {
 //       console.error("[v0] Error creating draft invoice:", error);
 //       Swal.fire({
 //         title: "Error!",
 //         text:
 //           error instanceof Error
 //             ? error.message
 //             : "Failed to save draft invoice",
 //         icon: "error",
 //         confirmButtonColor: "#000000",
 //       });
 //     }
 //   };
 //   const handleCreateInvoice = async () => {
 //     if (items.length === 0) {
 //       toast({
 //         title: "Error",
 //         description: "Add at least one item",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     if (!user) return;
 //     try {
 //       const invoiceNumber = `INV-${Date.now()}`;
 //       const customerId =
 //         selectedCustomerId === "walk-in" ? "" : selectedCustomerId;
 //       const selectedCustomer = customerId
 //         ? customers.find((c) => c.id === customerId)
 //         : null;
 //       // Create invoice - Firebase service will handle stock automatically
 //       await createInvoice(
 //         {
 //           invoiceNumber,
 //           items,
 //           totalAmount,
 //           discountPercent,
 //           status: "paid",
 //           userId: user.uid,
 //           customerId: customerId,
 //           customerName: selectedCustomer?.name || "",
 //           paidAmount: totalAmount,
 //           remainingAmount: 0,
 //           payments: [
 //             {
 //               amount: totalAmount,
 //               method: "cash",
 //               date: new Date().toISOString(),
 //               note: "Full payment received",
 //             },
 //           ],
 //         },
 //         user.email || undefined
 //       );
 //       // Refresh data to get updated stock
 //       await fetchData();
 //       // Reset form
 //       setItems([]);
 //       setDiscountPercent(0);
 //       setSelectedCustomerId("");
 //       setSelectedProductId("");
 //       setSelectedQuantity("");
 //       setOpen(false);
 //       await Swal.fire({
 //         title: "Success!",
 //         text: "Invoice created successfully with full payment",
 //         icon: "success",
 //         confirmButtonColor: "#000000",
 //       });
 //     } catch (error) {
 //       console.error("[v0] Error creating invoice:", error);
 //       Swal.fire({
 //         title: "Error!",
 //         text:
 //           error instanceof Error ? error.message : "Failed to create invoice",
 //         icon: "error",
 //         confirmButtonColor: "#000000",
 //       });
 //     }
 //   };
 //   // Mark as Paid function
 //   const handleMarkAsPaid = async (invoice: Invoice) => {
 //     if (!user) return;
 //     const result = await Swal.fire({
 //       title: "Mark as Paid?",
 //       text: "This will update the invoice status to paid and record full payment.",
 //       icon: "warning",
 //       showCancelButton: true,
 //       confirmButtonColor: "#000000",
 //       cancelButtonColor: "#d33",
 //       confirmButtonText: "Yes, mark as paid!",
 //     });
 //     if (!result.isConfirmed) return;
 //     try {
 //       const updatedInvoiceData = {
 //         ...invoice,
 //         status: "paid",
 //         paidAmount: invoice.totalAmount,
 //         remainingAmount: 0,
 //         payments: [
 //           ...(invoice.payments || []),
 //           {
 //             amount: invoice.totalAmount - (invoice.paidAmount || 0),
 //             method: "cash",
 //             date: new Date().toISOString(),
 //             note: "Full payment received",
 //           },
 //         ],
 //       };
 //       const cleanInvoiceData = Object.fromEntries(
 //         Object.entries(updatedInvoiceData).filter(
 //           ([_, value]) => value !== undefined
 //         )
 //       );
 //       await updateInvoice(user.uid, invoice.id!, cleanInvoiceData);
 //       const updatedInvoices = await getInvoices(user.uid);
 //       setInvoices(updatedInvoices);
 //       await Swal.fire({
 //         title: "Success!",
 //         text: "Invoice marked as paid successfully",
 //         icon: "success",
 //         confirmButtonColor: "#000000",
 //       });
 //     } catch (error) {
 //       console.error("[v0] Error marking invoice as paid:", error);
 //       Swal.fire({
 //         title: "Error!",
 //         text:
 //           error instanceof Error
 //             ? error.message
 //             : "Failed to mark invoice as paid",
 //         icon: "error",
 //         confirmButtonColor: "#000000",
 //       });
 //     }
 //   };
 //   const handleEditSubmit = async () => {
 //     if (editItems.length === 0) {
 //       toast({
 //         title: "Error",
 //         description: "Add at least one item",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     if (!user || !editingInvoice) return;
 //     try {
 //       const customerId =
 //         editSelectedCustomerId === "walk-in" ? "" : editSelectedCustomerId;
 //       const selectedCustomer = customerId
 //         ? customers.find((c) => c.id === customerId)
 //         : null;
 //       const updatedInvoiceData = {
 //         ...editingInvoice,
 //         items: editItems,
 //         totalAmount: editTotalAmount,
 //         discountPercent: editDiscountPercent,
 //         customerId: customerId || "",
 //         customerName: selectedCustomer?.name || "",
 //         remainingAmount: editTotalAmount - (editingInvoice.paidAmount || 0),
 //       };
 //       const cleanInvoiceData = Object.fromEntries(
 //         Object.entries(updatedInvoiceData).filter(
 //           ([_, value]) => value !== undefined
 //         )
 //       );
 //       await updateInvoice(user.uid, editingInvoice.id!, cleanInvoiceData);
 //       const updatedInvoices = await getInvoices(user.uid);
 //       setInvoices(updatedInvoices);
 //       setEditOpen(false);
 //       setEditingInvoice(null);
 //       setEditItems([]);
 //       setEditDiscountPercent(0);
 //       setEditSelectedCustomerId("");
 //       setEditSelectedProductId("");
 //       setEditSelectedQuantity("");
 //       await Swal.fire({
 //         title: "Success!",
 //         text: "Invoice updated successfully",
 //         icon: "success",
 //         confirmButtonColor: "#000000",
 //       });
 //     } catch (error) {
 //       console.error("[v0] Error updating invoice:", error);
 //       Swal.fire({
 //         title: "Error!",
 //         text: "Failed to update invoice",
 //         icon: "error",
 //         confirmButtonColor: "#000000",
 //       });
 //     }
 //   };
 //   const handlePayment = async () => {
 //     if (!selectedInvoice || !paymentAmount || Number(paymentAmount) <= 0) {
 //       toast({
 //         title: "Error",
 //         description: "Please enter a valid payment amount",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     if (!user) return;
 //     const paymentValue = Number(paymentAmount);
 //     const currentPaid = selectedInvoice.paidAmount || 0;
 //     const remainingAmount =
 //       selectedInvoice.remainingAmount ||
 //       selectedInvoice.totalAmount - currentPaid;
 //     if (paymentValue > remainingAmount) {
 //       toast({
 //         title: "Error",
 //         description: `Payment amount cannot exceed remaining amount. Remaining: PKR ${remainingAmount.toLocaleString()}`,
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     try {
 //       const newPaidAmount = currentPaid + paymentValue;
 //       const newRemainingAmount = selectedInvoice.totalAmount - newPaidAmount;
 //       const newPayment = {
 //         amount: paymentValue,
 //         method: paymentMethod,
 //         date: new Date().toISOString(),
 //         note: `Payment via ${paymentMethod}`,
 //       };
 //       const updatedPayments = [...(selectedInvoice.payments || []), newPayment];
 //       let newStatus = selectedInvoice.status;
 //       if (newRemainingAmount <= 0) {
 //         newStatus = "paid";
 //       } else if (newPaidAmount > 0) {
 //         newStatus = "partial";
 //       }
 //       const updatedInvoiceData = {
 //         ...selectedInvoice,
 //         paidAmount: newPaidAmount,
 //         remainingAmount: newRemainingAmount,
 //         status: newStatus,
 //         payments: updatedPayments,
 //       };
 //       const cleanInvoiceData = Object.fromEntries(
 //         Object.entries(updatedInvoiceData).filter(
 //           ([_, value]) => value !== undefined
 //         )
 //       );
 //       await updateInvoice(user.uid, selectedInvoice.id!, cleanInvoiceData);
 //       const updatedInvoices = await getInvoices(user.uid);
 //       setInvoices(updatedInvoices);
 //       setPaymentOpen(false);
 //       setPaymentAmount("");
 //       setPaymentMethod("cash");
 //       await Swal.fire({
 //         title: "Success!",
 //         text: `Payment of PKR ${paymentValue.toLocaleString()} recorded successfully`,
 //         icon: "success",
 //         confirmButtonColor: "#000000",
 //       });
 //     } catch (error) {
 //       console.error("[v0] Error recording payment:", error);
 //       Swal.fire({
 //         title: "Error!",
 //         text: "Failed to record payment",
 //         icon: "error",
 //         confirmButtonColor: "#000000",
 //       });
 //     }
 //   };
 //   const handleEdit = (invoice: Invoice) => {
 //     setEditingInvoice(invoice);
 //     setEditItems([...invoice.items]);
 //     setEditDiscountPercent(invoice.discountPercent || 0);
 //     setEditSelectedCustomerId(invoice.customerId || "walk-in");
 //     setEditOpen(true);
 //   };
 //   // FIXED: Stock restoration on delete
 //   const handleDelete = async (invoiceId: string) => {
 //     if (!user) return;
 //     const result = await Swal.fire({
 //       title: "Are you sure?",
 //       text: "This will delete the invoice and restore product stock.",
 //       icon: "warning",
 //       showCancelButton: true,
 //       confirmButtonColor: "#000000",
 //       cancelButtonColor: "#d33",
 //       confirmButtonText: "Yes, delete it!",
 //     });
 //     if (!result.isConfirmed) return;
 //     try {
 //       const invoiceToDelete = invoices.find((inv) => inv.id === invoiceId);
 //       if (invoiceToDelete) {
 //         // Restore product stock when invoice is deleted
 //         await restoreProductStock(invoiceToDelete.items);
 //       }
 //       await deleteInvoice(user.uid, invoiceId);
 //       // Refresh data to get updated stock
 //       await fetchData();
 //       await Swal.fire({
 //         title: "Deleted!",
 //         text: "Invoice has been deleted and stock restored.",
 //         icon: "success",
 //         confirmButtonColor: "#000000",
 //       });
 //     } catch (error) {
 //       console.error("[v0] Error deleting invoice:", error);
 //       Swal.fire({
 //         title: "Error!",
 //         text: "Failed to delete invoice",
 //         icon: "error",
 //         confirmButtonColor: "#000000",
 //       });
 //     }
 //   };
 //   const openPaymentDialog = (invoice: Invoice) => {
 //     setSelectedInvoice(invoice);
 //     setPaymentAmount("");
 //     setPaymentMethod("cash");
 //     setPaymentOpen(true);
 //   };
 //   const getMobileModalClass = () => {
 //     return isMobile
 //       ? "fixed top-60 left-1/2 -translate-x-1/2 max-h-[80vh] overflow-y-auto rounded-xl"
 //       : "";
 //   };
 //   return (
 //     <div className="flex min-h-screen bg-gray-50">
 //       <Sidebar />
 //       <main className="flex-1 lg:ml-64 md:ml-64 md:pt-0 overflow-auto pt-16 lg:pt-0">
 //         <div className="p-4 lg:p-6 max-w-7xl mx-auto w-full">
 //           {/* Header Section */}
 //           <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
 //             <div className="w-full lg:w-auto">
 //               <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
 //                 Invoice Management
 //               </h1>
 //               <p className="text-gray-600 text-sm lg:text-base">
 //                 Create and manage customer invoices
 //               </p>
 //             </div>
 //             <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
 //               <Button
 //                 onClick={exportDetailedExcel}
 //                 variant="outline"
 //                 className="bg-white hover:bg-gray-50 text-gray-700 border-gray-300 w-full sm:w-auto justify-center"
 //                 size="sm"
 //               >
 //                 <Download className="w-4 h-4 mr-2" />
 //                 Export Excel
 //               </Button>
 //               <Dialog open={open} onOpenChange={setOpen}>
 //                 <DialogTrigger asChild>
 //                   <Button
 //                     className="bg-gray-900 hover:bg-gray-800 text-white w-full sm:w-auto justify-center"
 //                     size="sm"
 //                   >
 //                     <Plus className="w-4 h-4 mr-2" />
 //                     New Invoice
 //                   </Button>
 //                 </DialogTrigger>
 //                 <DialogContent
 //                   className={`bg-white border-gray-300 text-black w-full md:max-w-2xl ${getMobileModalClass()}`}
 //                 >
 //                   <DialogHeader className="border-b border-gray-200 pb-4">
 //                     <DialogTitle className="text-xl text-black">
 //                       Create New Invoice
 //                     </DialogTitle>
 //                   </DialogHeader>
 //                   <div className="space-y-4 mt-4">
 //                     <div className="space-y-2">
 //                       <label className="text-sm text-gray-700 mb-2 block">
 //                         Select Customer (Optional)
 //                       </label>
 //                       <Select
 //                         value={selectedCustomerId}
 //                         onValueChange={setSelectedCustomerId}
 //                       >
 //                         <SelectTrigger className="bg-white border-gray-300 text-black">
 //                           <SelectValue placeholder="Choose a customer" />
 //                         </SelectTrigger>
 //                         <SelectContent className="bg-white border-gray-300">
 //                           <SelectItem value="walk-in" className="text-black">
 //                             Walk-in Customer
 //                           </SelectItem>
 //                           {customers.length === 0 ? (
 //                             <SelectItem value="no-customers" disabled>
 //                               No customers available
 //                             </SelectItem>
 //                           ) : (
 //                             customers.map((customer) => (
 //                               <SelectItem
 //                                 key={customer.id}
 //                                 value={customer.id!}
 //                                 className="text-black"
 //                               >
 //                                 {customer.name}{" "}
 //                                 {customer.phone ? `(${customer.phone})` : ""}
 //                               </SelectItem>
 //                             ))
 //                           )}
 //                         </SelectContent>
 //                       </Select>
 //                     </div>
 //                     <div className="space-y-2">
 //                       <label className="text-sm text-gray-700 mb-2 block">
 //                         Select Product
 //                       </label>
 //                       <Select
 //                         value={selectedProductId}
 //                         onValueChange={setSelectedProductId}
 //                       >
 //                         <SelectTrigger className="bg-white border-gray-300 text-black">
 //                           <SelectValue placeholder="Choose a product" />
 //                         </SelectTrigger>
 //                         <SelectContent className="bg-white border-gray-300">
 //                           {products.length === 0 ? (
 //                             <SelectItem value="no-products" disabled>
 //                               No products available
 //                             </SelectItem>
 //                           ) : (
 //                             products
 //                               .filter((p) => p.quantity > 0)
 //                               .map((product) => (
 //                                 <SelectItem
 //                                   key={product.id}
 //                                   value={product.id!}
 //                                   className="text-black"
 //                                 >
 //                                   {product.name} (Stock: {product.quantity})
 //                                 </SelectItem>
 //                               ))
 //                           )}
 //                         </SelectContent>
 //                       </Select>
 //                     </div>
 //                     <div className="flex flex-col sm:flex-row gap-2">
 //                       <Input
 //                         type="number"
 //                         placeholder="Enter quantity"
 //                         value={selectedQuantity}
 //                         onChange={(e) => setSelectedQuantity(e.target.value)}
 //                         className="bg-white border-gray-300 text-black flex-1"
 //                         min="1"
 //                       />
 //                       <Button
 //                         onClick={handleAddItem}
 //                         className="bg-black hover:bg-gray-800 text-white sm:w-auto justify-center"
 //                       >
 //                         Add Item
 //                       </Button>
 //                     </div>
 //                     {items.length > 0 && (
 //                       <>
 //                         <div className="border border-gray-200 rounded-lg overflow-hidden">
 //                           <div className="overflow-x-auto">
 //                             <Table>
 //                               <TableHeader className="bg-gray-100">
 //                                 <TableRow>
 //                                   <TableHead className="text-black font-medium text-xs">
 //                                     Product
 //                                   </TableHead>
 //                                   <TableHead className="text-black font-medium text-xs w-20">
 //                                     Qty
 //                                   </TableHead>
 //                                   <TableHead className="text-black font-medium text-xs hidden xs:table-cell">
 //                                     Price
 //                                   </TableHead>
 //                                   <TableHead className="text-black font-medium text-xs">
 //                                     Total
 //                                   </TableHead>
 //                                   <TableHead className="text-black font-medium text-xs w-16">
 //                                     Action
 //                                   </TableHead>
 //                                 </TableRow>
 //                               </TableHeader>
 //                               <TableBody>
 //                                 {items.map((item, idx) => (
 //                                   <TableRow
 //                                     key={idx}
 //                                     className="border-t border-gray-100"
 //                                   >
 //                                     <TableCell className="text-black text-sm py-2">
 //                                       <div
 //                                         className="max-w-[120px] truncate"
 //                                         title={item.productName}
 //                                       >
 //                                         {item.productName}
 //                                       </div>
 //                                     </TableCell>
 //                                     <TableCell className="text-black text-sm py-2">
 //                                       {item.quantity}
 //                                     </TableCell>
 //                                     <TableCell className="text-black text-sm py-2 hidden xs:table-cell">
 //                                       PKR {item.price.toLocaleString()}
 //                                     </TableCell>
 //                                     <TableCell className="text-black font-semibold text-sm py-2">
 //                                       PKR {item.total.toLocaleString()}
 //                                     </TableCell>
 //                                     <TableCell className="py-2">
 //                                       <Button
 //                                         size="sm"
 //                                         variant="destructive"
 //                                         onClick={() => handleRemoveItem(idx)}
 //                                         className="bg-red-100 hover:bg-red-200 border-0 text-red-700 h-7 w-7 p-0"
 //                                       >
 //                                         ×
 //                                       </Button>
 //                                     </TableCell>
 //                                   </TableRow>
 //                                 ))}
 //                               </TableBody>
 //                             </Table>
 //                           </div>
 //                         </div>
 //                         <div className="space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
 //                           <div className="flex justify-between text-black text-sm">
 //                             <span>Subtotal:</span>
 //                             <span className="font-semibold">
 //                               PKR {subtotal.toLocaleString()}
 //                             </span>
 //                           </div>
 //                           <div>
 //                             <label className="text-sm text-gray-700 mb-2 block">
 //                               Discount (%)
 //                             </label>
 //                             <Input
 //                               type="number"
 //                               value={discountPercent}
 //                               onChange={(e) =>
 //                                 setDiscountPercent(
 //                                   Math.max(0, Number(e.target.value))
 //                                 )
 //                               }
 //                               className="bg-white border-gray-300 text-black"
 //                               min="0"
 //                               max="100"
 //                             />
 //                             <p className="text-xs text-gray-600 mt-1">
 //                               Discount: - PKR {discountAmount.toLocaleString()}
 //                             </p>
 //                           </div>
 //                           <div className="flex justify-between text-lg font-bold text-black pt-3 border-t border-gray-300">
 //                             <span>Total:</span>
 //                             <span>PKR {totalAmount.toLocaleString()}</span>
 //                           </div>
 //                         </div>
 //                         <div className="flex flex-col sm:flex-row gap-2">
 //                           <Button
 //                             onClick={handleSaveDraft}
 //                             className="flex-1 bg-gray-600 hover:bg-gray-700 text-white"
 //                             size="sm"
 //                           >
 //                             Save as Draft
 //                           </Button>
 //                           <Button
 //                             onClick={handleCreateInvoice}
 //                             className="flex-1 bg-black hover:bg-gray-800 text-white"
 //                             size="sm"
 //                           >
 //                             <Save className="w-4 h-4 mr-2" />
 //                             Create Invoice
 //                           </Button>
 //                         </div>
 //                       </>
 //                     )}
 //                     {items.length === 0 && (
 //                       <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">
 //                         <p className="text-gray-500 text-sm">
 //                           Add items to create invoice
 //                         </p>
 //                       </div>
 //                     )}
 //                   </div>
 //                 </DialogContent>
 //               </Dialog>
 //             </div>
 //           </div>
 //           {/* Search and Sort Section */}
 //           <div className="flex flex-col lg:flex-row gap-4 mb-6">
 //             <div className="flex-1">
 //               <div className="relative max-w-md">
 //                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
 //                 <Input
 //                   placeholder="Search invoices by number, customer or status..."
 //                   value={searchTerm}
 //                   onChange={(e) => setSearchTerm(e.target.value)}
 //                   className="pl-10 bg-white border-gray-300 text-gray-900 placeholder-gray-500"
 //                 />
 //               </div>
 //             </div>
 //             <div className="flex gap-2">
 //               <Select
 //                 value={sortField}
 //                 onValueChange={(value: "date" | "total" | "status") =>
 //                   handleSort(value)
 //                 }
 //               >
 //                 <SelectTrigger className="bg-white border-gray-300 text-gray-900 w-40">
 //                   <SelectValue placeholder="Sort by" />
 //                 </SelectTrigger>
 //                 <SelectContent className="bg-white border-gray-300">
 //                   <SelectItem value="date" className="text-gray-900">
 //                     Date
 //                   </SelectItem>
 //                   <SelectItem value="total" className="text-gray-900">
 //                     Total Amount
 //                   </SelectItem>
 //                   <SelectItem value="status" className="text-gray-900">
 //                     Status
 //                   </SelectItem>
 //                 </SelectContent>
 //               </Select>
 //               <Button
 //                 variant="outline"
 //                 onClick={() =>
 //                   setSortDirection(sortDirection === "asc" ? "desc" : "asc")
 //                 }
 //                 className="bg-white border-gray-300 text-gray-900"
 //               >
 //                 <ArrowUpDown className="w-4 h-4" />
 //                 {sortDirection === "asc" ? "Asc" : "Desc"}
 //               </Button>
 //             </div>
 //           </div>
 //           {/* Invoices Table */}
 //           {loading ? (
 //             <Card className="bg-white border-gray-200">
 //               <CardContent className="flex justify-center items-center py-12">
 //                 <div className="text-gray-600">Loading invoices...</div>
 //               </CardContent>
 //             </Card>
 //           ) : filteredInvoices.length === 0 ? (
 //             <Card className="bg-white border-gray-200">
 //               <CardContent className="text-center py-12">
 //                 <p className="text-gray-500 mb-4">
 //                   {searchTerm
 //                     ? "No invoices found matching your search"
 //                     : "No invoices yet"}
 //                 </p>
 //                 <p className="text-gray-400 text-sm">
 //                   {searchTerm
 //                     ? "Try adjusting your search terms"
 //                     : "Create your first invoice to get started"}
 //                 </p>
 //               </CardContent>
 //             </Card>
 //           ) : (
 //             <Card className="bg-white border-gray-200 overflow-hidden">
 //               <div className="overflow-x-auto">
 //                 <Table>
 //                   <TableHeader className="bg-gray-50 border-b border-gray-200">
 //                     <TableRow>
 //                       <TableHead className="text-gray-700 font-semibold text-xs py-3 w-[120px]">
 //                         Invoice #
 //                       </TableHead>
 //                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden sm:table-cell">
 //                         Customer
 //                       </TableHead>
 //                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden xs:table-cell w-16">
 //                         Items
 //                       </TableHead>
 //                       <TableHead className="text-gray-700 font-semibold text-xs py-3 w-24">
 //                         Total
 //                       </TableHead>
 //                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden md:table-cell w-24">
 //                         Paid
 //                       </TableHead>
 //                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden lg:table-cell w-28">
 //                         Remaining
 //                       </TableHead>
 //                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden xl:table-cell w-20">
 //                         Discount
 //                       </TableHead>
 //                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden md:table-cell w-24">
 //                         Status
 //                       </TableHead>
 //                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden xl:table-cell w-40">
 //                         Date
 //                       </TableHead>
 //                       <TableHead className="text-gray-700 font-semibold text-xs py-3 w-32">
 //                         Actions
 //                       </TableHead>
 //                     </TableRow>
 //                   </TableHeader>
 //                   <TableBody>
 //                     {filteredInvoices.map((invoice) => {
 //                       const subtotal = invoice.items.reduce(
 //                         (sum, item) => sum + item.total,
 //                         0
 //                       );
 //                       const paidAmount = invoice.paidAmount || 0;
 //                       const remainingAmount =
 //                         invoice.remainingAmount ||
 //                         invoice.totalAmount - paidAmount;
 //                       return (
 //                         <TableRow
 //                           key={invoice.id}
 //                           className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
 //                         >
 //                           <TableCell className="py-3">
 //                             <div className="text-gray-900 font-medium text-sm">
 //                               {invoice.invoiceNumber}
 //                             </div>
 //                           </TableCell>
 //                           <TableCell className="py-3 hidden sm:table-cell">
 //                             <div
 //                               className="text-gray-700 text-sm max-w-[120px] truncate"
 //                               title={invoice.customerName || "Walk-in"}
 //                             >
 //                               {invoice.customerName || "Walk-in"}
 //                             </div>
 //                           </TableCell>
 //                           <TableCell className="py-3 hidden xs:table-cell">
 //                             <span className="text-gray-700 text-sm bg-gray-100 px-2 py-1 rounded-full">
 //                               {invoice.items.length}
 //                             </span>
 //                           </TableCell>
 //                           <TableCell className="py-3">
 //                             <span className="text-gray-900 font-semibold text-sm">
 //                               PKR {invoice.totalAmount.toLocaleString()}
 //                             </span>
 //                           </TableCell>
 //                           <TableCell className="py-3 hidden md:table-cell">
 //                             <span className="text-green-600 font-semibold text-sm">
 //                               PKR {paidAmount.toLocaleString()}
 //                             </span>
 //                           </TableCell>
 //                           <TableCell className="py-3 hidden lg:table-cell">
 //                             <span className="text-red-600 font-semibold text-sm">
 //                               PKR {remainingAmount.toLocaleString()}
 //                             </span>
 //                           </TableCell>
 //                           <TableCell className="py-3 hidden xl:table-cell">
 //                             <span className="text-gray-700 text-sm">
 //                               {invoice.discountPercent || 0}%
 //                             </span>
 //                           </TableCell>
 //                           <TableCell className="py-3 hidden md:table-cell">
 //                             <span
 //                               className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
 //                                 invoice.status === "paid"
 //                                   ? "bg-green-100 text-green-800"
 //                                   : invoice.status === "partial"
 //                                   ? "bg-blue-100 text-blue-800"
 //                                   : invoice.status === "sent"
 //                                   ? "bg-yellow-100 text-yellow-800"
 //                                   : "bg-gray-100 text-gray-800"
 //                               }`}
 //                             >
 //                               {invoice.status}
 //                             </span>
 //                           </TableCell>
 //                           <TableCell className="py-3 hidden xl:table-cell">
 //                             <span className="text-gray-600 text-xs">
 //                               {invoice.createdAt
 //                                 ? new Date(
 //                                     invoice.createdAt
 //                                   ).toLocaleDateString()
 //                                 : "N/A"}
 //                             </span>
 //                           </TableCell>
 //                           <TableCell className="py-3">
 //                             <div className="flex items-center gap-1">
 //                               <Button
 //                                 size="sm"
 //                                 variant="ghost"
 //                                 onClick={() => handleEdit(invoice)}
 //                                 className="h-8 w-8 p-0 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
 //                                 title="Edit"
 //                               >
 //                                 <Edit className="w-4 h-4" />
 //                               </Button>
 //                               {invoice.status !== "paid" && (
 //                                 <>
 //                                   <Button
 //                                     size="sm"
 //                                     variant="ghost"
 //                                     onClick={() => openPaymentDialog(invoice)}
 //                                     className="h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50"
 //                                     title="Add Payment"
 //                                   >
 //                                     <DollarSign className="w-4 h-4" />
 //                                   </Button>
 //                                   {invoice.remainingAmount > 0 && (
 //                                     <Button
 //                                       size="sm"
 //                                       variant="ghost"
 //                                       onClick={() => handleMarkAsPaid(invoice)}
 //                                       className="h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50"
 //                                       title="Mark as Paid"
 //                                     >
 //                                       <CheckCircle className="w-4 h-4" />
 //                                     </Button>
 //                                   )}
 //                                 </>
 //                               )}
 //                               <Button
 //                                 size="sm"
 //                                 variant="ghost"
 //                                 onClick={() => {
 //                                   setSelectedInvoice(invoice);
 //                                   setPrintOpen(true);
 //                                 }}
 //                                 className="h-8 w-8 p-0 text-gray-600 hover:text-blue-600 hover:bg-blue-50"
 //                                 title="Print"
 //                               >
 //                                 <Printer className="w-4 h-4" />
 //                               </Button>
 //                               <Button
 //                                 size="sm"
 //                                 variant="ghost"
 //                                 onClick={() => handleDelete(invoice.id!)}
 //                                 className="h-8 w-8 p-0 text-gray-600 hover:text-red-600 hover:bg-red-50"
 //                                 title="Delete"
 //                               >
 //                                 <Trash2 className="w-4 h-4" />
 //                               </Button>
 //                             </div>
 //                           </TableCell>
 //                         </TableRow>
 //                       );
 //                     })}
 //                   </TableBody>
 //                 </Table>
 //               </div>
 //             </Card>
 //           )}
 //           {/* Edit Invoice Dialog */}
 //           <Dialog open={editOpen} onOpenChange={setEditOpen}>
 //             {/* <DialogContent className={`bg-white border-gray-300 text-black w-full md:max-w-2xl  ${getMobileModalClass()}`}> */}
 //             <DialogContent
 //               className={`
 //     bg-white border-gray-300 text-black w-full md:max-w-2xl
 //     md:max-h-[80vh]       /* PC: Height limit */
 //     md:overflow-y-auto    /* PC: Content scroll instead of cutting */
 //     ${getMobileModalClass()}
 //   `}
 //             >
 //               {/* <DialogContent
 //               className={`bg-white border-gray-300 text-black w-full md:max-w-2xl
 //   ${
 //     isMobile
 //       ? "fixed top-28 left-1/2 -translate-x-1/2 max-h-[85vh] overflow-y-auto rounded-xl shadow-lg"
 //       : ""
 //   }`}
 //             > */}
 //               <DialogHeader className="border-b border-gray-200 pb-4">
 //                 <DialogTitle className="text-xl text-black">
 //                   Edit Invoice
 //                 </DialogTitle>
 //               </DialogHeader>
 //               <div className="space-y-4 mt-4">
 //                 <div className="space-y-2">
 //                   <label className="text-sm text-gray-700 mb-2 block">
 //                     Select Customer (Optional)
 //                   </label>
 //                   <Select
 //                     value={editSelectedCustomerId}
 //                     onValueChange={setEditSelectedCustomerId}
 //                   >
 //                     <SelectTrigger className="bg-white border-gray-300 text-black">
 //                       <SelectValue placeholder="Choose a customer" />
 //                     </SelectTrigger>
 //                     <SelectContent className="bg-white border-gray-300">
 //                       <SelectItem value="walk-in" className="text-black">
 //                         Walk-in Customer
 //                       </SelectItem>
 //                       {customers.length === 0 ? (
 //                         <SelectItem value="no-customers" disabled>
 //                           No customers available
 //                         </SelectItem>
 //                       ) : (
 //                         customers.map((customer) => (
 //                           <SelectItem
 //                             key={customer.id}
 //                             value={customer.id!}
 //                             className="text-black"
 //                           >
 //                             {customer.name}{" "}
 //                             {customer.phone ? `(${customer.phone})` : ""}
 //                           </SelectItem>
 //                         ))
 //                       )}
 //                     </SelectContent>
 //                   </Select>
 //                 </div>
 //                 <div className="space-y-2">
 //                   <label className="text-sm text-gray-700 mb-2 block">
 //                     Select Product
 //                   </label>
 //                   <Select
 //                     value={editSelectedProductId}
 //                     onValueChange={setEditSelectedProductId}
 //                   >
 //                     <SelectTrigger className="bg-white border-gray-300 text-black">
 //                       <SelectValue placeholder="Choose a product" />
 //                     </SelectTrigger>
 //                     <SelectContent className="bg-white border-gray-300">
 //                       {products.length === 0 ? (
 //                         <SelectItem value="no-products" disabled>
 //                           No products available
 //                         </SelectItem>
 //                       ) : (
 //                         products
 //                           .filter((p) => p.quantity > 0)
 //                           .map((product) => (
 //                             <SelectItem
 //                               key={product.id}
 //                               value={product.id!}
 //                               className="text-black"
 //                             >
 //                               {product.name} (Stock: {product.quantity})
 //                             </SelectItem>
 //                           ))
 //                       )}
 //                     </SelectContent>
 //                   </Select>
 //                 </div>
 //                 <div className="flex flex-col sm:flex-row gap-2">
 //                   <Input
 //                     type="number"
 //                     placeholder="Enter quantity"
 //                     value={editSelectedQuantity}
 //                     onChange={(e) => setEditSelectedQuantity(e.target.value)}
 //                     className="bg-white border-gray-300 text-black flex-1"
 //                     min="1"
 //                   />
 //                   <Button
 //                     onClick={handleEditAddItem}
 //                     className="bg-black hover:bg-gray-800 text-white sm:w-auto justify-center"
 //                   >
 //                     Add Item
 //                   </Button>
 //                 </div>
 //                 {editItems.length > 0 && (
 //                   <>
 //                     <div className="border border-gray-200 rounded-lg overflow-hidden">
 //                       <div className="overflow-x-auto">
 //                         <Table>
 //                           <TableHeader className="bg-gray-100">
 //                             <TableRow>
 //                               <TableHead className="text-black font-medium text-xs">
 //                                 Product
 //                               </TableHead>
 //                               <TableHead className="text-black font-medium text-xs w-24">
 //                                 Qty
 //                               </TableHead>
 //                               <TableHead className="text-black font-medium text-xs hidden xs:table-cell">
 //                                 Price
 //                               </TableHead>
 //                               <TableHead className="text-black font-medium text-xs">
 //                                 Total
 //                               </TableHead>
 //                               <TableHead className="text-black font-medium text-xs w-16">
 //                                 Action
 //                               </TableHead>
 //                             </TableRow>
 //                           </TableHeader>
 //                           <TableBody>
 //                             {editItems.map((item, idx) => (
 //                               <TableRow
 //                                 key={idx}
 //                                 className="border-t border-gray-100"
 //                               >
 //                                 <TableCell className="text-black text-sm py-2">
 //                                   <div
 //                                     className="max-w-[120px] truncate"
 //                                     title={item.productName}
 //                                   >
 //                                     {item.productName}
 //                                   </div>
 //                                 </TableCell>
 //                                 <TableCell className="text-black text-sm py-2">
 //                                   <Input
 //                                     type="number"
 //                                     value={item.quantity}
 //                                     onChange={(e) =>
 //                                       handleEditItemQuantity(
 //                                         idx,
 //                                         Math.max(1, Number(e.target.value))
 //                                       )
 //                                     }
 //                                     className="w-20 bg-white border-gray-300 text-black text-xs h-7"
 //                                     min={1}
 //                                   />
 //                                 </TableCell>
 //                                 <TableCell className="text-black text-sm py-2 hidden xs:table-cell">
 //                                   PKR {item.price.toLocaleString()}
 //                                 </TableCell>
 //                                 <TableCell className="text-black font-semibold text-sm py-2">
 //                                   PKR {item.total.toLocaleString()}
 //                                 </TableCell>
 //                                 <TableCell className="py-2">
 //                                   <Button
 //                                     size="sm"
 //                                     variant="destructive"
 //                                     onClick={() => handleEditRemoveItem(idx)}
 //                                     className="bg-red-100 hover:bg-red-200 border-0 text-red-700 h-7 w-7 p-0"
 //                                   >
 //                                     ×
 //                                   </Button>
 //                                 </TableCell>
 //                               </TableRow>
 //                             ))}
 //                           </TableBody>
 //                         </Table>
 //                       </div>
 //                     </div>
 //                     <div className="space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
 //                       <div className="flex justify-between text-black text-sm">
 //                         <span>Subtotal:</span>
 //                         <span className="font-semibold">
 //                           PKR {editSubtotal.toLocaleString()}
 //                         </span>
 //                       </div>
 //                       <div>
 //                         <label className="text-sm text-gray-700 mb-2 block">
 //                           Discount (%)
 //                         </label>
 //                         <Input
 //                           type="number"
 //                           value={editDiscountPercent}
 //                           onChange={(e) =>
 //                             setEditDiscountPercent(
 //                               Math.max(0, Number(e.target.value))
 //                             )
 //                           }
 //                           className="bg-white border-gray-300 text-black"
 //                           min="0"
 //                           max="100"
 //                         />
 //                         <p className="text-xs text-gray-600 mt-1">
 //                           Discount: - PKR {editDiscountAmount.toLocaleString()}
 //                         </p>
 //                       </div>
 //                       <div className="flex justify-between text-lg font-bold text-black pt-3 border-t border-gray-300">
 //                         <span>Total:</span>
 //                         <span>PKR {editTotalAmount.toLocaleString()}</span>
 //                       </div>
 //                     </div>
 //                   </>
 //                 )}
 //                 <Button
 //                   onClick={handleEditSubmit}
 //                   className="w-full bg-black hover:bg-gray-800 text-white"
 //                   disabled={editItems.length === 0}
 //                 >
 //                   Update Invoice
 //                 </Button>
 //               </div>
 //             </DialogContent>
 //           </Dialog>
 //           {/* Payment Dialog */}
 //           <Dialog open={paymentOpen} onOpenChange={setPaymentOpen}>
 //             <DialogContent
 //               className={`bg-white border-gray-300 text-black w-full md:max-w-md ${getMobileModalClass()}`}
 //             >
 //               <DialogHeader className="border-b border-gray-200 pb-4">
 //                 <DialogTitle className="text-xl text-black">
 //                   Record Payment
 //                 </DialogTitle>
 //               </DialogHeader>
 //               {selectedInvoice && (
 //                 <div className="space-y-4 mt-4">
 //                   <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-2">
 //                     <p className="text-sm text-black">
 //                       <span className="font-semibold">Invoice:</span>{" "}
 //                       {selectedInvoice.invoiceNumber}
 //                     </p>
 //                     <p className="text-sm text-black">
 //                       <span className="font-semibold">Customer:</span>{" "}
 //                       {selectedInvoice.customerName || "Walk-in"}
 //                     </p>
 //                     <p className="text-sm text-black">
 //                       <span className="font-semibold">Total Amount:</span> PKR{" "}
 //                       {selectedInvoice.totalAmount.toLocaleString()}
 //                     </p>
 //                     <p className="text-sm text-black">
 //                       <span className="font-semibold">Paid Amount:</span> PKR{" "}
 //                       {(selectedInvoice.paidAmount || 0).toLocaleString()}
 //                     </p>
 //                     <p className="text-sm text-black">
 //                       <span className="font-semibold">Remaining:</span> PKR{" "}
 //                       {(
 //                         selectedInvoice.remainingAmount ||
 //                         selectedInvoice.totalAmount -
 //                           (selectedInvoice.paidAmount || 0)
 //                       ).toLocaleString()}
 //                     </p>
 //                   </div>
 //                   <div>
 //                     <label className="text-sm text-gray-700 mb-2 block">
 //                       Payment Amount (PKR)
 //                     </label>
 //                     <Input
 //                       type="number"
 //                       placeholder="0"
 //                       value={paymentAmount}
 //                       onChange={(e) => setPaymentAmount(e.target.value)}
 //                       className="bg-white border-gray-300 text-black"
 //                       min="0"
 //                       max={
 //                         selectedInvoice.remainingAmount ||
 //                         selectedInvoice.totalAmount -
 //                           (selectedInvoice.paidAmount || 0)
 //                       }
 //                     />
 //                     <p className="text-xs text-gray-500 mt-1">
 //                       Maximum allowed: PKR{" "}
 //                       {(
 //                         selectedInvoice.remainingAmount ||
 //                         selectedInvoice.totalAmount -
 //                           (selectedInvoice.paidAmount || 0)
 //                       ).toLocaleString()}
 //                     </p>
 //                   </div>
 //                   <div>
 //                     <label className="text-sm text-gray-700 mb-2 block">
 //                       Payment Method
 //                     </label>
 //                     <Select
 //                       value={paymentMethod}
 //                       onValueChange={(value: "cash" | "card" | "bank") =>
 //                         setPaymentMethod(value)
 //                       }
 //                     >
 //                       <SelectTrigger className="bg-white border-gray-300 text-black">
 //                         <SelectValue placeholder="Select payment method" />
 //                       </SelectTrigger>
 //                       <SelectContent className="bg-white border-gray-300">
 //                         <SelectItem value="cash" className="text-black">
 //                           Cash
 //                         </SelectItem>
 //                         <SelectItem value="card" className="text-black">
 //                           Card
 //                         </SelectItem>
 //                         <SelectItem value="bank" className="text-black">
 //                           Bank Transfer
 //                         </SelectItem>
 //                       </SelectContent>
 //                     </Select>
 //                   </div>
 //                   <Button
 //                     onClick={handlePayment}
 //                     className="w-full bg-black hover:bg-gray-800 text-white"
 //                   >
 //                     Record Payment
 //                   </Button>
 //                 </div>
 //               )}
 //             </DialogContent>
 //           </Dialog>
 //           {/* Print Invoice Dialog */}
 //           {/* <Dialog open={printOpen} onOpenChange={setPrintOpen}>
 //             <DialogContent
 //               className={`bg-white border-gray-300 text-black w-full max-w-4xl p-0 ${
 //                 isMobile
 //                   ? "fixed top-89 left-1/2 -translate-x-1/2 max-h-[85vh] overflow-y-auto rounded-xl shadow-lg w-[95vw]"
 //                   : ""
 //               }`}
 //             >
 //               <DialogHeader className="sr-only">
 //                 <DialogTitle>Print Invoice</DialogTitle>
 //               </DialogHeader>
 //               {selectedInvoice && (
 //                 <div className="p-4 lg:p-8 bg-white text-black print:p-0 min-w-0 overflow-x-auto">
 //                   <div className="min-w-[600px]">
 //                     <div className="mb-6 lg:mb-8 pb-4 lg:pb-6 border-b-2 border-gray-300">
 //                       <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
 //                         <div>
 //                           <h1 className="text-2xl lg:text-3xl font-bold text-black">
 //                             INVOICE
 //                           </h1>
 //                           <p className="text-gray-600 mt-2 text-sm lg:text-base">
 //                             Professional Invoice Billing
 //                           </p>
 //                         </div>
 //                         <div className="text-left lg:text-right">
 //                           <div className="border-2 border-blue-600 rounded-lg p-3 text-center">
 //                             <p className="text-base lg:text-lg font-bold text-blue-600">
 //                               {storeProfile?.storeName || "Store Name"}
 //                             </p>
 //                             <p className="text-sm text-blue-600">
 //                               {storeProfile?.phone || "0300-0000000"}
 //                             </p>
 //                           </div>
 //                         </div>
 //                       </div>
 //                     </div>
 //                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8">
 //                       <div>
 //                         <h3 className="font-bold text-base lg:text-lg mb-2 text-black">
 //                           Invoice Details
 //                         </h3>
 //                         <p className="text-xs lg:text-sm text-gray-700">
 //                           <span className="font-semibold">Invoice #:</span>{" "}
 //                           {selectedInvoice.invoiceNumber}
 //                         </p>
 //                         <p className="text-xs lg:text-sm text-gray-700">
 //                           <span className="font-semibold">Date:</span>{" "}
 //                           {selectedInvoice.createdAt
 //                             ? new Date(
 //                                 selectedInvoice.createdAt
 //                               ).toLocaleDateString()
 //                             : "N/A"}
 //                         </p>
 //                         <p className="text-xs lg:text-sm text-gray-700">
 //                           <span className="font-semibold">Time:</span>{" "}
 //                           {selectedInvoice.createdAt
 //                             ? new Date(
 //                                 selectedInvoice.createdAt
 //                               ).toLocaleTimeString()
 //                             : "N/A"}
 //                         </p>
 //                         <p className="text-xs lg:text-sm text-gray-700">
 //                           <span className="font-semibold">Customer:</span>{" "}
 //                           {selectedInvoice.customerName || "Walk-in Customer"}
 //                         </p>
 //                         <p className="text-xs lg:text-sm text-gray-700">
 //                           <span className="font-semibold">Status:</span>{" "}
 //                           {selectedInvoice.status.toUpperCase()}
 //                         </p>
 //                       </div>
 //                       <div className="text-left lg:text-right">
 //                         <h3 className="font-bold text-base lg:text-lg mb-2 text-black">
 //                           {storeProfile?.storeName || "Store Name"}
 //                         </h3>
 //                         <p className="text-xs lg:text-sm text-gray-600">
 //                           Premium Business Suite
 //                         </p>
 //                         <p className="text-xs lg:text-sm text-gray-600 mt-4">
 //                           Generated on {new Date().toLocaleDateString()}
 //                         </p>
 //                       </div>
 //                     </div>
 //                     <div className="overflow-x-auto">
 //                       <table className="w-full mb-6 lg:mb-8 border-collapse text-sm lg:text-base min-w-full">
 //                         <thead>
 //                           <tr className="bg-black text-white">
 //                             <th className="text-left p-2 lg:p-3 font-bold text-sm">
 //                               Product Name
 //                             </th>
 //                             <th className="text-center p-2 lg:p-3 font-bold text-sm">
 //                               Quantity
 //                             </th>
 //                             <th className="text-right p-2 lg:p-3 font-bold text-sm hidden sm:table-cell">
 //                               Unit Price
 //                             </th>
 //                             <th className="text-right p-2 lg:p-3 font-bold text-sm">
 //                               Total
 //                             </th>
 //                           </tr>
 //                         </thead>
 //                         <tbody>
 //                           {selectedInvoice.items.map((item, idx) => (
 //                             <tr
 //                               key={idx}
 //                               className="border-b border-gray-300 hover:bg-gray-50"
 //                             >
 //                               <td className="p-2 lg:p-3 text-black text-sm">
 //                                 {item.productName}
 //                               </td>
 //                               <td className="p-2 lg:p-3 text-center text-black font-semibold text-sm">
 //                                 {item.quantity}
 //                               </td>
 //                               <td className="p-2 lg:p-3 text-right text-black hidden sm:table-cell text-sm">
 //                                 PKR {item.price.toLocaleString()}
 //                               </td>
 //                               <td className="p-2 lg:p-3 text-right text-black font-bold text-sm">
 //                                 PKR {item.total.toLocaleString()}
 //                               </td>
 //                             </tr>
 //                           ))}
 //                         </tbody>
 //                       </table>
 //                     </div>
 //                     <div className="flex justify-end mb-6 lg:mb-8">
 //                       <div className="w-full lg:w-96">
 //                         <div className="flex justify-between py-2 border-t-2 border-gray-300">
 //                           <span className="font-semibold text-gray-700 text-sm">
 //                             Subtotal:
 //                           </span>
 //                           <span className="text-black text-sm">
 //                             PKR{" "}
 //                             {selectedInvoice.items
 //                               .reduce((sum, item) => sum + item.total, 0)
 //                               .toLocaleString()}
 //                           </span>
 //                         </div>
 //                         {(selectedInvoice.discountPercent || 0) > 0 && (
 //                           <div className="flex justify-between py-2 text-red-600 text-sm">
 //                             <span className="font-semibold">
 //                               Discount ({selectedInvoice.discountPercent}%):
 //                             </span>
 //                             <span>
 //                               - PKR{" "}
 //                               {(
 //                                 (selectedInvoice.items.reduce(
 //                                   (sum, item) => sum + item.total,
 //                                   0
 //                                 ) *
 //                                   selectedInvoice.discountPercent!) /
 //                                 100
 //                               ).toLocaleString()}
 //                             </span>
 //                           </div>
 //                         )}
 //                         <div className="flex justify-between py-3 text-base lg:text-lg font-bold bg-gray-100 px-3 rounded border-b-2 border-gray-300">
 //                           <span className="text-black">Total Amount:</span>
 //                           <span className="text-black">
 //                             PKR {selectedInvoice.totalAmount.toLocaleString()}
 //                           </span>
 //                         </div>
 //                         {(selectedInvoice.paidAmount || 0) > 0 && (
 //                           <>
 //                             <div className="flex justify-between py-2 text-green-600 border-t border-gray-300 text-sm">
 //                               <span className="font-semibold">
 //                                 Paid Amount:
 //                               </span>
 //                               <span>
 //                                 PKR{" "}
 //                                 {(
 //                                   selectedInvoice.paidAmount || 0
 //                                 ).toLocaleString()}
 //                               </span>
 //                             </div>
 //                             <div className="flex justify-between py-2 text-red-600 text-sm">
 //                               <span className="font-semibold">
 //                                 Remaining Amount:
 //                               </span>
 //                               <span>
 //                                 PKR{" "}
 //                                 {(
 //                                   selectedInvoice.remainingAmount ||
 //                                   selectedInvoice.totalAmount -
 //                                     (selectedInvoice.paidAmount || 0)
 //                                 ).toLocaleString()}
 //                               </span>
 //                             </div>
 //                           </>
 //                         )}
 //                       </div>
 //                     </div>
 //                     <div className="flex justify-center my-6 lg:my-8">
 //                       <div className="border-2 border-blue-600 px-4 lg:px-6 py-3 lg:py-4 text-center">
 //                         <p className="text-base lg:text-lg font-bold text-blue-600">
 //                           {storeProfile?.storeName || "STORE NAME"}
 //                         </p>
 //                         <p className="text-sm text-blue-600 mt-1">
 //                           {storeProfile?.phone || "0300-1234567"}
 //                         </p>
 //                       </div>
 //                     </div>
 //                     <div className="border-t-2 border-gray-300 pt-4 lg:pt-6 text-center text-xs lg:text-sm text-gray-600">
 //                       <p className="mb-2">Thank you for your business!</p>
 //                       <p>
 //                         This is a computer-generated invoice - No signature
 //                         required
 //                       </p>
 //                     </div>
 //                     <div className="flex flex-col lg:flex-row gap-3 mt-6 lg:mt-8 no-print">
 //                       <Button
 //                         onClick={() => window.print()}
 //                         className="flex-1 bg-black hover:bg-gray-800 text-white print:hidden"
 //                       >
 //                         Print Invoice
 //                       </Button>
 //                       <Button
 //                         onClick={() => setPrintOpen(false)}
 //                         variant="outline"
 //                         className="flex-1 border-gray-300 print:hidden"
 //                       >
 //                         Close
 //                       </Button>
 //                     </div>
 //                   </div>
 //                 </div>
 //               )}
 //             </DialogContent>
 //           </Dialog> */}
 //           <Dialog open={printOpen} onOpenChange={setPrintOpen}>
 //             <DialogContent
 //               // 1. SCREEN RESPONSIVENESS FIX: max-w-4xl is too wide for PC screens, changed to max-w-3xl for better fit.
 //               // Adjusted the mobile positioning slightly for better centering.
 //               // **IMPORTANT:** Removed print-specific overrides from this main class.
 //               className={`bg-white border-gray-300 text-black w-full max-w-3xl p-0 h-150 ${
 //                 isMobile
 //                   ? "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-h-[90vh] overflow-y-auto rounded-xl shadow-lg w-[95vw]"
 //                   : "" // Print-specific classes removed from DialogContent for better screen rendering.
 //               }`}
 //             >
 //               <DialogHeader className="sr-only">
 //                 <DialogTitle>Print Invoice</DialogTitle>
 //               </DialogHeader>
 //               {selectedInvoice && (
 //                 // 2. SCROLL FIX: The main content wrapper. print:p-0 is kept to remove print margins.
 //                 <div className="p-4 lg:p-8 bg-white text-black print:p-0 min-w-0 overflow-x-auto">
 //                   <div className="w-full">
 //                     {/* Invoice Header Section (Hidden in Print) */}
 //                     <div className="mb-6 lg:mb-8 pb-4 lg:pb-6 border-b-2 border-gray-300">
 //                       <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
 //                         <div>
 //                           {/* HIDE: INVOICE title and subtitle */}
 //                           <h1 className="text-2xl lg:text-3xl font-bold text-black print:hidden">
 //                             INVOICE
 //                           </h1>
 //                           <p className="text-gray-600 mt-2 text-sm lg:text-base print:hidden">
 //                             Professional Invoice Billing
 //                           </p>
 //                         </div>
 //                         {/* HIDE: Top right Store Stamp/Details */}
 //                         <div className="text-left lg:text-right print:hidden">
 //                           <div className="border-2 border-blue-600 rounded-lg p-3 text-center">
 //                             <p className="text-base lg:text-lg font-bold text-blue-600">
 //                               {storeProfile?.storeName || "Store Name"}
 //                             </p>
 //                             <p className="text-sm text-blue-600">
 //                               {storeProfile?.phone || "0300-0000000"}
 //                             </p>
 //                           </div>
 //                         </div>
 //                       </div>
 //                     </div>
 //                     {/* Invoice Details Section */}
 //                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8">
 //                       <div>
 //                         {/* KEEP: Invoice Details (Header and all items below) */}
 //                         <h3 className="font-bold text-base lg:text-lg  text-black ml-2">
 //                           {storeProfile?.storeName || "Store Name"}
 //                         </h3>
 //                         <p className="text-sm ml-2 mb-2 ">
 //                           {storeProfile?.phone || "0300-0000000"}
 //                         </p>
 //                         <h3 className="font-bold text-base lg:text-lg mb-2 ml-2 text-black print:hidden">
 //                           Invoice Details
 //                         </h3>
 //                         <p className="text-xs lg:text-sm text-gray-700 ml-2">
 //                           <span className="font-semibold">Invoice #:</span>{" "}
 //                           {selectedInvoice.invoiceNumber}
 //                         </p>
 //                         <p className="text-xs lg:text-sm text-gray-700 ml-2">
 //                           <span className="font-semibold">Date:</span>{" "}
 //                           {selectedInvoice.createdAt
 //                             ? new Date(
 //                                 selectedInvoice.createdAt
 //                               ).toLocaleDateString()
 //                             : "N/A"}
 //                         </p>
 //                         <p className="text-xs lg:text-sm text-gray-700 ml-2">
 //                           <span className="font-semibold">Time:</span>{" "}
 //                           {selectedInvoice.createdAt
 //                             ? new Date(
 //                                 selectedInvoice.createdAt
 //                               ).toLocaleTimeString()
 //                             : "N/A"}
 //                         </p>
 //                         <p className="text-xs lg:text-sm text-gray-700 ml-2">
 //                           <span className="font-semibold">Customer:</span>{" "}
 //                           {selectedInvoice.customerName || "Walk-in Customer"}
 //                         </p>
 //                         <p className="text-xs lg:text-sm text-gray-700 ml-2">
 //                           <span className="font-semibold">Status:</span>{" "}
 //                           {selectedInvoice.status.toUpperCase()}
 //                         </p>
 //                       </div>
 //                       {/* HIDE: Right side Store/Generation Info */}
 //                       <div className="text-left lg:text-right print:hidden">
 //                         <h3 className="font-bold text-base lg:text-lg mb-2 text-black ml-2">
 //                           {storeProfile?.storeName || "Store Name"}
 //                         </h3>
 //                         <p className="text-xs lg:text-sm text-gray-600 ml-2 ">
 //                           Premium Business Suite
 //                         </p>
 //                         <p className="text-xs lg:text-sm text-gray-600 mt-2 ml-2">
 //                           Generated on {new Date().toLocaleDateString()}
 //                           {selectedInvoice.createdAt
 //                             ? new Date(
 //                                 selectedInvoice.createdAt
 //                               ).toLocaleTimeString()
 //                             : "N/A"}
 //                         </p>
 //                       </div>
 //                     </div>
 //                     {/* Items Table Section (KEEP in Print) */}
 //                     <div className="overflow-x-auto">
 //                       <table className="w-full mb-6 lg:mb-8 border-collapse text-sm lg:text-base min-w-full">
 //                         <thead>
 //                           <tr className="bg-black text-white">
 //                             <th className="text-left p-2 lg:p-3 font-bold text-sm w-auto">
 //                               Product Name
 //                             </th>
 //                             <th className="text-center p-2 lg:p-3 font-bold text-sm w-[15%]">
 //                               Quantity
 //                             </th>
 //                             <th className="text-right p-2 lg:p-3 font-bold text-sm hidden sm:table-cell w-[20%]">
 //                               Unit Price
 //                             </th>
 //                             <th className="text-right p-2 lg:p-3 font-bold text-sm w-[20%]">
 //                               Total
 //                             </th>
 //                           </tr>
 //                         </thead>
 //                         <tbody>
 //                           {selectedInvoice.items.map((item, idx) => (
 //                             <tr
 //                               key={idx}
 //                               className="border-b border-gray-300 hover:bg-gray-50"
 //                             >
 //                               <td className="p-2 lg:p-3 text-black text-sm">
 //                                 {item.productName}
 //                               </td>
 //                               <td className="p-2 lg:p-3 text-center text-black font-semibold text-sm">
 //                                 {item.quantity}
 //                               </td>
 //                               <td className="p-2 lg:p-3 text-right text-black hidden sm:table-cell text-sm">
 //                                 PKR {item.price.toLocaleString()}
 //                               </td>
 //                               <td className="p-2 lg:p-3 text-right text-black font-bold text-sm">
 //                                 PKR {item.total.toLocaleString()}
 //                               </td>
 //                             </tr>
 //                           ))}
 //                         </tbody>
 //                       </table>
 //                     </div>
 //                     {/* Totals Summary Section (KEEP in Print) */}
 //                     <div className="flex justify-center mb-6 lg:mb-8">
 //                       <div className="w-full sm:max-w-sm lg:w-96">
 //                         <div className="flex justify-between py-2 border-t-2 border-gray-300 ml-2">
 //                           <span className="font-semibold text-gray-700 text-sm">
 //                             Subtotal:
 //                           </span>
 //                           <span className="text-black text-sm mr-2">
 //                             PKR{" "}
 //                             {selectedInvoice.items
 //                               .reduce((sum, item) => sum + item.total, 0)
 //                               .toLocaleString()}
 //                           </span>
 //                         </div>
 //                         {(selectedInvoice.discountPercent || 0) > 0 && (
 //                           <div className="flex justify-between py-2 text-red-600 text-sm ml-2">
 //                             <span className="font-semibold">
 //                               Discount ({selectedInvoice.discountPercent}%):
 //                             </span>
 //                             <span className="mr-2">
 //                               - PKR{" "}
 //                               {(
 //                                 (selectedInvoice.items.reduce(
 //                                   (sum, item) => sum + item.total,
 //                                   0
 //                                 ) *
 //                                   selectedInvoice.discountPercent!) /
 //                                 100
 //                               ).toLocaleString()}
 //                             </span>
 //                           </div>
 //                         )}
 //                         <div className="flex justify-between py-3 text-base lg:text-lg font-bold bg-gray-100 px-3 rounded border-b-2 border-gray-300">
 //                           <span className="text-black">Total Amount:</span>
 //                           <span className="text-black">
 //                             PKR {selectedInvoice.totalAmount.toLocaleString()}
 //                           </span>
 //                         </div>
 //                         {(selectedInvoice.paidAmount || 0) > 0 && (
 //                           <>
 //                             <div className="flex justify-between py-2 text-green-600 border-t border-gray-300 text-sm ml-2">
 //                               <span className="font-semibold">
 //                                 Paid Amount:
 //                               </span>
 //                               <span className="mr-2">
 //                                 PKR{" "}
 //                                 {(
 //                                   selectedInvoice.paidAmount || 0
 //                                 ).toLocaleString()}
 //                               </span>
 //                             </div>
 //                             <div className="flex justify-between py-2 text-red-600 text-sm ml-2">
 //                               <span className="font-semibold">
 //                                 Remaining Amount:
 //                               </span>
 //                               <span className="mr-2">
 //                                 PKR{" "}
 //                                 {(
 //                                   selectedInvoice.remainingAmount ||
 //                                   selectedInvoice.totalAmount -
 //                                     (selectedInvoice.paidAmount || 0)
 //                                 ).toLocaleString()}
 //                               </span>
 //                             </div>
 //                           </>
 //                         )}
 //                       </div>
 //                     </div>
 //                     {/* Middle Store Detail Footer / Stamp (HIDE in Print) */}
 //                     <div className="flex justify-center my-6 lg:my-8 print:hidden">
 //                       <div className="border-2 border-blue-600 px-4 lg:px-6 py-3 lg:py-4 text-center">
 //                         <p className="text-base lg:text-lg font-bold text-blue-600">
 //                           {storeProfile?.storeName || "STORE NAME"}
 //                         </p>
 //                         <p className="text-sm text-blue-600 mt-1">
 //                           {storeProfile?.phone || "0300-1234567"}
 //                         </p>
 //                       </div>
 //                     </div>
 //                     {/* Final Thank You Message (KEEP in Print) */}
 //                     <div className="border-t-2 border-gray-300 pt-4 lg:pt-6 text-center text-xs lg:text-sm text-gray-600">
 //                       <p className="mb-2">Thank you for your business!</p>
 //                       <p>
 //                         This is a computer-generated invoice - No signature
 //                         required
 //                       </p>
 //                     </div>
 //                     {/* Print/Close Buttons (Hidden ONLY during printing) */}
 //                     <div className="flex flex-col lg:flex-row gap-3 mt-6 lg:mt-8 no-print print:hidden">
 //                       <Button
 //                         onClick={() => window.print()}
 //                         className="flex-1 bg-black hover:bg-gray-800 text-white print:hidden"
 //                       >
 //                         Print Invoice
 //                       </Button>
 //                       <Button
 //                         onClick={() => setPrintOpen(false)}
 //                         variant="outline"
 //                         className="flex-1 border-gray-300 print:hidden"
 //                       >
 //                         Close
 //                       </Button>
 //                     </div>
 //                   </div>
 //                 </div>
 //               )}
 //             </DialogContent>
 //           </Dialog>
 //           {/* <Dialog open={printOpen} onOpenChange={setPrintOpen}>
 //             <DialogContent className="bg-white border-0 max-h-screen overflow-y-auto">
 //               <DialogHeader className="sr-only">
 //                 <DialogTitle>Print Invoice</DialogTitle>
 //               </DialogHeader>
 //               {selectedInvoice && (
 //                 <div className="p-4 md:p-8 bg-white text-black">
 //                   <div className="mb-6 md:mb-8 pb-4 md:pb-6 border-b-2 border-gray-300">
 //                     <div className="flex justify-between items-start">
 //                       <div>
 //                         <h1 className="text-3xl md:text-4xl font-bold text-black">INVOICE</h1>
 //                         <p className="text-gray-600 mt-2 text-sm md:text-base">Professional Invoice Billing</p>
 //                       </div>
 //                       <div className="text-right">
 //                         <div className="border-2 border-blue-600 rounded-lg p-3 text-center">
 //                           <p className="text-lg font-bold text-blue-600">{storeProfile?.storeName || 'Store Name'}</p>
 //                           <p className="text-sm text-blue-600">{storeProfile?.phone || '0300-0000000'}</p>
 //                         </div>
 //                       </div>
 //                     </div>
 //                   </div>
 //                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8">
 //                     <div>
 //                       <h3 className="font-bold text-base md:text-lg mb-2 text-black">Invoice Details</h3>
 //                       <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Invoice #:</span> {selectedInvoice.invoiceNumber}</p>
 //                       <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Date:</span> {selectedInvoice.createdAt ? new Date(selectedInvoice.createdAt).toLocaleDateString() : 'N/A'}</p>
 //                       <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Time:</span> {selectedInvoice.createdAt ? new Date(selectedInvoice.createdAt).toLocaleTimeString() : 'N/A'}</p>
 //                       <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Customer:</span> {selectedInvoice.customerName || 'Walk-in Customer'}</p>
 //                       <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Status:</span> {selectedInvoice.status.toUpperCase()}</p>
 //                       <p className="text-xs md:text-sm text-gray-700"><span className="font-semibold">Added By:</span> {selectedInvoice.userEmail}</p>
 //                     </div>
 //                     <div className="text-left md:text-right">
 //                       <h3 className="font-bold text-base md:text-lg mb-2 text-black">{storeProfile?.storeName || 'Store Name'}</h3>
 //                       <p className="text-xs md:text-sm text-gray-600">Premium Business Suite</p>
 //                       <p className="text-xs md:text-sm text-gray-600 mt-4">Generated on {new Date().toLocaleDateString()}</p>
 //                     </div>
 //                   </div>
 //                   <table className="w-full mb-6 md:mb-8 border-collapse text-sm md:text-base">
 //                     <thead>
 //                       <tr className="bg-black text-white">
 //                         <th className="text-left p-2 md:p-3 font-bold">Product Name</th>
 //                         <th className="text-center p-2 md:p-3 font-bold">Quantity</th>
 //                         <th className="text-right p-2 md:p-3 font-bold hidden sm:table-cell">Unit Price</th>
 //                         <th className="text-right p-2 md:p-3 font-bold">Total</th>
 //                       </tr>
 //                     </thead>
 //                     <tbody>
 //                       {selectedInvoice.items.map((item, idx) => (
 //                         <tr key={idx} className="border-b border-gray-300 hover:bg-gray-50">
 //                           <td className="p-2 md:p-3 text-black">{item.productName}</td>
 //                           <td className="p-2 md:p-3 text-center text-black font-semibold">{item.quantity}</td>
 //                           <td className="p-2 md:p-3 text-right text-black hidden sm:table-cell">PKR {item.price.toLocaleString()}</td>
 //                           <td className="p-2 md:p-3 text-right text-black font-bold">PKR {item.total.toLocaleString()}</td>
 //                         </tr>
 //                       ))}
 //                     </tbody>
 //                   </table>
 //                   <div className="flex justify-end mb-6 md:mb-8">
 //                     <div className="w-full md:w-96">
 //                       <div className="flex justify-between py-2 border-t-2 border-gray-300">
 //                         <span className="font-semibold text-gray-700">Subtotal:</span>
 //                         <span className="text-black">PKR {selectedInvoice.items.reduce((sum, item) => sum + item.total, 0).toLocaleString()}</span>
 //                       </div>
 //                       {(selectedInvoice.discountPercent || 0) > 0 && (
 //                         <div className="flex justify-between py-2 text-red-600">
 //                           <span className="font-semibold">Discount ({selectedInvoice.discountPercent}%):</span>
 //                           <span>- PKR {(selectedInvoice.items.reduce((sum, item) => sum + item.total, 0) * selectedInvoice.discountPercent! / 100).toLocaleString()}</span>
 //                         </div>
 //                       )}
 //                       <div className="flex justify-between py-3 text-base md:text-lg font-bold bg-gray-100 px-3 rounded border-b-2 border-gray-300">
 //                         <span className="text-black">Total Amount:</span>
 //                         <span className="text-black">PKR {selectedInvoice.totalAmount.toLocaleString()}</span>
 //                       </div>
 //                     </div>
 //                   </div>
 //                   <div className="flex justify-center my-6 md:my-8">
 //                     <div className="border-2 border-blue-600 px-6 py-4 text-center">
 //                       <p className="text-lg md:text-xl font-bold text-blue-600">{storeProfile?.storeName || 'STORE NAME'}</p>
 //                       <p className="text-sm md:text-base text-blue-600 mt-1">{storeProfile?.phone || '0300-1234567'}</p>
 //                       <p className="text-xs text-blue-600 mt-3">★</p>
 //                     </div>
 //                   </div>
 //                   <div className="border-t-2 border-gray-300 pt-4 md:pt-6 text-center text-xs md:text-sm text-gray-600">
 //                     <p className="mb-2">Thank you for your business!</p>
 //                     <p>This is a computer-generated invoice - No signature required</p>
 //                     <p className="mt-4 text-xs text-gray-500">NEXUS ERP System © 2025 - Premium Business Solutions</p>
 //                   </div>
 //                   <div className="flex flex-col md:flex-row gap-3 mt-6 md:mt-8 no-print">
 //                     <Button onClick={() => window.print()} className="flex-1 bg-black hover:bg-gray-900 text-white border-0 print:hidden">
 //                       Print Invoice
 //                     </Button>
 //                     <Button onClick={() => setPrintOpen(false)} variant="outline" className="flex-1 border-gray-300 print:hidden">
 //                       Close
 //                     </Button>
 //                   </div>
 //                 </div>
 //               )}
 //             </DialogContent>
 //           </Dialog> */}
 //         </div>
 //       </main>
 //     </div>
 //   );
 // }
 //deepseek last code not checked
 // "use client";
 // import React from "react";
 // import { useEffect, useState } from "react";
 // import { useAuthState } from "react-firebase-hooks/auth";
 // import { auth } from "@/lib/firebase";
 // import {
 //   getProducts,
 //   getInvoices,
 //   createInvoice,
 //   deleteInvoice,
 //   getStoreProfile,
 //   getCustomers,
 //   Product,
 //   Invoice,
 //   InvoiceItem,
 //   StoreProfile,
 //   Customer,
 //   updateProduct,
 //   updateInvoice,
 // } from "@/lib/firebase-service";
 // import { Button } from "@/components/ui/button";
 // import { Input } from "@/components/ui/input";
 // import { Card, CardContent } from "@/components/ui/card";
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
 // import {
 //   Select,
 //   SelectContent,
 //   SelectItem,
 //   SelectTrigger,
 //   SelectValue,
 // } from "@/components/ui/select";
 // import { Sidebar } from "@/components/sidebar";
 // import {
 //   Plus,
 //   Trash2,
 //   Printer,
 //   Edit,
 //   Save,
 //   DollarSign,
 //   CheckCircle,
 //   Download,
 //   Search,
 //   ArrowUpDown,
 //   X,
 //   Eye,
 //   ChevronDown,
 //   ChevronUp,
 // } from "lucide-react";
 // import { useToast } from "@/hooks/use-toast";
 // import Swal from "sweetalert2";
 // export default function InvoicesPage() {
 //   const [user] = useAuthState(auth);
 //   const { toast } = useToast();
 //   const [products, setProducts] = useState<Product[]>([]);
 //   const [invoices, setInvoices] = useState<Invoice[]>([]);
 //   const [customers, setCustomers] = useState<Customer[]>([]);
 //   const [storeProfile, setStoreProfile] = useState<StoreProfile | null>(null);
 //   const [loading, setLoading] = useState(true);
 //   const [open, setOpen] = useState(false);
 //   const [editOpen, setEditOpen] = useState(false);
 //   const [printOpen, setPrintOpen] = useState(false);
 //   const [paymentOpen, setPaymentOpen] = useState(false);
 //   const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
 // const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);
 //   const [items, setItems] = useState<InvoiceItem[]>([]);
 //   const [editItems, setEditItems] = useState<InvoiceItem[]>([]);
 //   const [selectedProductId, setSelectedProductId] = useState("");
 //   const [editSelectedProductId, setEditSelectedProductId] = useState("");
 //   const [selectedQuantity, setSelectedQuantity] = useState("");
 //   const [editSelectedQuantity, setEditSelectedQuantity] = useState("");
 //   const [discountPercent, setDiscountPercent] = useState(0);
 //   const [editDiscountPercent, setEditDiscountPercent] = useState(0);
 //   const [selectedCustomerId, setSelectedCustomerId] = useState("");
 //   const [editSelectedCustomerId, setEditSelectedCustomerId] = useState("");
 //   const [paymentAmount, setPaymentAmount] = useState("");
 //   const [paymentMethod, setPaymentMethod] = useState<"cash" | "card" | "bank">(
 //     "cash"
 //   );
 //   const [searchTerm, setSearchTerm] = useState("");
 //   const [sortField, setSortField] = useState<"date" | "total" | "status">(
 //     "date"
 //   );
 //   const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
 //   const [expandedInvoice, setExpandedInvoice] = useState<string | null>(null);
 //   const [isMobile, setIsMobile] = useState(false);
 //   useEffect(() => {
 //     const checkMobile = () => {
 //       setIsMobile(window.innerWidth < 768);
 //     };
 //     checkMobile();
 //     window.addEventListener("resize", checkMobile);
 //     return () => {
 //       window.removeEventListener("resize", checkMobile);
 //     };
 //   }, []);
 //   const fetchData = async () => {
 //     if (!user) return;
 //     try {
 //       const [productsData, invoicesData, customersData, profileData] =
 //         await Promise.all([
 //           getProducts(user.uid),
 //           getInvoices(user.uid),
 //           getCustomers(user.uid),
 //           getStoreProfile(user.uid),
 //         ]);
 //       setProducts(productsData);
 //       setInvoices(invoicesData);
 //       setCustomers(customersData);
 //       setStoreProfile(profileData);
 //     } catch (error) {
 //       console.error("Error loading invoice data:", error);
 //       toast({
 //         title: "Error",
 //         description: "Failed to load data",
 //         variant: "destructive",
 //       });
 //     } finally {
 //       setLoading(false);
 //     }
 //   };
 //   useEffect(() => {
 //     fetchData();
 //   }, [user, toast]);
 //   useEffect(() => {
 //     if (!open) {
 //       setItems([]);
 //       setSelectedProductId("");
 //       setSelectedQuantity("");
 //       setDiscountPercent(0);
 //       setSelectedCustomerId("");
 //     }
 //   }, [open]);
 //   const sortedInvoices = [...invoices].sort((a, b) => {
 //     let aValue: any, bValue: any;
 //     switch (sortField) {
 //       case "date":
 //         aValue = a.createdAt ? new Date(a.createdAt).getTime() : 0;
 //         bValue = b.createdAt ? new Date(b.createdAt).getTime() : 0;
 //         break;
 //       case "total":
 //         aValue = a.totalAmount;
 //         bValue = b.totalAmount;
 //         break;
 //       case "status":
 //         aValue = a.status;
 //         bValue = b.status;
 //         break;
 //       default:
 //         aValue = a.createdAt ? new Date(a.createdAt).getTime() : 0;
 //         bValue = b.createdAt ? new Date(b.createdAt).getTime() : 0;
 //     }
 //     if (sortDirection === "asc") {
 //       return aValue > bValue ? 1 : -1;
 //     } else {
 //       return aValue < bValue ? 1 : -1;
 //     }
 //   });
 //   const filteredInvoices = sortedInvoices.filter(
 //     (invoice) =>
 //       invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
 //       (invoice.customerName &&
 //         invoice.customerName
 //           .toLowerCase()
 //           .includes(searchTerm.toLowerCase())) ||
 //       invoice.status.toLowerCase().includes(searchTerm.toLowerCase())
 //   );
 //   const handleSort = (field: "date" | "total" | "status") => {
 //     if (sortField === field) {
 //       setSortDirection(sortDirection === "asc" ? "desc" : "asc");
 //     } else {
 //       setSortField(field);
 //       setSortDirection("desc");
 //     }
 //   };
 //   const exportToExcel = () => {
 //     if (invoices.length === 0) {
 //       toast({
 //         title: "Error",
 //         description: "No invoices to export",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     try {
 //       const headers = [
 //         "Invoice #",
 //         "Customer",
 //         "Items",
 //         "Total",
 //         "Paid",
 //         "Remaining",
 //         "Discount",
 //         "Status",
 //         "Date & Time",
 //       ];
 //       const csvData = invoices.map((invoice) => {
 //         const subtotal = invoice.items.reduce(
 //           (sum, item) => sum + item.total,
 //           0
 //         );
 //         const paidAmount = invoice.paidAmount || 0;
 //         const remainingAmount =
 //           invoice.remainingAmount || invoice.totalAmount - paidAmount;
 //         const discountPercent = invoice.discountPercent || 0;
 //         return [
 //           invoice.invoiceNumber,
 //           invoice.customerName || "Walk-in",
 //           invoice.items.length,
 //           `PKR ${invoice.totalAmount.toLocaleString()}`,
 //           `PKR ${paidAmount.toLocaleString()}`,
 //           `PKR ${remainingAmount.toLocaleString()}`,
 //           `${discountPercent}%`,
 //           invoice.status,
 //           invoice.createdAt
 //             ? new Date(invoice.createdAt).toLocaleString()
 //             : "N/A",
 //         ];
 //       });
 //       const csvContent = [headers, ...csvData]
 //         .map((row) => row.map((field) => `"${field}"`).join(","))
 //         .join("\n");
 //       const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
 //       const link = document.createElement("a");
 //       const url = URL.createObjectURL(blob);
 //       link.setAttribute("href", url);
 //       link.setAttribute(
 //         "download",
 //         `invoices_${new Date().toISOString().split("T")[0]}.csv`
 //       );
 //       link.style.visibility = "hidden";
 //       document.body.appendChild(link);
 //       link.click();
 //       document.body.removeChild(link);
 //       toast({
 //         title: "Success",
 //         description: "Invoices exported successfully",
 //       });
 //     } catch (error) {
 //       console.error("Error exporting to Excel:", error);
 //       toast({
 //         title: "Error",
 //         description: "Failed to export invoices",
 //         variant: "destructive",
 //       });
 //     }
 //   };
 //   const exportDetailedExcel = async () => {
 //     if (invoices.length === 0) {
 //       toast({
 //         title: "Error",
 //         description: "No invoices to export",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     const result = await Swal.fire({
 //       title: "Export Options",
 //       text: "Choose export format",
 //       icon: "question",
 //       showCancelButton: true,
 //       confirmButtonText: "Detailed Export",
 //       cancelButtonText: "Simple Export",
 //       confirmButtonColor: "#000000",
 //       cancelButtonColor: "#6b7280",
 //     });
 //     if (result.isConfirmed) {
 //       exportDetailedFormat();
 //     } else {
 //       exportToExcel();
 //     }
 //   };
 //   const exportDetailedFormat = () => {
 //     try {
 //       const headers = [
 //         "Invoice #",
 //         "Customer",
 //         "Product Name",
 //         "Quantity",
 //         "Unit Price",
 //         "Line Total",
 //         "Subtotal",
 //         "Discount %",
 //         "Discount Amount",
 //         "Total Amount",
 //         "Paid Amount",
 //         "Remaining Amount",
 //         "Status",
 //         "Date & Time",
 //         "Payment Method",
 //       ];
 //       const csvData: string[][] = [];
 //       invoices.forEach((invoice) => {
 //         const subtotal = invoice.items.reduce(
 //           (sum, item) => sum + item.total,
 //           0
 //         );
 //         const paidAmount = invoice.paidAmount || 0;
 //         const remainingAmount =
 //           invoice.remainingAmount || invoice.totalAmount - paidAmount;
 //         const discountPercent = invoice.discountPercent || 0;
 //         const discountAmount = (subtotal * discountPercent) / 100;
 //         if (invoice.items.length > 0) {
 //           invoice.items.forEach((item, index) => {
 //             csvData.push([
 //               invoice.invoiceNumber,
 //               invoice.customerName || "Walk-in",
 //               item.productName,
 //               item.quantity.toString(),
 //               `PKR ${item.price.toLocaleString()}`,
 //               `PKR ${item.total.toLocaleString()}`,
 //               index === 0 ? `PKR ${subtotal.toLocaleString()}` : "",
 //               index === 0 ? `${discountPercent}%` : "",
 //               index === 0 ? `PKR ${discountAmount.toLocaleString()}` : "",
 //               index === 0 ? `PKR ${invoice.totalAmount.toLocaleString()}` : "",
 //               index === 0 ? `PKR ${paidAmount.toLocaleString()}` : "",
 //               index === 0 ? `PKR ${remainingAmount.toLocaleString()}` : "",
 //               index === 0 ? invoice.status : "",
 //               index === 0
 //                 ? invoice.createdAt
 //                   ? new Date(invoice.createdAt).toLocaleString()
 //                   : "N/A"
 //                 : "",
 //               index === 0 ? invoice.payments?.[0]?.method || "N/A" : "",
 //             ]);
 //           });
 //         } else {
 //           csvData.push([
 //             invoice.invoiceNumber,
 //             invoice.customerName || "Walk-in",
 //             "No Items",
 //             "0",
 //             "PKR 0",
 //             "PKR 0",
 //             "PKR 0",
 //             "0%",
 //             "PKR 0",
 //             `PKR ${invoice.totalAmount.toLocaleString()}`,
 //             `PKR ${paidAmount.toLocaleString()}`,
 //             `PKR ${remainingAmount.toLocaleString()}`,
 //             invoice.status,
 //             invoice.createdAt
 //               ? new Date(invoice.createdAt).toLocaleString()
 //               : "N/A",
 //             invoice.payments?.[0]?.method || "N/A",
 //           ]);
 //         }
 //       });
 //       const csvContent = [headers, ...csvData]
 //         .map((row) => row.map((field) => `"${field}"`).join(","))
 //         .join("\n");
 //       const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
 //       const link = document.createElement("a");
 //       const url = URL.createObjectURL(blob);
 //       link.setAttribute("href", url);
 //       link.setAttribute(
 //         "download",
 //         `detailed_invoices_${new Date().toISOString().split("T")[0]}.csv`
 //       );
 //       link.style.visibility = "hidden";
 //       document.body.appendChild(link);
 //       link.click();
 //       document.body.removeChild(link);
 //       toast({
 //         title: "Success",
 //         description: "Detailed invoices exported successfully",
 //       });
 //     } catch (error) {
 //       console.error("Error exporting detailed Excel:", error);
 //       toast({
 //         title: "Error",
 //         description: "Failed to export detailed invoices",
 //         variant: "destructive",
 //       });
 //     }
 //   };
 //   const handleAddItem = () => {
 //     if (!selectedProductId) {
 //       toast({
 //         title: "Error",
 //         description: "Please select a product",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     if (!selectedQuantity || Number(selectedQuantity) < 1) {
 //       toast({
 //         title: "Error",
 //         description: "Please enter a valid quantity",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     const product = products.find((p) => p.id === selectedProductId);
 //     if (!product) {
 //       toast({
 //         title: "Error",
 //         description: "Product not found",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     const quantity = Number(selectedQuantity);
 //     if (product.quantity < quantity) {
 //       toast({
 //         title: "Error",
 //         description: `Insufficient stock. Available: ${product.quantity}`,
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     const sellPrice = product.sellPrice || product.price || 0;
 //     const newItem: InvoiceItem = {
 //       productId: product.id!,
 //       productName: product.name,
 //       quantity: quantity,
 //       price: sellPrice,
 //       total: sellPrice * quantity,
 //     };
 //     setItems([...items, newItem]);
 //     setSelectedProductId("");
 //     setSelectedQuantity("");
 //   };
 //   const handleEditAddItem = () => {
 //     if (!editSelectedProductId) {
 //       toast({
 //         title: "Error",
 //         description: "Please select a product",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     if (!editSelectedQuantity || Number(editSelectedQuantity) < 1) {
 //       toast({
 //         title: "Error",
 //         description: "Please enter a valid quantity",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     const product = products.find((p) => p.id === editSelectedProductId);
 //     if (!product) {
 //       toast({
 //         title: "Error",
 //         description: "Product not found",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     const quantity = Number(editSelectedQuantity);
 //     const existingItemIndex = editItems.findIndex(
 //       (item) => item.productId === editSelectedProductId
 //     );
 //     if (existingItemIndex >= 0) {
 //       const updatedItems = [...editItems];
 //       const newQuantity = updatedItems[existingItemIndex].quantity + quantity;
 //       if (product.quantity < newQuantity) {
 //         toast({
 //           title: "Error",
 //           description: `Insufficient stock. Available: ${product.quantity}`,
 //           variant: "destructive",
 //         });
 //         return;
 //       }
 //       updatedItems[existingItemIndex].quantity = newQuantity;
 //       updatedItems[existingItemIndex].total =
 //         updatedItems[existingItemIndex].price * newQuantity;
 //       setEditItems(updatedItems);
 //     } else {
 //       if (product.quantity < quantity) {
 //         toast({
 //           title: "Error",
 //           description: `Insufficient stock. Available: ${product.quantity}`,
 //           variant: "destructive",
 //         });
 //         return;
 //       }
 //       const sellPrice = product.sellPrice || product.price || 0;
 //       const newItem: InvoiceItem = {
 //         productId: product.id!,
 //         productName: product.name,
 //         quantity: quantity,
 //         price: sellPrice,
 //         total: sellPrice * quantity,
 //       };
 //       setEditItems([...editItems, newItem]);
 //     }
 //     setEditSelectedProductId("");
 //     setEditSelectedQuantity("");
 //   };
 //   const handleRemoveItem = (index: number) => {
 //     setItems(items.filter((_, i) => i !== index));
 //   };
 //   const handleEditRemoveItem = (index: number) => {
 //     setEditItems(editItems.filter((_, i) => i !== index));
 //   };
 //   const handleEditItemQuantity = (index: number, newQuantity: number) => {
 //     if (newQuantity < 1) return;
 //     const updatedItems = [...editItems];
 //     const product = products.find(
 //       (p) => p.id === updatedItems[index].productId
 //     );
 //     if (product && product.quantity < newQuantity) {
 //       toast({
 //         title: "Error",
 //         description: `Insufficient stock. Available: ${product.quantity}`,
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     updatedItems[index].quantity = newQuantity;
 //     updatedItems[index].total = updatedItems[index].price * newQuantity;
 //     setEditItems(updatedItems);
 //   };
 //   const subtotal = items.reduce((sum, item) => sum + item.total, 0);
 //   const discountAmount = (subtotal * discountPercent) / 100;
 //   const totalAmount = subtotal - discountAmount;
 //   const editSubtotal = editItems.reduce((sum, item) => sum + item.total, 0);
 //   const editDiscountAmount = (editSubtotal * editDiscountPercent) / 100;
 //   const editTotalAmount = editSubtotal - editDiscountAmount;
 //   const restoreProductStock = async (invoiceItems: InvoiceItem[]) => {
 //     if (!user) return;
 //     try {
 //       console.log(
 //         "Restoring stock for deleted invoice items:",
 //         invoiceItems
 //       );
 //       for (const item of invoiceItems) {
 //         const product = products.find((p) => p.id === item.productId);
 //         if (product) {
 //           const currentQuantity = product.quantity || 0;
 //           const newQuantity = currentQuantity + item.quantity;
 //           console.log(
 //             `Restoring stock for ${product.name}: ${currentQuantity} -> ${newQuantity}`
 //           );
 //           await updateProduct(user.uid, item.productId, {
 //             ...product,
 //             quantity: newQuantity,
 //           });
 //         }
 //       }
 //       console.log("Stock restored successfully");
 //     } catch (error) {
 //       console.error("Error restoring product stock:", error);
 //       throw error;
 //     }
 //   };
 //   const handleSaveDraft = async () => {
 //     if (items.length === 0) {
 //       toast({
 //         title: "Error",
 //         description: "Add at least one item",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     if (!user) return;
 //     try {
 //       const invoiceNumber = `INV-${Date.now()}`;
 //       const customerId =
 //         selectedCustomerId === "walk-in" ? "" : selectedCustomerId;
 //       const selectedCustomer = customerId
 //         ? customers.find((c) => c.id === customerId)
 //         : null;
 //       await createInvoice(
 //         {
 //           invoiceNumber,
 //           items,
 //           totalAmount,
 //           discountPercent,
 //           status: "draft",
 //           userId: user.uid,
 //           customerId: customerId,
 //           customerName: selectedCustomer?.name || "",
 //           paidAmount: 0,
 //           remainingAmount: totalAmount,
 //           payments: [],
 //         },
 //         user.email || undefined
 //       );
 //       await fetchData();
 //       setItems([]);
 //       setDiscountPercent(0);
 //       setSelectedCustomerId("");
 //       setSelectedProductId("");
 //       setSelectedQuantity("");
 //       setOpen(false);
 //       await Swal.fire({
 //         title: "Success!",
 //         text: "Invoice saved as draft successfully",
 //         icon: "success",
 //         confirmButtonColor: "#000000",
 //       });
 //     } catch (error) {
 //       console.error("Error creating draft invoice:", error);
 //       Swal.fire({
 //         title: "Error!",
 //         text:
 //           error instanceof Error
 //             ? error.message
 //             : "Failed to save draft invoice",
 //         icon: "error",
 //         confirmButtonColor: "#000000",
 //       });
 //     }
 //   };
 //   const handleCreateInvoice = async () => {
 //     if (items.length === 0) {
 //       toast({
 //         title: "Error",
 //         description: "Add at least one item",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     if (!user) return;
 //     try {
 //       const invoiceNumber = `INV-${Date.now()}`;
 //       const customerId =
 //         selectedCustomerId === "walk-in" ? "" : selectedCustomerId;
 //       const selectedCustomer = customerId
 //         ? customers.find((c) => c.id === customerId)
 //         : null;
 //       await createInvoice(
 //         {
 //           invoiceNumber,
 //           items,
 //           totalAmount,
 //           discountPercent,
 //           status: "paid",
 //           userId: user.uid,
 //           customerId: customerId,
 //           customerName: selectedCustomer?.name || "",
 //           paidAmount: totalAmount,
 //           remainingAmount: 0,
 //           payments: [
 //             {
 //               amount: totalAmount,
 //               method: "cash",
 //               date: new Date().toISOString(),
 //               note: "Full payment received",
 //             },
 //           ],
 //         },
 //         user.email || undefined
 //       );
 //       await fetchData();
 //       setItems([]);
 //       setDiscountPercent(0);
 //       setSelectedCustomerId("");
 //       setSelectedProductId("");
 //       setSelectedQuantity("");
 //       setOpen(false);
 //       await Swal.fire({
 //         title: "Success!",
 //         text: "Invoice created successfully with full payment",
 //         icon: "success",
 //         confirmButtonColor: "#000000",
 //       });
 //     } catch (error) {
 //       console.error("Error creating invoice:", error);
 //       Swal.fire({
 //         title: "Error!",
 //         text:
 //           error instanceof Error ? error.message : "Failed to create invoice",
 //         icon: "error",
 //         confirmButtonColor: "#000000",
 //       });
 //     }
 //   };
 //   const handleMarkAsPaid = async (invoice: Invoice) => {
 //     if (!user) return;
 //     const result = await Swal.fire({
 //       title: "Mark as Paid?",
 //       text: "This will update the invoice status to paid and record full payment.",
 //       icon: "warning",
 //       showCancelButton: true,
 //       confirmButtonColor: "#000000",
 //       cancelButtonColor: "#d33",
 //       confirmButtonText: "Yes, mark as paid!",
 //     });
 //     if (!result.isConfirmed) return;
 //     try {
 //       const updatedInvoiceData = {
 //         ...invoice,
 //         status: "paid",
 //         paidAmount: invoice.totalAmount,
 //         remainingAmount: 0,
 //         payments: [
 //           ...(invoice.payments || []),
 //           {
 //             amount: invoice.totalAmount - (invoice.paidAmount || 0),
 //             method: "cash",
 //             date: new Date().toISOString(),
 //             note: "Full payment received",
 //           },
 //         ],
 //       };
 //       const cleanInvoiceData = Object.fromEntries(
 //         Object.entries(updatedInvoiceData).filter(
 //           ([_, value]) => value !== undefined
 //         )
 //       );
 //       await updateInvoice(user.uid, invoice.id!, cleanInvoiceData);
 //       const updatedInvoices = await getInvoices(user.uid);
 //       setInvoices(updatedInvoices);
 //       await Swal.fire({
 //         title: "Success!",
 //         text: "Invoice marked as paid successfully",
 //         icon: "success",
 //         confirmButtonColor: "#000000",
 //       });
 //     } catch (error) {
 //       console.error("Error marking invoice as paid:", error);
 //       Swal.fire({
 //         title: "Error!",
 //         text:
 //           error instanceof Error
 //             ? error.message
 //             : "Failed to mark invoice as paid",
 //         icon: "error",
 //         confirmButtonColor: "#000000",
 //       });
 //     }
 //   };
 //   const handleEditSubmit = async () => {
 //     if (editItems.length === 0) {
 //       toast({
 //         title: "Error",
 //         description: "Add at least one item",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     if (!user || !editingInvoice) return;
 //     try {
 //       const customerId =
 //         editSelectedCustomerId === "walk-in" ? "" : editSelectedCustomerId;
 //       const selectedCustomer = customerId
 //         ? customers.find((c) => c.id === customerId)
 //         : null;
 //       const updatedInvoiceData = {
 //         ...editingInvoice,
 //         items: editItems,
 //         totalAmount: editTotalAmount,
 //         discountPercent: editDiscountPercent,
 //         customerId: customerId || "",
 //         customerName: selectedCustomer?.name || "",
 //         remainingAmount: editTotalAmount - (editingInvoice.paidAmount || 0),
 //       };
 //       const cleanInvoiceData = Object.fromEntries(
 //         Object.entries(updatedInvoiceData).filter(
 //           ([_, value]) => value !== undefined
 //         )
 //       );
 //       await updateInvoice(user.uid, editingInvoice.id!, cleanInvoiceData);
 //       const updatedInvoices = await getInvoices(user.uid);
 //       setInvoices(updatedInvoices);
 //       setEditOpen(false);
 //       setEditingInvoice(null);
 //       setEditItems([]);
 //       setEditDiscountPercent(0);
 //       setEditSelectedCustomerId("");
 //       setEditSelectedProductId("");
 //       setEditSelectedQuantity("");
 //       await Swal.fire({
 //         title: "Success!",
 //         text: "Invoice updated successfully",
 //         icon: "success",
 //         confirmButtonColor: "#000000",
 //       });
 //     } catch (error) {
 //       console.error("Error updating invoice:", error);
 //       Swal.fire({
 //         title: "Error!",
 //         text: "Failed to update invoice",
 //         icon: "error",
 //         confirmButtonColor: "#000000",
 //       });
 //     }
 //   };
 //   const handlePayment = async () => {
 //     if (!selectedInvoice || !paymentAmount || Number(paymentAmount) <= 0) {
 //       toast({
 //         title: "Error",
 //         description: "Please enter a valid payment amount",
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     if (!user) return;
 //     const paymentValue = Number(paymentAmount);
 //     const currentPaid = selectedInvoice.paidAmount || 0;
 //     const remainingAmount =
 //       selectedInvoice.remainingAmount ||
 //       selectedInvoice.totalAmount - currentPaid;
 //     if (paymentValue > remainingAmount) {
 //       toast({
 //         title: "Error",
 //         description: `Payment amount cannot exceed remaining amount. Remaining: PKR ${remainingAmount.toLocaleString()}`,
 //         variant: "destructive",
 //       });
 //       return;
 //     }
 //     try {
 //       const newPaidAmount = currentPaid + paymentValue;
 //       const newRemainingAmount = selectedInvoice.totalAmount - newPaidAmount;
 //       const newPayment = {
 //         amount: paymentValue,
 //         method: paymentMethod,
 //         date: new Date().toISOString(),
 //         note: `Payment via ${paymentMethod}`,
 //       };
 //       const updatedPayments = [...(selectedInvoice.payments || []), newPayment];
 //       let newStatus = selectedInvoice.status;
 //       if (newRemainingAmount <= 0) {
 //         newStatus = "paid";
 //       } else if (newPaidAmount > 0) {
 //         newStatus = "partial";
 //       }
 //       const updatedInvoiceData = {
 //         ...selectedInvoice,
 //         paidAmount: newPaidAmount,
 //         remainingAmount: newRemainingAmount,
 //         status: newStatus,
 //         payments: updatedPayments,
 //       };
 //       const cleanInvoiceData = Object.fromEntries(
 //         Object.entries(updatedInvoiceData).filter(
 //           ([_, value]) => value !== undefined
 //         )
 //       );
 //       await updateInvoice(user.uid, selectedInvoice.id!, cleanInvoiceData);
 //       const updatedInvoices = await getInvoices(user.uid);
 //       setInvoices(updatedInvoices);
 //       setPaymentOpen(false);
 //       setPaymentAmount("");
 //       setPaymentMethod("cash");
 //       await Swal.fire({
 //         title: "Success!",
 //         text: `Payment of PKR ${paymentValue.toLocaleString()} recorded successfully`,
 //         icon: "success",
 //         confirmButtonColor: "#000000",
 //       });
 //     } catch (error) {
 //       console.error("Error recording payment:", error);
 //       Swal.fire({
 //         title: "Error!",
 //         text: "Failed to record payment",
 //         icon: "error",
 //         confirmButtonColor: "#000000",
 //       });
 //     }
 //   };
 //   const handleEdit = (invoice: Invoice) => {
 //     setEditingInvoice(invoice);
 //     setEditItems([...invoice.items]);
 //     setEditDiscountPercent(invoice.discountPercent || 0);
 //     setEditSelectedCustomerId(invoice.customerId || "walk-in");
 //     setEditOpen(true);
 //   };
 //   const handleDelete = async (invoiceId: string) => {
 //     if (!user) return;
 //     const result = await Swal.fire({
 //       title: "Are you sure?",
 //       text: "This will delete the invoice and restore product stock.",
 //       icon: "warning",
 //       showCancelButton: true,
 //       confirmButtonColor: "#000000",
 //       cancelButtonColor: "#d33",
 //       confirmButtonText: "Yes, delete it!",
 //     });
 //     if (!result.isConfirmed) return;
 //     try {
 //       const invoiceToDelete = invoices.find((inv) => inv.id === invoiceId);
 //       if (invoiceToDelete) {
 //         await restoreProductStock(invoiceToDelete.items);
 //       }
 //       await deleteInvoice(user.uid, invoiceId);
 //       await fetchData();
 //       await Swal.fire({
 //         title: "Deleted!",
 //         text: "Invoice has been deleted and stock restored.",
 //         icon: "success",
 //         confirmButtonColor: "#000000",
 //       });
 //     } catch (error) {
 //       console.error("Error deleting invoice:", error);
 //       Swal.fire({
 //         title: "Error!",
 //         text: "Failed to delete invoice",
 //         icon: "error",
 //         confirmButtonColor: "#000000",
 //       });
 //     }
 //   };
 //   const openPaymentDialog = (invoice: Invoice) => {
 //     setSelectedInvoice(invoice);
 //     setPaymentAmount("");
 //     setPaymentMethod("cash");
 //     setPaymentOpen(true);
 //   };
 //   const toggleInvoiceDetails = (invoiceId: string) => {
 //     if (expandedInvoice === invoiceId) {
 //       setExpandedInvoice(null);
 //     } else {
 //       setExpandedInvoice(invoiceId);
 //     }
 //   };
 //   const getMobileModalClass = () => {
 //     return isMobile
 //       ? "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-h-[90vh] overflow-y-auto rounded-xl shadow-lg w-[95vw]"
 //       : "";
 //   };
 //   return (
 //     <div className="flex min-h-screen bg-gray-50">
 //       <Sidebar />
 //       <main className="flex-1 lg:ml-64 md:ml-64 md:pt-0 overflow-auto pt-16 lg:pt-0">
 //         <div className="p-4 lg:p-6 max-w-7xl mx-auto w-full">
 //           <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
 //             <div className="w-full lg:w-auto">
 //               <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
 //                 Invoice Management
 //               </h1>
 //               <p className="text-gray-600 text-sm lg:text-base">
 //                 Create and manage customer invoices
 //               </p>
 //             </div>
 //             <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
 //               <Button
 //                 onClick={exportDetailedExcel}
 //                 variant="outline"
 //                 className="bg-white hover:bg-gray-50 text-gray-700 border-gray-300 w-full sm:w-auto justify-center"
 //                 size="sm"
 //               >
 //                 <Download className="w-4 h-4 mr-2" />
 //                 Export Excel
 //               </Button>
 //               <Dialog open={open} onOpenChange={setOpen}>
 //                 <DialogTrigger asChild>
 //                   <Button
 //                     className="bg-gray-900 hover:bg-gray-800 text-white w-full sm:w-auto justify-center"
 //                     size="sm"
 //                   >
 //                     <Plus className="w-4 h-4 mr-2" />
 //                     New Invoice
 //                   </Button>
 //                 </DialogTrigger>
 //                 <DialogContent
 //                   className={`bg-white border-gray-300 text-black w-full md:max-w-2xl ${getMobileModalClass()}`}
 //                 >
 //                   <DialogHeader className="border-b border-gray-200 pb-4">
 //                     <DialogTitle className="text-xl text-black">
 //                       Create New Invoice
 //                     </DialogTitle>
 //                   </DialogHeader>
 //                   <div className="space-y-4 mt-4">
 //                     <div className="space-y-2">
 //                       <label className="text-sm text-gray-700 mb-2 block">
 //                         Select Customer (Optional)
 //                       </label>
 //                       <Select
 //                         value={selectedCustomerId}
 //                         onValueChange={setSelectedCustomerId}
 //                       >
 //                         <SelectTrigger className="bg-white border-gray-300 text-black">
 //                           <SelectValue placeholder="Choose a customer" />
 //                         </SelectTrigger>
 //                         <SelectContent className="bg-white border-gray-300">
 //                           <SelectItem value="walk-in" className="text-black">
 //                             Walk-in Customer
 //                           </SelectItem>
 //                           {customers.length === 0 ? (
 //                             <SelectItem value="no-customers" disabled>
 //                               No customers available
 //                             </SelectItem>
 //                           ) : (
 //                             customers.map((customer) => (
 //                               <SelectItem
 //                                 key={customer.id}
 //                                 value={customer.id!}
 //                                 className="text-black"
 //                               >
 //                                 {customer.name}{" "}
 //                                 {customer.phone ? `(${customer.phone})` : ""}
 //                               </SelectItem>
 //                             ))
 //                           )}
 //                         </SelectContent>
 //                       </Select>
 //                     </div>
 //                     <div className="space-y-2">
 //                       <label className="text-sm text-gray-700 mb-2 block">
 //                         Select Product
 //                       </label>
 //                       <Select
 //                         value={selectedProductId}
 //                         onValueChange={setSelectedProductId}
 //                       >
 //                         <SelectTrigger className="bg-white border-gray-300 text-black">
 //                           <SelectValue placeholder="Choose a product" />
 //                         </SelectTrigger>
 //                         <SelectContent className="bg-white border-gray-300">
 //                           {products.length === 0 ? (
 //                             <SelectItem value="no-products" disabled>
 //                               No products available
 //                             </SelectItem>
 //                           ) : (
 //                             products
 //                               .filter((p) => p.quantity > 0)
 //                               .map((product) => (
 //                                 <SelectItem
 //                                   key={product.id}
 //                                   value={product.id!}
 //                                   className="text-black"
 //                                 >
 //                                   {product.name} (Stock: {product.quantity})
 //                                 </SelectItem>
 //                               ))
 //                           )}
 //                         </SelectContent>
 //                       </Select>
 //                     </div>
 //                     <div className="flex flex-col sm:flex-row gap-2">
 //                       <Input
 //                         type="number"
 //                         placeholder="Enter quantity"
 //                         value={selectedQuantity}
 //                         onChange={(e) => setSelectedQuantity(e.target.value)}
 //                         className="bg-white border-gray-300 text-black flex-1"
 //                         min="1"
 //                       />
 //                       <Button
 //                         onClick={handleAddItem}
 //                         className="bg-black hover:bg-gray-800 text-white sm:w-auto justify-center"
 //                       >
 //                         Add Item
 //                       </Button>
 //                     </div>
 //                     {items.length > 0 && (
 //                       <>
 //                         <div className="border border-gray-200 rounded-lg overflow-hidden">
 //                           <div className="overflow-x-auto">
 //                             <Table>
 //                               <TableHeader className="bg-gray-100">
 //                                 <TableRow>
 //                                   <TableHead className="text-black font-medium text-xs">
 //                                     Product
 //                                   </TableHead>
 //                                   <TableHead className="text-black font-medium text-xs w-20">
 //                                     Qty
 //                                   </TableHead>
 //                                   <TableHead className="text-black font-medium text-xs hidden xs:table-cell">
 //                                     Price
 //                                   </TableHead>
 //                                   <TableHead className="text-black font-medium text-xs">
 //                                     Total
 //                                   </TableHead>
 //                                   <TableHead className="text-black font-medium text-xs w-16">
 //                                     Action
 //                                   </TableHead>
 //                                 </TableRow>
 //                               </TableHeader>
 //                               <TableBody>
 //                                 {items.map((item, idx) => (
 //                                   <TableRow
 //                                     key={idx}
 //                                     className="border-t border-gray-100"
 //                                   >
 //                                     <TableCell className="text-black text-sm py-2">
 //                                       <div
 //                                         className="max-w-[120px] truncate"
 //                                         title={item.productName}
 //                                       >
 //                                         {item.productName}
 //                                       </div>
 //                                     </TableCell>
 //                                     <TableCell className="text-black text-sm py-2">
 //                                       {item.quantity}
 //                                     </TableCell>
 //                                     <TableCell className="text-black text-sm py-2 hidden xs:table-cell">
 //                                       PKR {item.price.toLocaleString()}
 //                                     </TableCell>
 //                                     <TableCell className="text-black font-semibold text-sm py-2">
 //                                       PKR {item.total.toLocaleString()}
 //                                     </TableCell>
 //                                     <TableCell className="py-2">
 //                                       <Button
 //                                         size="sm"
 //                                         variant="destructive"
 //                                         onClick={() => handleRemoveItem(idx)}
 //                                         className="bg-red-100 hover:bg-red-200 border-0 text-red-700 h-7 w-7 p-0"
 //                                       >
 //                                         ×
 //                                       </Button>
 //                                     </TableCell>
 //                                   </TableRow>
 //                                 ))}
 //                               </TableBody>
 //                             </Table>
 //                           </div>
 //                         </div>
 //                         <div className="space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
 //                           <div className="flex justify-between text-black text-sm">
 //                             <span>Subtotal:</span>
 //                             <span className="font-semibold">
 //                               PKR {subtotal.toLocaleString()}
 //                             </span>
 //                           </div>
 //                           <div>
 //                             <label className="text-sm text-gray-700 mb-2 block">
 //                               Discount (%)
 //                             </label>
 //                             <Input
 //                               type="number"
 //                               value={discountPercent}
 //                               onChange={(e) =>
 //                                 setDiscountPercent(
 //                                   Math.max(0, Number(e.target.value))
 //                                 )
 //                               }
 //                               className="bg-white border-gray-300 text-black"
 //                               min="0"
 //                               max="100"
 //                             />
 //                             <p className="text-xs text-gray-600 mt-1">
 //                               Discount: - PKR {discountAmount.toLocaleString()}
 //                             </p>
 //                           </div>
 //                           <div className="flex justify-between text-lg font-bold text-black pt-3 border-t border-gray-300">
 //                             <span>Total:</span>
 //                             <span>PKR {totalAmount.toLocaleString()}</span>
 //                           </div>
 //                         </div>
 //                         <div className="flex flex-col sm:flex-row gap-2">
 //                           <Button
 //                             onClick={handleSaveDraft}
 //                             className="flex-1 bg-gray-600 hover:bg-gray-700 text-white"
 //                             size="sm"
 //                           >
 //                             Save as Draft
 //                           </Button>
 //                           <Button
 //                             onClick={handleCreateInvoice}
 //                             className="flex-1 bg-black hover:bg-gray-800 text-white"
 //                             size="sm"
 //                           >
 //                             <Save className="w-4 h-4 mr-2" />
 //                             Create Invoice
 //                           </Button>
 //                         </div>
 //                       </>
 //                     )}
 //                     {items.length === 0 && (
 //                       <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">
 //                         <p className="text-gray-500 text-sm">
 //                           Add items to create invoice
 //                         </p>
 //                       </div>
 //                     )}
 //                   </div>
 //                 </DialogContent>
 //               </Dialog>
 //             </div>
 //           </div>
 //           <div className="flex flex-col lg:flex-row gap-4 mb-6">
 //             <div className="flex-1">
 //               <div className="relative max-w-md">
 //                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
 //                 <Input
 //                   placeholder="Search invoices by number, customer or status..."
 //                   value={searchTerm}
 //                   onChange={(e) => setSearchTerm(e.target.value)}
 //                   className="pl-10 bg-white border-gray-300 text-gray-900 placeholder-gray-500"
 //                 />
 //               </div>
 //             </div>
 //             <div className="flex gap-2">
 //               <Select
 //                 value={sortField}
 //                 onValueChange={(value: "date" | "total" | "status") =>
 //                   handleSort(value)
 //                 }
 //               >
 //                 <SelectTrigger className="bg-white border-gray-300 text-gray-900 w-40">
 //                   <SelectValue placeholder="Sort by" />
 //                 </SelectTrigger>
 //                 <SelectContent className="bg-white border-gray-300">
 //                   <SelectItem value="date" className="text-gray-900">
 //                     Date
 //                   </SelectItem>
 //                   <SelectItem value="total" className="text-gray-900">
 //                     Total Amount
 //                   </SelectItem>
 //                   <SelectItem value="status" className="text-gray-900">
 //                     Status
 //                   </SelectItem>
 //                 </SelectContent>
 //               </Select>
 //               <Button
 //                 variant="outline"
 //                 onClick={() =>
 //                   setSortDirection(sortDirection === "asc" ? "desc" : "asc")
 //                 }
 //                 className="bg-white border-gray-300 text-gray-900"
 //               >
 //                 <ArrowUpDown className="w-4 h-4" />
 //                 {sortDirection === "asc" ? "Asc" : "Desc"}
 //               </Button>
 //             </div>
 //           </div>
 //           {loading ? (
 //             <Card className="bg-white border-gray-200">
 //               <CardContent className="flex justify-center items-center py-12">
 //                 <div className="text-gray-600">Loading invoices...</div>
 //               </CardContent>
 //             </Card>
 //           ) : filteredInvoices.length === 0 ? (
 //             <Card className="bg-white border-gray-200">
 //               <CardContent className="text-center py-12">
 //                 <p className="text-gray-500 mb-4">
 //                   {searchTerm
 //                     ? "No invoices found matching your search"
 //                     : "No invoices yet"}
 //                 </p>
 //                 <p className="text-gray-400 text-sm">
 //                   {searchTerm
 //                     ? "Try adjusting your search terms"
 //                     : "Create your first invoice to get started"}
 //                 </p>
 //               </CardContent>
 //             </Card>
 //           ) : (
 //             <Card className="bg-white border-gray-200 overflow-hidden">
 //               <div className="overflow-x-auto">
 //                 <Table>
 //                   <TableHeader className="bg-gray-50 border-b border-gray-200">
 //                     <TableRow>
 //                       <TableHead className="text-gray-700 font-semibold text-xs py-3 w-[120px]">
 //                         Invoice #
 //                       </TableHead>
 //                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden sm:table-cell">
 //                         Customer
 //                       </TableHead>
 //                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden xs:table-cell w-16">
 //                         Items
 //                       </TableHead>
 //                       <TableHead className="text-gray-700 font-semibold text-xs py-3 w-24">
 //                         Total
 //                       </TableHead>
 //                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden md:table-cell w-24">
 //                         Paid
 //                       </TableHead>
 //                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden lg:table-cell w-28">
 //                         Remaining
 //                       </TableHead>
 //                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden xl:table-cell w-20">
 //                         Discount
 //                       </TableHead>
 //                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden md:table-cell w-24">
 //                         Status
 //                       </TableHead>
 //                       <TableHead className="text-gray-700 font-semibold text-xs py-3 hidden xl:table-cell w-40">
 //                         Date
 //                       </TableHead>
 //                       <TableHead className="text-gray-700 font-semibold text-xs py-3 w-32">
 //                         Actions
 //                       </TableHead>
 //                     </TableRow>
 //                   </TableHeader>
 //                   <TableBody>
 //   {filteredInvoices.map((invoice) => {
 //     const subtotal = invoice.items.reduce((sum, item) => sum + item.total, 0);
 //     const paidAmount = invoice.paidAmount || 0;
 //     const remainingAmount = invoice.remainingAmount || invoice.totalAmount - paidAmount;
 //     const isExpanded = expandedInvoice === invoice.id;
 //     return (
 //       <React.Fragment key={invoice.id}>
 //         {/* Main row */}
 //         <TableRow className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
 //           <TableCell className="py-3">
 //             <div className="text-gray-900 font-medium text-sm">{invoice.invoiceNumber}</div>
 //             {isMobile && (
 //               <div className="text-xs text-gray-500 mt-1">{invoice.customerName || "Walk-in"}</div>
 //             )}
 //           </TableCell>
 //           <TableCell className="py-3 hidden sm:table-cell">
 //             <div className="text-gray-700 text-sm max-w-[120px] truncate" title={invoice.customerName || "Walk-in"}>
 //               {invoice.customerName || "Walk-in"}
 //             </div>
 //           </TableCell>
 //           <TableCell className="py-3 hidden xs:table-cell">
 //             <span className="text-gray-700 text-sm bg-gray-100 px-2 py-1 rounded-full">{invoice.items.length}</span>
 //           </TableCell>
 //           <TableCell className="py-3">
 //             <span className="text-gray-900 font-semibold text-sm">PKR {invoice.totalAmount.toLocaleString()}</span>
 //           </TableCell>
 //           <TableCell className="py-3 hidden md:table-cell">
 //             <span className="text-green-600 font-semibold text-sm">PKR {paidAmount.toLocaleString()}</span>
 //           </TableCell>
 //           <TableCell className="py-3 hidden lg:table-cell">
 //             <span className="text-red-600 font-semibold text-sm">PKR {remainingAmount.toLocaleString()}</span>
 //           </TableCell>
 //           <TableCell className="py-3 hidden xl:table-cell">
 //             <span className="text-gray-700 text-sm">{invoice.discountPercent || 0}%</span>
 //           </TableCell>
 //           <TableCell className="py-3 hidden md:table-cell">
 //             <span
 //               className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
 //                 invoice.status === "paid"
 //                   ? "bg-green-100 text-green-800"
 //                   : invoice.status === "partial"
 //                   ? "bg-blue-100 text-blue-800"
 //                   : invoice.status === "sent"
 //                   ? "bg-yellow-100 text-yellow-800"
 //                   : "bg-gray-100 text-gray-800"
 //               }`}
 //             >
 //               {invoice.status}
 //             </span>
 //           </TableCell>
 //           <TableCell className="py-3 hidden xl:table-cell">
 //             <span className="text-gray-600 text-xs">
 //               {invoice.createdAt ? new Date(invoice.createdAt).toLocaleDateString() : "N/A"}
 //             </span>
 //           </TableCell>
 //           <TableCell className="py-3">
 //             <div className="flex items-center gap-1">
 //               {isMobile && (
 //                 <Button
 //                   size="sm"
 //                   variant="ghost"
 //                   onClick={() => toggleInvoiceDetails(invoice.id!)}
 //                   className="h-8 w-8 p-0 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
 //                   title="View Details"
 //                 >
 //                   {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
 //                 </Button>
 //               )}
 //               <Button
 //                 size="sm"
 //                 variant="ghost"
 //                 onClick={() => handleEdit(invoice)}
 //                 className="h-8 w-8 p-0 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
 //                 title="Edit"
 //               >
 //                 <Edit className="w-4 h-4" />
 //               </Button>
 //               {invoice.status !== "paid" && (
 //                 <>
 //                   <Button
 //                     size="sm"
 //                     variant="ghost"
 //                     onClick={() => openPaymentDialog(invoice)}
 //                     className="h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50"
 //                     title="Add Payment"
 //                   >
 //                     <DollarSign className="w-4 h-4" />
 //                   </Button>
 //                   {invoice.remainingAmount > 0 && (
 //                     <Button
 //                       size="sm"
 //                       variant="ghost"
 //                       onClick={() => handleMarkAsPaid(invoice)}
 //                       className="h-8 w-8 p-0 text-gray-600 hover:text-green-600 hover:bg-green-50"
 //                       title="Mark as Paid"
 //                     >
 //                       <CheckCircle className="w-4 h-4" />
 //                     </Button>
 //                   )}
 //                 </>
 //               )}
 //               <Button
 //                 size="sm"
 //                 variant="ghost"
 //                 onClick={() => {
 //                   setSelectedInvoice(invoice);
 //                   setPrintOpen(true);
 //                 }}
 //                 className="h-8 w-8 p-0 text-gray-600 hover:text-blue-600 hover:bg-blue-50"
 //                 title="Print"
 //               >
 //                 <Printer className="w-4 h-4" />
 //               </Button>
 //               <Button
 //                 size="sm"
 //                 variant="ghost"
 //                 onClick={() => handleDelete(invoice.id!)}
 //                 className="h-8 w-8 p-0 text-gray-600 hover:text-red-600 hover:bg-red-50"
 //                 title="Delete"
 //               >
 //                 <Trash2 className="w-4 h-4" />
 //               </Button>
 //             </div>
 //           </TableCell>
 //         </TableRow>
 //         {/* Mobile expanded details row */}
 //         {isMobile && isExpanded && (
 //           <TableRow className="bg-gray-50">
 //             <TableCell colSpan={10} className="p-4">
 //               <div className="grid grid-cols-2 gap-4 text-sm">
 //                 <div className="space-y-2">
 //                   <div>
 //                     <p className="font-semibold text-gray-700">Items:</p>
 //                     <p className="text-gray-900">{invoice.items.length}</p>
 //                   </div>
 //                   <div>
 //                     <p className="font-semibold text-gray-700">Paid:</p>
 //                     <p className="text-green-600">PKR {paidAmount.toLocaleString()}</p>
 //                   </div>
 //                   <div>
 //                     <p className="font-semibold text-gray-700">Discount:</p>
 //                     <p className="text-gray-900">{invoice.discountPercent || 0}%</p>
 //                   </div>
 //                 </div>
 //                 <div className="space-y-2">
 //                   <div>
 //                     <p className="font-semibold text-gray-700">Remaining:</p>
 //                     <p className="text-red-600">PKR {remainingAmount.toLocaleString()}</p>
 //                   </div>
 //                   <div>
 //                     <p className="font-semibold text-gray-700">Status:</p>
 //                     <span
 //                       className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
 //                         invoice.status === "paid"
 //                           ? "bg-green-100 text-green-800"
 //                           : invoice.status === "partial"
 //                           ? "bg-blue-100 text-blue-800"
 //                           : invoice.status === "sent"
 //                           ? "bg-yellow-100 text-yellow-800"
 //                           : "bg-gray-100 text-gray-800"
 //                       }`}
 //                     >
 //                       {invoice.status}
 //                     </span>
 //                   </div>
 //                   <div>
 //                     <p className="font-semibold text-gray-700">Date:</p>
 //                     <p className="text-gray-600 text-xs">
 //                       {invoice.createdAt ? new Date(invoice.createdAt).toLocaleDateString() : "N/A"}
 //                     </p>
 //                   </div>
 //                 </div>
 //               </div>
 //             </TableCell>
 //           </TableRow>
 //         )}
 //       </React.Fragment>
 //     );
 //   })}
 // </TableBody>
 //                 </Table>
 //               </div>
 //             </Card>
 //           )}
 //           <Dialog open={editOpen} onOpenChange={setEditOpen}>
 //             <DialogContent
 //               className={`bg-white border-gray-300 text-black w-full md:max-w-2xl ${getMobileModalClass()}`}
 //             >
 //               <DialogHeader className="border-b border-gray-200 pb-4">
 //                 <DialogTitle className="text-xl text-black">
 //                   Edit Invoice
 //                 </DialogTitle>
 //               </DialogHeader>
 //               <div className="space-y-4 mt-4">
 //                 <div className="space-y-2">
 //                   <label className="text-sm text-gray-700 mb-2 block">
 //                     Select Customer (Optional)
 //                   </label>
 //                   <Select
 //                     value={editSelectedCustomerId}
 //                     onValueChange={setEditSelectedCustomerId}
 //                   >
 //                     <SelectTrigger className="bg-white border-gray-300 text-black">
 //                       <SelectValue placeholder="Choose a customer" />
 //                     </SelectTrigger>
 //                     <SelectContent className="bg-white border-gray-300">
 //                       <SelectItem value="walk-in" className="text-black">
 //                         Walk-in Customer
 //                       </SelectItem>
 //                       {customers.length === 0 ? (
 //                         <SelectItem value="no-customers" disabled>
 //                           No customers available
 //                         </SelectItem>
 //                       ) : (
 //                         customers.map((customer) => (
 //                           <SelectItem
 //                             key={customer.id}
 //                             value={customer.id!}
 //                             className="text-black"
 //                           >
 //                             {customer.name}{" "}
 //                             {customer.phone ? `(${customer.phone})` : ""}
 //                           </SelectItem>
 //                         ))
 //                       )}
 //                     </SelectContent>
 //                   </Select>
 //                 </div>
 //                 <div className="space-y-2">
 //                   <label className="text-sm text-gray-700 mb-2 block">
 //                     Select Product
 //                   </label>
 //                   <Select
 //                     value={editSelectedProductId}
 //                     onValueChange={setEditSelectedProductId}
 //                   >
 //                     <SelectTrigger className="bg-white border-gray-300 text-black">
 //                       <SelectValue placeholder="Choose a product" />
 //                     </SelectTrigger>
 //                     <SelectContent className="bg-white border-gray-300">
 //                       {products.length === 0 ? (
 //                         <SelectItem value="no-products" disabled>
 //                           No products available
 //                         </SelectItem>
 //                       ) : (
 //                         products
 //                           .filter((p) => p.quantity > 0)
 //                           .map((product) => (
 //                             <SelectItem
 //                               key={product.id}
 //                               value={product.id!}
 //                               className="text-black"
 //                             >
 //                               {product.name} (Stock: {product.quantity})
 //                             </SelectItem>
 //                           ))
 //                       )}
 //                     </SelectContent>
 //                   </Select>
 //                 </div>
 //                 <div className="flex flex-col sm:flex-row gap-2">
 //                   <Input
 //                     type="number"
 //                     placeholder="Enter quantity"
 //                     value={editSelectedQuantity}
 //                     onChange={(e) => setEditSelectedQuantity(e.target.value)}
 //                     className="bg-white border-gray-300 text-black flex-1"
 //                     min="1"
 //                   />
 //                   <Button
 //                     onClick={handleEditAddItem}
 //                     className="bg-black hover:bg-gray-800 text-white sm:w-auto justify-center"
 //                   >
 //                     Add Item
 //                   </Button>
 //                 </div>
 //                 {editItems.length > 0 && (
 //                   <>
 //                     <div className="border border-gray-200 rounded-lg overflow-hidden">
 //                       <div className="overflow-x-auto">
 //                         <Table>
 //                           <TableHeader className="bg-gray-100">
 //                             <TableRow>
 //                               <TableHead className="text-black font-medium text-xs">
 //                                 Product
 //                               </TableHead>
 //                               <TableHead className="text-black font-medium text-xs w-24">
 //                                 Qty
 //                               </TableHead>
 //                               <TableHead className="text-black font-medium text-xs hidden xs:table-cell">
 //                                 Price
 //                               </TableHead>
 //                               <TableHead className="text-black font-medium text-xs">
 //                                 Total
 //                               </TableHead>
 //                               <TableHead className="text-black font-medium text-xs w-16">
 //                                 Action
 //                               </TableHead>
 //                             </TableRow>
 //                           </TableHeader>
 //                           <TableBody>
 //                             {editItems.map((item, idx) => (
 //                               <TableRow
 //                                 key={idx}
 //                                 className="border-t border-gray-100"
 //                               >
 //                                 <TableCell className="text-black text-sm py-2">
 //                                   <div
 //                                     className="max-w-[120px] truncate"
 //                                     title={item.productName}
 //                                   >
 //                                     {item.productName}
 //                                   </div>
 //                                 </TableCell>
 //                                 <TableCell className="text-black text-sm py-2">
 //                                   <Input
 //                                     type="number"
 //                                     value={item.quantity}
 //                                     onChange={(e) =>
 //                                       handleEditItemQuantity(
 //                                         idx,
 //                                         Math.max(1, Number(e.target.value))
 //                                       )
 //                                     }
 //                                     className="w-20 bg-white border-gray-300 text-black text-xs h-7"
 //                                     min={1}
 //                                   />
 //                                 </TableCell>
 //                                 <TableCell className="text-black text-sm py-2 hidden xs:table-cell">
 //                                   PKR {item.price.toLocaleString()}
 //                                 </TableCell>
 //                                 <TableCell className="text-black font-semibold text-sm py-2">
 //                                   PKR {item.total.toLocaleString()}
 //                                 </TableCell>
 //                                 <TableCell className="py-2">
 //                                   <Button
 //                                     size="sm"
 //                                     variant="destructive"
 //                                     onClick={() => handleEditRemoveItem(idx)}
 //                                     className="bg-red-100 hover:bg-red-200 border-0 text-red-700 h-7 w-7 p-0"
 //                                   >
 //                                     ×
 //                                   </Button>
 //                                 </TableCell>
 //                               </TableRow>
 //                             ))}
 //                           </TableBody>
 //                         </Table>
 //                       </div>
 //                     </div>
 //                     <div className="space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
 //                       <div className="flex justify-between text-black text-sm">
 //                         <span>Subtotal:</span>
 //                         <span className="font-semibold">
 //                           PKR {editSubtotal.toLocaleString()}
 //                         </span>
 //                       </div>
 //                       <div>
 //                         <label className="text-sm text-gray-700 mb-2 block">
 //                           Discount (%)
 //                         </label>
 //                         <Input
 //                           type="number"
 //                           value={editDiscountPercent}
 //                           onChange={(e) =>
 //                             setEditDiscountPercent(
 //                               Math.max(0, Number(e.target.value))
 //                             )
 //                           }
 //                           className="bg-white border-gray-300 text-black"
 //                           min="0"
 //                           max="100"
 //                         />
 //                         <p className="text-xs text-gray-600 mt-1">
 //                           Discount: - PKR {editDiscountAmount.toLocaleString()}
 //                         </p>
 //                       </div>
 //                       <div className="flex justify-between text-lg font-bold text-black pt-3 border-t border-gray-300">
 //                         <span>Total:</span>
 //                         <span>PKR {editTotalAmount.toLocaleString()}</span>
 //                       </div>
 //                     </div>
 //                   </>
 //                 )}
 //                 <Button
 //                   onClick={handleEditSubmit}
 //                   className="w-full bg-black hover:bg-gray-800 text-white"
 //                   disabled={editItems.length === 0}
 //                 >
 //                   Update Invoice
 //                 </Button>
 //               </div>
 //             </DialogContent>
 //           </Dialog>
 //           <Dialog open={paymentOpen} onOpenChange={setPaymentOpen}>
 //             <DialogContent
 //               className={`bg-white border-gray-300 text-black w-full md:max-w-md ${getMobileModalClass()}`}
 //             >
 //               <DialogHeader className="border-b border-gray-200 pb-4">
 //                 <DialogTitle className="text-xl text-black">
 //                   Record Payment
 //                 </DialogTitle>
 //               </DialogHeader>
 //               {selectedInvoice && (
 //                 <div className="space-y-4 mt-4">
 //                   <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-2">
 //                     <p className="text-sm text-black">
 //                       <span className="font-semibold">Invoice:</span>{" "}
 //                       {selectedInvoice.invoiceNumber}
 //                     </p>
 //                     <p className="text-sm text-black">
 //                       <span className="font-semibold">Customer:</span>{" "}
 //                       {selectedInvoice.customerName || "Walk-in"}
 //                     </p>
 //                     <p className="text-sm text-black">
 //                       <span className="font-semibold">Total Amount:</span> PKR{" "}
 //                       {selectedInvoice.totalAmount.toLocaleString()}
 //                     </p>
 //                     <p className="text-sm text-black">
 //                       <span className="font-semibold">Paid Amount:</span> PKR{" "}
 //                       {(selectedInvoice.paidAmount || 0).toLocaleString()}
 //                     </p>
 //                     <p className="text-sm text-black">
 //                       <span className="font-semibold">Remaining:</span> PKR{" "}
 //                       {(
 //                         selectedInvoice.remainingAmount ||
 //                         selectedInvoice.totalAmount -
 //                           (selectedInvoice.paidAmount || 0)
 //                       ).toLocaleString()}
 //                     </p>
 //                   </div>
 //                   <div>
 //                     <label className="text-sm text-gray-700 mb-2 block">
 //                       Payment Amount (PKR)
 //                     </label>
 //                     <Input
 //                       type="number"
 //                       placeholder="0"
 //                       value={paymentAmount}
 //                       onChange={(e) => setPaymentAmount(e.target.value)}
 //                       className="bg-white border-gray-300 text-black"
 //                       min="0"
 //                       max={
 //                         selectedInvoice.remainingAmount ||
 //                         selectedInvoice.totalAmount -
 //                           (selectedInvoice.paidAmount || 0)
 //                       }
 //                     />
 //                     <p className="text-xs text-gray-500 mt-1">
 //                       Maximum allowed: PKR{" "}
 //                       {(
 //                         selectedInvoice.remainingAmount ||
 //                         selectedInvoice.totalAmount -
 //                           (selectedInvoice.paidAmount || 0)
 //                       ).toLocaleString()}
 //                     </p>
 //                   </div>
 //                   <div>
 //                     <label className="text-sm text-gray-700 mb-2 block">
 //                       Payment Method
 //                     </label>
 //                     <Select
 //                       value={paymentMethod}
 //                       onValueChange={(value: "cash" | "card" | "bank") =>
 //                         setPaymentMethod(value)
 //                       }
 //                     >
 //                       <SelectTrigger className="bg-white border-gray-300 text-black">
 //                         <SelectValue placeholder="Select payment method" />
 //                       </SelectTrigger>
 //                       <SelectContent className="bg-white border-gray-300">
 //                         <SelectItem value="cash" className="text-black">
 //                           Cash
 //                         </SelectItem>
 //                         <SelectItem value="card" className="text-black">
 //                           Card
 //                         </SelectItem>
 //                         <SelectItem value="bank" className="text-black">
 //                           Bank Transfer
 //                         </SelectItem>
 //                       </SelectContent>
 //                     </Select>
 //                   </div>
 //                   <Button
 //                     onClick={handlePayment}
 //                     className="w-full bg-black hover:bg-gray-800 text-white"
 //                   >
 //                     Record Payment
 //                   </Button>
 //                 </div>
 //               )}
 //             </DialogContent>
 //           </Dialog>
 //           <Dialog open={printOpen} onOpenChange={setPrintOpen}>
 //             <DialogContent
 //               className={`bg-white border-gray-300 text-black w-full max-w-3xl p-0 ${
 //                 isMobile
 //                   ? "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-h-[90vh] overflow-y-auto rounded-xl shadow-lg w-[95vw]"
 //                   : ""
 //               }`}
 //             >
 //               <DialogHeader className="sr-only">
 //                 <DialogTitle>Print Invoice</DialogTitle>
 //               </DialogHeader>
 //               {selectedInvoice && (
 //                 <div className="p-4 lg:p-8 bg-white text-black print:p-0 min-w-0 overflow-x-auto">
 //                   <div className="w-full">
 //                     {/* Normal screen content - hidden during print */}
 //                     <div className="print:hidden">
 //                       {/* Regular screen content */}
 //                       <div className="mb-6 lg:mb-8 pb-4 lg:pb-6 border-b-2 border-gray-300">
 //                         <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
 //                           <div>
 //                             <h1 className="text-2xl lg:text-3xl font-bold text-black">
 //                               INVOICE
 //                             </h1>
 //                             <p className="text-gray-600 mt-2 text-sm lg:text-base">
 //                               Professional Invoice Billing
 //                             </p>
 //                           </div>
 //                           <div className="text-left lg:text-right">
 //                             <div className="border-2 border-blue-600 rounded-lg p-3 text-center">
 //                               <p className="text-base lg:text-lg font-bold text-blue-600">
 //                                 {storeProfile?.storeName || "Store Name"}
 //                               </p>
 //                               <p className="text-sm text-blue-600">
 //                                 {storeProfile?.phone || "0300-0000000"}
 //                               </p>
 //                             </div>
 //                           </div>
 //                         </div>
 //                       </div>
 //                       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8">
 //                         <div>
 //                           <h3 className="font-bold text-base lg:text-lg mb-2 text-black">
 //                             Invoice Details
 //                           </h3>
 //                           <p className="text-xs lg:text-sm text-gray-700">
 //                             <span className="font-semibold">Invoice #:</span>{" "}
 //                             {selectedInvoice.invoiceNumber}
 //                           </p>
 //                           <p className="text-xs lg:text-sm text-gray-700">
 //                             <span className="font-semibold">Date:</span>{" "}
 //                             {selectedInvoice.createdAt
 //                               ? new Date(
 //                                   selectedInvoice.createdAt
 //                                 ).toLocaleDateString()
 //                               : "N/A"}
 //                           </p>
 //                           <p className="text-xs lg:text-sm text-gray-700">
 //                             <span className="font-semibold">Time:</span>{" "}
 //                             {selectedInvoice.createdAt
 //                               ? new Date(
 //                                   selectedInvoice.createdAt
 //                                 ).toLocaleTimeString()
 //                               : "N/A"}
 //                           </p>
 //                           <p className="text-xs lg:text-sm text-gray-700">
 //                             <span className="font-semibold">Customer:</span>{" "}
 //                             {selectedInvoice.customerName || "Walk-in Customer"}
 //                           </p>
 //                           <p className="text-xs lg:text-sm text-gray-700">
 //                             <span className="font-semibold">Status:</span>{" "}
 //                             {selectedInvoice.status.toUpperCase()}
 //                           </p>
 //                         </div>
 //                         <div className="text-left lg:text-right">
 //                           <h3 className="font-bold text-base lg:text-lg mb-2 text-black">
 //                             {storeProfile?.storeName || "Store Name"}
 //                           </h3>
 //                           <p className="text-xs lg:text-sm text-gray-600">
 //                             Premium Business Suite
 //                           </p>
 //                           <p className="text-xs lg:text-sm text-gray-600 mt-4">
 //                             Generated on {new Date().toLocaleDateString()}
 //                           </p>
 //                         </div>
 //                       </div>
 //                     </div>
 //                     {/* Print-only content - visible ONLY during printing */}
 //                     <div className="hidden print:block print-only-content">
 //                       {/* You can add any content here that should appear ONLY in print */}
 //                       <div className="mb-6 border-b-2 border-black pb-4">
 //                         <div className="flex justify-between items-center">
 //                           <div>
 //                             <h2 className="text-3xl font-bold">INVOICE RECEIPT</h2>
 //                             <p className="text-sm">Official Document</p>
 //                           </div>
 //                           <div className="text-right">
 //                             <p className="font-bold text-lg">{storeProfile?.storeName || "Store Name"}</p>
 //                             <p className="text-sm">{storeProfile?.phone || "0300-0000000"}</p>
 //                           </div>
 //                         </div>
 //                       </div>
 //                       <div className="mb-6">
 //                         <p><strong>Invoice #:</strong> {selectedInvoice.invoiceNumber}</p>
 //                         <p><strong>Date:</strong> {selectedInvoice.createdAt ? new Date(selectedInvoice.createdAt).toLocaleDateString() : "N/A"}</p>
 //                         <p><strong>Customer:</strong> {selectedInvoice.customerName || "Walk-in Customer"}</p>
 //                       </div>
 //                     </div>
 //                     {/* Items table - visible both on screen and print */}
 //                     <div className="overflow-x-auto">
 //                       <table className="w-full mb-6 lg:mb-8 border-collapse text-sm lg:text-base min-w-full">
 //                         <thead>
 //                           <tr className="bg-black text-white print:bg-gray-800">
 //                             <th className="text-left p-2 lg:p-3 font-bold text-sm w-auto">
 //                               Product Name
 //                             </th>
 //                             <th className="text-center p-2 lg:p-3 font-bold text-sm w-[15%]">
 //                               Quantity
 //                             </th>
 //                             <th className="text-right p-2 lg:p-3 font-bold text-sm hidden sm:table-cell w-[20%]">
 //                               Unit Price
 //                             </th>
 //                             <th className="text-right p-2 lg:p-3 font-bold text-sm w-[20%]">
 //                               Total
 //                             </th>
 //                           </tr>
 //                         </thead>
 //                         <tbody>
 //                           {selectedInvoice.items.map((item, idx) => (
 //                             <tr
 //                               key={idx}
 //                               className="border-b border-gray-300"
 //                             >
 //                               <td className="p-2 lg:p-3 text-black text-sm">
 //                                 {item.productName}
 //                               </td>
 //                               <td className="p-2 lg:p-3 text-center text-black font-semibold text-sm">
 //                                 {item.quantity}
 //                               </td>
 //                               <td className="p-2 lg:p-3 text-right text-black hidden sm:table-cell text-sm">
 //                                 PKR {item.price.toLocaleString()}
 //                               </td>
 //                               <td className="p-2 lg:p-3 text-right text-black font-bold text-sm">
 //                                 PKR {item.total.toLocaleString()}
 //                               </td>
 //                             </tr>
 //                           ))}
 //                         </tbody>
 //                       </table>
 //                     </div>
 //                     <div className="flex justify-center mb-6 lg:mb-8">
 //                       <div className="w-full sm:max-w-sm lg:w-96">
 //                         <div className="flex justify-between py-2 border-t-2 border-gray-300">
 //                           <span className="font-semibold text-gray-700 text-sm">
 //                             Subtotal:
 //                           </span>
 //                           <span className="text-black text-sm">
 //                             PKR{" "}
 //                             {selectedInvoice.items
 //                               .reduce((sum, item) => sum + item.total, 0)
 //                               .toLocaleString()}
 //                           </span>
 //                         </div>
 //                         {(selectedInvoice.discountPercent || 0) > 0 && (
 //                           <div className="flex justify-between py-2 text-red-600 text-sm">
 //                             <span className="font-semibold">
 //                               Discount ({selectedInvoice.discountPercent}%):
 //                             </span>
 //                             <span>
 //                               - PKR{" "}
 //                               {(
 //                                 (selectedInvoice.items.reduce(
 //                                   (sum, item) => sum + item.total,
 //                                   0
 //                                 ) *
 //                                   selectedInvoice.discountPercent!) /
 //                                 100
 //                               ).toLocaleString()}
 //                             </span>
 //                           </div>
 //                         )}
 //                         <div className="flex justify-between py-3 text-base lg:text-lg font-bold bg-gray-100 px-3 rounded border-b-2 border-gray-300">
 //                           <span className="text-black">Total Amount:</span>
 //                           <span className="text-black">
 //                             PKR {selectedInvoice.totalAmount.toLocaleString()}
 //                           </span>
 //                         </div>
 //                         {(selectedInvoice.paidAmount || 0) > 0 && (
 //                           <>
 //                             <div className="flex justify-between py-2 text-green-600 border-t border-gray-300 text-sm">
 //                               <span className="font-semibold">
 //                                 Paid Amount:
 //                               </span>
 //                               <span>
 //                                 PKR{" "}
 //                                 {(
 //                                   selectedInvoice.paidAmount || 0
 //                                 ).toLocaleString()}
 //                               </span>
 //                             </div>
 //                             <div className="flex justify-between py-2 text-red-600 text-sm">
 //                               <span className="font-semibold">
 //                                 Remaining Amount:
 //                               </span>
 //                               <span>
 //                                 PKR{" "}
 //                                 {(
 //                                   selectedInvoice.remainingAmount ||
 //                                   selectedInvoice.totalAmount -
 //                                     (selectedInvoice.paidAmount || 0)
 //                                 ).toLocaleString()}
 //                               </span>
 //                             </div>
 //                           </>
 //                         )}
 //                       </div>
 //                     </div>
 //                     <div className="border-t-2 border-gray-300 pt-4 lg:pt-6 text-center text-xs lg:text-sm text-gray-600">
 //                       <p className="mb-2">Thank you for your business!</p>
 //                       <p>
 //                         This is a computer-generated invoice - No signature
 //                         required
 //                       </p>
 //                     </div>
 //                     <div className="flex flex-col lg:flex-row gap-3 mt-6 lg:mt-8 no-print print:hidden">
 //                       <Button
 //                         onClick={() => window.print()}
 //                         className="flex-1 bg-black hover:bg-gray-800 text-white"
 //                       >
 //                         Print Invoice
 //                       </Button>
 //                       <Button
 //                         onClick={() => setPrintOpen(false)}
 //                         variant="outline"
 //                         className="flex-1 border-gray-300"
 //                       >
 //                         Close
 //                       </Button>
 //                     </div>
 //                   </div>
 //                 </div>
 //               )}
 //             </DialogContent>
 //           </Dialog>
 //         </div>
 //       </main>
 //     </div>
 //   );
 // }
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__3af43e49._.js.map