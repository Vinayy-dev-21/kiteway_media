(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/hero/HeroPlaneCanvas.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HeroPlaneCanvas
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.31_@types+node@22_ec8f8780483aaf79166711281216e79f/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$drei$40$10$2e$7$2e$9_$40$r_2799a8ff98cc3d0aef7f19b094be71bc$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Environment$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+drei@10.7.9_@r_2799a8ff98cc3d0aef7f19b094be71bc/node_modules/@react-three/drei/core/Environment.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$drei$40$10$2e$7$2e$9_$40$r_2799a8ff98cc3d0aef7f19b094be71bc$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Lightformer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+drei@10.7.9_@r_2799a8ff98cc3d0aef7f19b094be71bc/node_modules/@react-three/drei/core/Lightformer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$drei$40$10$2e$7$2e$9_$40$r_2799a8ff98cc3d0aef7f19b094be71bc$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+drei@10.7.9_@r_2799a8ff98cc3d0aef7f19b094be71bc/node_modules/@react-three/drei/core/Sparkles.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$8$2e$2_$40$t_a66dcc75265ffb96b1e1f9b3a1b37a44$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+fiber@9.8.2_@t_a66dcc75265ffb96b1e1f9b3a1b37a44/node_modules/@react-three/fiber/dist/react-three-fiber.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$8$2e$2_$40$t_a66dcc75265ffb96b1e1f9b3a1b37a44$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+fiber@9.8.2_@t_a66dcc75265ffb96b1e1f9b3a1b37a44/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.31_@types+node@22_ec8f8780483aaf79166711281216e79f/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$175$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/three@0.175.0/node_modules/three/build/three.core.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function PaperPlaneModel(param) {
    let { pointer } = param;
    _s();
    const groupRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const orbitRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const planeGeometry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "PaperPlaneModel.useMemo[planeGeometry]": ()=>{
            const geom = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$175$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]();
            // Classic folded paper-plane vertices: nose at +Z, tail at -Z
            const nose = [
                0,
                0.08,
                1.85
            ];
            const tailCenter = [
                0,
                0.02,
                -1.25
            ];
            const keelBottom = [
                0,
                -0.52,
                -0.88
            ];
            const leftWingTip = [
                -1.55,
                0.24,
                -1.15
            ];
            const rightWingTip = [
                1.55,
                0.24,
                -1.15
            ];
            const leftFold = [
                -0.28,
                -0.02,
                -1.18
            ];
            const rightFold = [
                0.28,
                -0.02,
                -1.18
            ];
            const vertices = new Float32Array([
                // Left outer wing
                ...nose,
                ...leftWingTip,
                ...leftFold,
                // Right outer wing
                ...nose,
                ...rightFold,
                ...rightWingTip,
                // Left inner keel
                ...nose,
                ...leftFold,
                ...keelBottom,
                // Right inner keel
                ...nose,
                ...keelBottom,
                ...rightFold,
                // Tail stabilizer bridge
                ...tailCenter,
                ...keelBottom,
                ...leftFold,
                ...tailCenter,
                ...rightFold,
                ...keelBottom
            ]);
            geom.setAttribute('position', new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$175$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](vertices, 3));
            geom.computeVertexNormals();
            return geom;
        }
    }["PaperPlaneModel.useMemo[planeGeometry]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PaperPlaneModel.useEffect": ()=>{
            return ({
                "PaperPlaneModel.useEffect": ()=>{
                    planeGeometry.dispose();
                }
            })["PaperPlaneModel.useEffect"];
        }
    }["PaperPlaneModel.useEffect"], [
        planeGeometry
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$8$2e$2_$40$t_a66dcc75265ffb96b1e1f9b3a1b37a44$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "PaperPlaneModel.useFrame": (state, rawDelta)=>{
            const delta = Math.min(rawDelta, 0.05);
            const t = state.clock.elapsedTime;
            if (groupRef.current) {
                const targetRotX = -0.22 + pointer.current.y * 0.14 + Math.sin(t * 0.65) * 0.04;
                const targetRotY = -0.58 + pointer.current.x * 0.22 + Math.cos(t * 0.45) * 0.07;
                const targetRotZ = 0.14 - pointer.current.x * 0.08 + Math.sin(t * 0.55) * 0.035;
                groupRef.current.rotation.x = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$175$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(groupRef.current.rotation.x, targetRotX, delta * 2.5);
                groupRef.current.rotation.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$175$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(groupRef.current.rotation.y, targetRotY, delta * 2.5);
                groupRef.current.rotation.z = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$175$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(groupRef.current.rotation.z, targetRotZ, delta * 2.5);
                groupRef.current.position.y = Math.sin(t * 0.85) * 0.14;
            }
            if (orbitRef.current) {
                orbitRef.current.rotation.z += delta * 0.08;
                orbitRef.current.rotation.y = Math.sin(t * 0.25) * 0.18;
            }
        }
    }["PaperPlaneModel.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        position: [
            0.15,
            0.05,
            0
        ],
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                ref: groupRef,
                scale: 1.12,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                    geometry: planeGeometry,
                    castShadow: true,
                    receiveShadow: true,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshPhysicalMaterial", {
                        color: "#ff6a00",
                        emissive: "#521a00",
                        emissiveIntensity: 0.28,
                        roughness: 0.26,
                        metalness: 0.18,
                        clearcoat: 0.72,
                        clearcoatRoughness: 0.2,
                        side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$175$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"]
                    }, void 0, false, {
                        fileName: "[project]/src/components/hero/HeroPlaneCanvas.tsx",
                        lineNumber: 73,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/hero/HeroPlaneCanvas.tsx",
                    lineNumber: 72,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/hero/HeroPlaneCanvas.tsx",
                lineNumber: 71,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                ref: orbitRef,
                rotation: [
                    0.62,
                    -0.35,
                    0.25
                ],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("torusGeometry", {
                                args: [
                                    2.35,
                                    0.012,
                                    16,
                                    120,
                                    Math.PI * 1.15
                                ]
                            }, void 0, false, {
                                fileName: "[project]/src/components/hero/HeroPlaneCanvas.tsx",
                                lineNumber: 89,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                color: "#e6dfd5",
                                metalness: 0.92,
                                roughness: 0.16
                            }, void 0, false, {
                                fileName: "[project]/src/components/hero/HeroPlaneCanvas.tsx",
                                lineNumber: 90,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/hero/HeroPlaneCanvas.tsx",
                        lineNumber: 88,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                        rotation: [
                            0.45,
                            0.8,
                            1.4
                        ],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("torusGeometry", {
                                args: [
                                    2.65,
                                    0.008,
                                    12,
                                    100,
                                    Math.PI * 0.85
                                ]
                            }, void 0, false, {
                                fileName: "[project]/src/components/hero/HeroPlaneCanvas.tsx",
                                lineNumber: 93,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                color: "#b89882",
                                metalness: 0.88,
                                roughness: 0.22
                            }, void 0, false, {
                                fileName: "[project]/src/components/hero/HeroPlaneCanvas.tsx",
                                lineNumber: 94,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/hero/HeroPlaneCanvas.tsx",
                        lineNumber: 92,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/hero/HeroPlaneCanvas.tsx",
                lineNumber: 87,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$drei$40$10$2e$7$2e$9_$40$r_2799a8ff98cc3d0aef7f19b094be71bc$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sparkles"], {
                count: 24,
                scale: [
                    6.2,
                    4.4,
                    3.6
                ],
                size: 2.2,
                speed: 0.28,
                opacity: 0.65,
                color: "#ff7e24"
            }, void 0, false, {
                fileName: "[project]/src/components/hero/HeroPlaneCanvas.tsx",
                lineNumber: 99,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/hero/HeroPlaneCanvas.tsx",
        lineNumber: 70,
        columnNumber: 5
    }, this);
}
_s(PaperPlaneModel, "B5e3MwsBQcFMBydOedFbW/+Q/lI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$8$2e$2_$40$t_a66dcc75265ffb96b1e1f9b3a1b37a44$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c = PaperPlaneModel;
function HeroPlaneCanvas(param) {
    let { active, pointer, onReady } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$8$2e$2_$40$t_a66dcc75265ffb96b1e1f9b3a1b37a44$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Canvas"], {
        dpr: [
            1,
            1.75
        ],
        frameloop: active ? 'always' : 'never',
        camera: {
            position: [
                0,
                0.2,
                5.4
            ],
            fov: 38,
            near: 0.1,
            far: 40
        },
        gl: {
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance'
        },
        onCreated: ()=>onReady(),
        className: "size-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ambientLight", {
                intensity: 0.45
            }, void 0, false, {
                fileName: "[project]/src/components/hero/HeroPlaneCanvas.tsx",
                lineNumber: 129,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                position: [
                    4,
                    5,
                    4
                ],
                intensity: 2.1,
                color: "#fff2e6"
            }, void 0, false, {
                fileName: "[project]/src/components/hero/HeroPlaneCanvas.tsx",
                lineNumber: 130,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                position: [
                    -4,
                    -2,
                    2
                ],
                intensity: 0.95,
                color: "#ff6a00"
            }, void 0, false, {
                fileName: "[project]/src/components/hero/HeroPlaneCanvas.tsx",
                lineNumber: 131,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pointLight", {
                position: [
                    1.5,
                    1.2,
                    3
                ],
                intensity: 1.8,
                color: "#ff8533",
                distance: 10
            }, void 0, false, {
                fileName: "[project]/src/components/hero/HeroPlaneCanvas.tsx",
                lineNumber: 132,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$drei$40$10$2e$7$2e$9_$40$r_2799a8ff98cc3d0aef7f19b094be71bc$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Environment$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Environment"], {
                resolution: 128,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$drei$40$10$2e$7$2e$9_$40$r_2799a8ff98cc3d0aef7f19b094be71bc$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Lightformer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Lightformer"], {
                        form: "rect",
                        intensity: 2.4,
                        color: "#fff4ea",
                        position: [
                            3,
                            4,
                            4
                        ],
                        scale: [
                            6,
                            2,
                            1
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/components/hero/HeroPlaneCanvas.tsx",
                        lineNumber: 135,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$drei$40$10$2e$7$2e$9_$40$r_2799a8ff98cc3d0aef7f19b094be71bc$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Lightformer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Lightformer"], {
                        form: "rect",
                        intensity: 1.5,
                        color: "#ff6a00",
                        position: [
                            -4,
                            -2,
                            2
                        ],
                        scale: [
                            5,
                            2,
                            1
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/components/hero/HeroPlaneCanvas.tsx",
                        lineNumber: 136,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$drei$40$10$2e$7$2e$9_$40$r_2799a8ff98cc3d0aef7f19b094be71bc$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Lightformer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Lightformer"], {
                        form: "ring",
                        intensity: 0.9,
                        color: "#f5f3ef",
                        position: [
                            0,
                            5,
                            -3
                        ],
                        scale: 4
                    }, void 0, false, {
                        fileName: "[project]/src/components/hero/HeroPlaneCanvas.tsx",
                        lineNumber: 137,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/hero/HeroPlaneCanvas.tsx",
                lineNumber: 134,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$31_$40$types$2b$node$40$22_ec8f8780483aaf79166711281216e79f$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PaperPlaneModel, {
                pointer: pointer
            }, void 0, false, {
                fileName: "[project]/src/components/hero/HeroPlaneCanvas.tsx",
                lineNumber: 140,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/hero/HeroPlaneCanvas.tsx",
        lineNumber: 121,
        columnNumber: 5
    }, this);
}
_c1 = HeroPlaneCanvas;
var _c, _c1;
__turbopack_context__.k.register(_c, "PaperPlaneModel");
__turbopack_context__.k.register(_c1, "HeroPlaneCanvas");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/hero/HeroPlaneCanvas.tsx [app-client] (ecmascript, next/dynamic entry)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/components/hero/HeroPlaneCanvas.tsx [app-client] (ecmascript)"));
}),
]);

//# sourceMappingURL=src_components_hero_HeroPlaneCanvas_tsx_8f13923b._.js.map