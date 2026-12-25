const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./renderer-DRDLrzyf.js","./three.core-BqTNDGUf.js","./live-By4PVAOk.js","./movers-CE6v2zIm.js","./gl-BzVgsSAn.js","./neon-DXXAXUTe.js","./water-CVBBcIju.js","./world-CXwrEviY.js","./bounce-QyCnM5Yq.js","./live-bQgJN6kt.js","./neon-DbNQl8Zy.js","./movers-Er8Ad7zy.js","./water-D8xxliKW.js","./smoke-D1raPbtc.js","./bounce-DunDa7JK.js","./snow-DV-CXMKU.js"])))=>i.map(i=>d[i]);
import{$t as e,A as t,An as n,B as r,C as i,Cn as a,D as o,Dn as s,E as c,En as l,Fn as u,Gt as d,H as f,Ht as p,I as m,In as h,J as g,K as _,Kt as v,L as y,Ln as b,M as x,Mn as S,N as C,Nn as w,O as T,On as E,P as D,Pn as O,Q as k,Qt as ee,R as te,S as A,Sn as ne,T as re,Tn as ie,U as ae,Ut as j,V as oe,Vt as M,W as N,X as se,Y as ce,Z as le,_ as ue,_n as de,a as P,b as fe,bn as F,c as pe,cn as me,d as he,dn as ge,dt as _e,en as et,et as tt,f as nt,g as rt,gn as it,h as at,hn as ot,i as st,it as ct,j as lt,jn as ut,k as dt,kn as ft,l as pt,ln as mt,m as ht,n as gt,nt as _t,o as en,on as tn,ot as nn,p as rn,pn as an,q as on,qt as sn,rt as cn,sn as ln,tn as I,tt as un,u as dn,un as fn,ut as pn,v as L,vn as mn,w as hn,wn as gn,x as R,xn as _n,y as z,yn as er,z as tr}from"./three.core-BqTNDGUf.js";import{S as nr,_ as rr,a as ir,b as ar,c as or,d as sr,f as cr,g as lr,h as ur,i as dr,l as fr,m as pr,n as mr,o as hr,p as gr,r as _r,s as B,t as ei,u as ti,v as ni,x as ri,y as ii}from"./world-CXwrEviY.js";import{c as ai,d as oi,f as V,m as si,n as ci,p as li,r as ui}from"./gl-BzVgsSAn.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function di(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function fi(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var H={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},pi=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ht(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new st(5,5,5),i=new I({name:`CubemapFromEquirect`,uniforms:l(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new N(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=y),new nt(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},mi=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new nt(1,10,null),this._boxMesh=new N(new st(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ea(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_i(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ea(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_i(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hi(e,t,n){return new pi(e,{minFilter:te,generateMipmaps:t,type:x,colorSpace:r,depthBuffer:n})}function gi(e,t,n){return new I({name:e,uniforms:t,vertexShader:H.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function _i(e){return gi(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ea(e){return gi(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ta=256,na=256,ra=512,ia=class{constructor(e){this._cubeMapGenerator=new mi(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,r=null){let i=t*9-1,a=(i<0?Math.max(i+1,0):2**i)/64,o=Math.min(Math.max(n(6/a),16),ta),s=Math.min(2*o,na),c=2/s,l=2/o,u=Math.max(Math.sqrt(Math.max(a*a-l*l/3-c*c/6,0)),.25*l);r!==null&&r.width!==o&&(r.dispose(),r=null),r===null&&(r=hi(o,!1,!1),r.texture.minFilter=y);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=aa());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(r,0,this._blurMaterial),r}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,i=Math.min(Math.max(n(r),na),ra);return this._sourceTarget!==null&&this._sourceTarget.width!==i&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hi(i,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function aa(){return gi(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var U={common:{diffuse:{value:new dn(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new f},alphaMap:{value:null},alphaMapTransform:{value:new f},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new f}},envmap:{envMap:{value:null},envMapRotation:{value:new f},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new f}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new f}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new f},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new f},normalScale:{value:new er(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new f},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new f}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new f}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new f}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dn(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new dn(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new f},alphaTest:{value:0},uvTransform:{value:new f}},sprite:{diffuse:{value:new dn(0xffffff)},opacity:{value:1},center:{value:new er(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new f},alphaMap:{value:null},alphaMapTransform:{value:new f},alphaTest:{value:0}}},oa={basic:{uniforms:O([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:H.meshbasic_vert,fragmentShader:H.meshbasic_frag},lambert:{uniforms:O([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new dn(0)},envMapIntensity:{value:1}}]),vertexShader:H.meshlambert_vert,fragmentShader:H.meshlambert_frag},phong:{uniforms:O([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new dn(0)},specular:{value:new dn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:H.meshphong_vert,fragmentShader:H.meshphong_frag},standard:{uniforms:O([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new dn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:H.meshphysical_vert,fragmentShader:H.meshphysical_frag},toon:{uniforms:O([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new dn(0)}}]),vertexShader:H.meshtoon_vert,fragmentShader:H.meshtoon_frag},matcap:{uniforms:O([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:H.meshmatcap_vert,fragmentShader:H.meshmatcap_frag},points:{uniforms:O([U.points,U.fog]),vertexShader:H.points_vert,fragmentShader:H.points_frag},dashed:{uniforms:O([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:H.linedashed_vert,fragmentShader:H.linedashed_frag},depth:{uniforms:O([U.common,U.displacementmap]),vertexShader:H.depth_vert,fragmentShader:H.depth_frag},normal:{uniforms:O([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:H.meshnormal_vert,fragmentShader:H.meshnormal_frag},sprite:{uniforms:O([U.sprite,U.fog]),vertexShader:H.sprite_vert,fragmentShader:H.sprite_frag},background:{uniforms:{uvTransform:{value:new f},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:H.background_vert,fragmentShader:H.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new f}},vertexShader:H.backgroundCube_vert,fragmentShader:H.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:H.cube_vert,fragmentShader:H.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:H.equirect_vert,fragmentShader:H.equirect_frag},distance:{uniforms:O([U.common,U.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:H.distance_vert,fragmentShader:H.distance_frag},shadow:{uniforms:O([U.lights,U.fog,{color:{value:new dn(0)},opacity:{value:1}}]),vertexShader:H.shadow_vert,fragmentShader:H.shadow_frag}};oa.physical={uniforms:O([oa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new f},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new f},clearcoatNormalScale:{value:new er(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new f},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new f},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new f},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new f},sheen:{value:0},sheenColor:{value:new dn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new f},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new f},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new f},transmissionSamplerSize:{value:new er},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new f},attenuationDistance:{value:0},attenuationColor:{value:new dn(0)},specularColor:{value:new dn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new f},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new f},anisotropyVector:{value:new er},anisotropyMap:{value:null},anisotropyMapTransform:{value:new f}}]),vertexShader:H.meshphysical_vert,fragmentShader:H.meshphysical_frag};var sa={r:0,b:0,g:0},ca=new ae,la=new f;la.set(-1,0,0,0,1,0,0,0,1);function ua(t,n,r,i,a,o){let s=new dn(0),c=a===!0?0:1,u,d,f=null,p=0,m=null,h=new WeakMap,g=null;function _(e){let t=e.isScene===!0?e.background:null;if(t&&t.isTexture){let r=t.mapping;t=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&t.isPMREMTexture===!1?v(e):n.get(t)}return t}function v(e){let n=e.background,r=h.get(e);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},h.set(e,r));let i=e.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let e=n.image;if(!(e&&(n.isCubeTexture===!0?e.length===6&&e.includes(void 0)===!1:e.height>0)))return null;g===null&&(g=new ia(t)),r.renderTarget=g.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function y(e,n){e.getRGB(sa,S(t)),r.buffers.color.setClear(sa.r,sa.g,sa.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,y(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,y(s,c)},render:function(e){let n=!1,i=_(e);i===null?y(s,c):i&&i.isColor&&(y(i,1),n=!0);let a=t.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(t.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))},addToRenderList:function(n,r){let a=_(r);a&&a.isCubeTexture?(d===void 0&&(d=new N(new st(1,1,1),new I({name:`BackgroundCubeMaterial`,uniforms:l(oa.backgroundCube.uniforms),vertexShader:oa.backgroundCube.vertexShader,fragmentShader:oa.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute(`normal`),d.geometry.deleteAttribute(`uv`),d.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),d.material.uniforms.envMap.value=a,d.material.uniforms.backgroundBlurriness.value=r.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(ca.makeRotationFromEuler(r.backgroundRotation)).transpose(),a.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(la),d.material.toneMapped=he.getTransfer(a.colorSpace)!==e,(f!==a||p!==a.version||m!==t.toneMapping)&&(d.material.needsUpdate=!0,f=a,p=a.version,m=t.toneMapping),d.layers.enableAll(),n.unshift(d,d.geometry,d.material,0,0,null)):a&&a.isTexture&&(u===void 0&&(u=new N(new _t(2,2),new I({name:`BackgroundMaterial`,uniforms:l(oa.background.uniforms),vertexShader:oa.background.vertexShader,fragmentShader:oa.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=a,u.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,u.material.toneMapped=he.getTransfer(a.colorSpace)!==e,a.matrixAutoUpdate===!0&&a.updateMatrix(),u.material.uniforms.uvTransform.value.copy(a.matrix),(f!==a||p!==a.version||m!==t.toneMapping)&&(u.material.needsUpdate=!0,f=a,p=a.version,m=t.toneMapping),u.layers.enableAll(),n.unshift(u,u.geometry,u.material,0,0,null))},dispose:function(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h=new WeakMap,g!==null&&(g.dispose(),g=null)}}}function da(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function fa(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function pa(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(h(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&h(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&h(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),g=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=e.getParameter(e.MAX_SAMPLES),b=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:v,maxSamples:y,samples:b}}function ma(e){let t=this,n=null,r=0,i=!1,a=!1,o=new un,s=new f,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ha=256,ga=3,_a=20,eo=256,to=16,no=3,ro=new F,io=new dn,ao=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mi(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ro}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(io));let h=new nt(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ha,n(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ha:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hi(e,!1,!1),n=Math.log2(e)-ga;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hi(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=oo(),this._integrationMaterial=so());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/to);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-no)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(eo*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=co());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function oo(){return gi(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${eo}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function so(){return gi(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:to}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function co(){return gi(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_a}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function lo(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new pi(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ao(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new ao(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function uo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&b(`WebGLRenderer: `+e+` extension not supported.`),t}}}function fo(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?mt:me)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function po(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function mo(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ft(`WebGLInfo: Unknown draw mode:`,r)}}}}function ho(e,t,n){let r=new WeakMap,i=new _n;return{update:function(a,s,c){let l=a.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=u===void 0?0:u.length,f=r.get(s);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=s.morphAttributes.position!==void 0,n=s.morphAttributes.normal!==void 0,a=s.morphAttributes.color!==void 0,c=s.morphAttributes.position||[],l=s.morphAttributes.normal||[],u=s.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=s.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new rt(g,m,h,d);_.type=o,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=c[t],o=l[t],s=u[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let c=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+c+0]=i.x,g[d+c+1]=i.y,g[d+c+2]=i.z,g[d+c+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+c+4]=i.x,g[d+c+5]=i.y,g[d+c+6]=i.z,g[d+c+7]=0),a===!0&&(i.fromBufferAttribute(s,t),g[d+c+8]=i.x,g[d+c+9]=i.y,g[d+c+10]=i.z,g[d+c+11]=s.itemSize===4?i.w:1)}}f={count:d,texture:_,size:new er(m,h)},r.set(s,f);function y(){_.dispose(),r.delete(s),s.removeEventListener(`dispose`,y)}s.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<l.length;e++)t+=l[e];let n=s.morphTargetsRelative?1:1-t;c.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),c.getUniforms().setValue(e,`morphTargetInfluences`,l)}c.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),c.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function go(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var _o={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function es(e,t,n,r,i,a){let o=new gn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,l=null,u=null,d=new en;d.setAttribute(`position`,new c([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new c([0,2,0,0,2,0],2));let f=new j({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new N(d,f),m=new k(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,y=null,b=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new gn(t,n,{type:x,depthBuffer:!1,stencilBuffer:!1}),l=new gn(t,n,{type:x,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&u===null&&(u=new R(t,n),a===!0&&(u.format=fe,u.type=an)),o.dispose(),o.depthTexture=r?u:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(_||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<b.length;t++){let a=b[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?l:s))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,f.defines={},he.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=_o[g];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(p,m),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d.dispose(),f.dispose()}}var ts=new ln,ns=new R(1,1),rs=new rn(1),is=new rt,as=new at,os=new ht,ss=[],cs=[],ls=new Float32Array(16),us=new Float32Array(9),ds=new Float32Array(4);function fs(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ss[i];if(a===void 0&&(a=new Float32Array(i),ss[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ps(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ms(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function hs(e,t){let n=cs[t];n===void 0&&(n=new Int32Array(t),cs[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function gs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function _s(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ps(n,t))return;e.uniform2fv(this.addr,t),ms(n,t)}}function ec(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ps(n,t))return;e.uniform3fv(this.addr,t),ms(n,t)}}function tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ps(n,t))return;e.uniform4fv(this.addr,t),ms(n,t)}}function nc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ps(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ms(n,t)}else{if(ps(n,r))return;ds.set(r),e.uniformMatrix2fv(this.addr,!1,ds),ms(n,r)}}function rc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ps(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ms(n,t)}else{if(ps(n,r))return;us.set(r),e.uniformMatrix3fv(this.addr,!1,us),ms(n,r)}}function ic(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ps(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ms(n,t)}else{if(ps(n,r))return;ls.set(r),e.uniformMatrix4fv(this.addr,!1,ls),ms(n,r)}}function ac(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function oc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ps(n,t))return;e.uniform2iv(this.addr,t),ms(n,t)}}function sc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ps(n,t))return;e.uniform3iv(this.addr,t),ms(n,t)}}function cc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ps(n,t))return;e.uniform4iv(this.addr,t),ms(n,t)}}function lc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ps(n,t))return;e.uniform2uiv(this.addr,t),ms(n,t)}}function dc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ps(n,t))return;e.uniform3uiv(this.addr,t),ms(n,t)}}function fc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ps(n,t))return;e.uniform4uiv(this.addr,t),ms(n,t)}}function pc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function mc(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?pc(ns):ts,n.setTexture2D(t||a,i)}function hc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||as,i)}function gc(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?pc(rs):os,n.setTextureCube(t||a,i)}function _c(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||is,i)}function el(e){switch(e){case 5126:return gs;case 35664:return _s;case 35665:return ec;case 35666:return tc;case 35674:return nc;case 35675:return rc;case 35676:return ic;case 5124:case 35670:return ac;case 35667:case 35671:return oc;case 35668:case 35672:return sc;case 35669:case 35673:return cc;case 5125:return lc;case 36294:return uc;case 36295:return dc;case 36296:return fc;case 35678:case 36198:case 36298:case 36306:case 35682:return mc;case 35679:case 36299:case 36307:return hc;case 35680:case 36300:case 36308:case 36293:return gc;case 36289:case 36303:case 36311:case 36292:return _c}}function tl(e,t){e.uniform1fv(this.addr,t)}function nl(e,t){let n=fs(t,this.size,2);e.uniform2fv(this.addr,n)}function rl(e,t){let n=fs(t,this.size,3);e.uniform3fv(this.addr,n)}function il(e,t){let n=fs(t,this.size,4);e.uniform4fv(this.addr,n)}function al(e,t){let n=fs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ol(e,t){let n=fs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function sl(e,t){let n=fs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function cl(e,t){e.uniform1iv(this.addr,t)}function ll(e,t){e.uniform2iv(this.addr,t)}function ul(e,t){e.uniform3iv(this.addr,t)}function dl(e,t){e.uniform4iv(this.addr,t)}function fl(e,t){e.uniform1uiv(this.addr,t)}function pl(e,t){e.uniform2uiv(this.addr,t)}function ml(e,t){e.uniform3uiv(this.addr,t)}function hl(e,t){e.uniform4uiv(this.addr,t)}function gl(e,t,n){let r=this.cache,i=t.length,a=hs(n,i),o;ps(r,a)||(e.uniform1iv(this.addr,a),ms(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?pc(ns):ts;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function _l(e,t,n){let r=this.cache,i=t.length,a=hs(n,i);ps(r,a)||(e.uniform1iv(this.addr,a),ms(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||as,a[e])}function eu(e,t,n){let r=this.cache,i=t.length,a=hs(n,i),o;ps(r,a)||(e.uniform1iv(this.addr,a),ms(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?pc(rs):os;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function tu(e,t,n){let r=this.cache,i=t.length,a=hs(n,i);ps(r,a)||(e.uniform1iv(this.addr,a),ms(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||is,a[e])}function nu(e){switch(e){case 5126:return tl;case 35664:return nl;case 35665:return rl;case 35666:return il;case 35674:return al;case 35675:return ol;case 35676:return sl;case 5124:case 35670:return cl;case 35667:case 35671:return ll;case 35668:case 35672:return ul;case 35669:case 35673:return dl;case 5125:return fl;case 36294:return pl;case 36295:return ml;case 36296:return hl;case 35678:case 36198:case 36298:case 36306:case 35682:return gl;case 35679:case 36299:case 36307:return _l;case 35680:case 36300:case 36308:case 36293:return eu;case 36289:case 36303:case 36311:case 36292:return tu}}var ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=el(t.type)}},iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nu(t.type)}},au=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ou=/(\w+)(\])?(\[|\.)?/g;function su(e,t){e.seq.push(t),e.map[t.id]=t}function cu(e,t,n){let r=e.name,i=r.length;for(ou.lastIndex=0;;){let a=ou.exec(r),o=ou.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){su(n,l===void 0?new ru(s,e,t):new iu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new au(s),su(n,e)),n=e}}}var lu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);cu(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function uu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var du=37297,fu=0;function pu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var mu=new f;function hu(t){he._getMatrix(mu,he.workingColorSpace,t);let n=`mat3( ${mu.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(t)){case oe:return[n,`LinearTransferOETF`];case e:return[n,`sRGBTransferOETF`];default:return h(`WebGLProgram: Unsupported color space: `,t),[n,`LinearTransferOETF`]}}function gu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+pu(e.getShaderSource(t),r)}return i}var _u={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ed=new F;function td(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function nd(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function rd(e){return e!==``}function id(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ad(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var od=/^[ \t]*#include +<([\w\d./]+)>/gm;function sd(e){return e.replace(od,cd)}function cd(e,t){let n=H[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return sd(n)}var ld=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(e){return e.replace(ld,dd)}function dd(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function fd(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var pd={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},md={302:`ENVMAP_MODE_REFRACTION`},hd={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function gd(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return pd[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:md[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:hd[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(rd).join(`
`),p=td(a),m=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(rd).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(rd).join(`
`)).length>0&&(_+=`
`)):(g=[fd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(rd).join(`
`),_=[fd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:H.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=_u[t];return n===void 0?(h(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,H.colorspace_pars_fragment,function(e,t){let n=hu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(he.getLuminanceCoefficients(ed),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ed.x.toFixed(4)}, ${ed.y.toFixed(4)}, ${ed.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(rd).join(`
`)),o=sd(o),o=id(o,n),o=ad(o,n),s=sd(s),s=id(s,n),s=ad(s,n),o=ud(o),s=ud(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=uu(i,i.VERTEX_SHADER,y),S=uu(i,i.FRAGMENT_SHADER,b);i.attachShader(m,x),i.attachShader(m,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,x,S);else{let e=gu(i,x,`vertex`),n=gu(i,S,`fragment`);ft(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):h(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new lu(i,m),T=nd(i,m)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,du)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=fu++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=S,this}var _d=0,ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tf(e),t.set(e,n)),n}},tf=class{constructor(e){this.id=_d++,this.code=e,this.usedTimes=0}};function nf(e,t,n,r,i,a){let o=new m,s=new ef,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,g){var _;let v=u.fog,y=m.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=f[i.type],w=r.precision;i.precision!==null&&(w=r.getMaxPrecision(i.precision))!==i.precision&&h(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,w,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,ee,te;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),C){let e=oa[C];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,te=t.id}let A=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),re=m.isInstancedMesh===!0,ie=m.isBatchedMesh===!0,ae=!!i.map,j=!!i.matcap,oe=!!S,M=oe&&S.isPMREMTexture===!0,N=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,P=!!i.metalnessMap,fe=!!i.roughnessMap,F=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,et=i.iridescence>0,tt=i.sheen>0,nt=i.transmission>0,rt=F&&!!i.anisotropyMap,it=pe&&!!i.clearcoatMap,at=pe&&!!i.clearcoatNormalMap,ot=pe&&!!i.clearcoatRoughnessMap,st=me&&!!i.diffuseRoughnessMap,ct=et&&!!i.iridescenceMap,lt=et&&!!i.iridescenceThicknessMap,ut=tt&&!!i.sheenColorMap,dt=tt&&!!i.sheenRoughnessMap,ft=!!i.specularMap,pt=!!i.specularColorMap,mt=!!i.specularIntensityMap,ht=nt&&!!i.transmissionMap,gt=nt&&!!i.thicknessMap,_t=!!i.gradientMap,en=!!i.alphaMap,tn=i.alphaTest>0,nn=!!i.alphaHash,rn=!!i.extensions,an=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(an=e.toneMapping);let on=M?S.isCompressedCubeTexture?S.image[0].mipmaps:S.mipmaps:null,sn={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:te,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:w,batching:ie,batchingColor:ie&&m._colorsTexture!==null,instancing:re,instancingColor:re&&m.instanceColor!==null,instancingMorph:re&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ae,matcap:j,envMap:oe,envMapMode:oe&&S.mapping,envMapPMREM:M,envMapMaxLod:M?on.length-1:null,envMapSize:M?on[0].width:null,aoMap:N,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:P,roughnessMap:fe,anisotropy:F,anisotropyMap:rt,clearcoat:pe,clearcoatMap:it,clearcoatNormalMap:at,clearcoatRoughnessMap:ot,diffuseRoughness:me,diffuseRoughnessMap:st,dispersion:ge,retroreflection:_e,iridescence:et,iridescenceMap:ct,iridescenceThicknessMap:lt,sheen:tt,sheenColorMap:ut,sheenRoughnessMap:dt,specularMap:ft,specularColorMap:pt,specularIntensityMap:mt,transmission:nt,transmissionMap:ht,thicknessMap:gt,gradientMap:_t,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:en,alphaTest:tn,alphaHash:nn,combine:i.combine,mapUv:ae&&p(i.map.channel),aoMapUv:N&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:rt&&p(i.anisotropyMap.channel),clearcoatMapUv:it&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:at&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:dt&&p(i.sheenRoughnessMap.channel),specularMapUv:ft&&p(i.specularMap.channel),specularColorMapUv:pt&&p(i.specularColorMap.channel),specularIntensityMapUv:mt&&p(i.specularIntensityMap.channel),transmissionMapUv:ht&&p(i.transmissionMap.channel),thicknessMapUv:gt&&p(i.thicknessMap.channel),alphaMapUv:en&&p(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(le||F),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!y.attributes.uv&&(ae||en),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:g.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:an,decodeVideoTexture:ae&&i.map.isVideoTexture===!0&&he.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&he.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:rn&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(rn&&i.extensions.multiDraw===!0||ie)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return sn.vertexUv1s=c.has(1),sn.vertexUv2s=c.has(2),sn.vertexUv3s=c.has(3),c.clear(),sn},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(g(t,e),_(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=oa[t];n=fn.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new gd(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function rf(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function af(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function of(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sf(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||af),r.length>1&&r.sort(t||of),i.length>1&&i.sort(t||of)}}}function cf(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new sf,e.set(t,[i])):n>=r.length?(i=new sf,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function lf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new F,color:new dn};break;case`SpotLight`:n={position:new F,direction:new F,color:new dn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new F,color:new dn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new F,skyColor:new dn,groundColor:new dn};break;case`RectAreaLight`:n={color:new dn,position:new F,halfWidth:new F,halfHeight:new F}}return e[t.id]=n,n}}}function uf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new er};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new er,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var df=0;function ff(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function pf(e){let t=new lf,n=uf(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new F,a=new ae,o=new ae;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(ff);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=df++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function mf(e){let t=new pf(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function hf(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new mf(e),t.set(n,[a])):r>=i.length?(a=new mf(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var gf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_f=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ep=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],tp=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],np=new ae,rp=new F,ip=new F;function ap(e,t,n){let r=new T,i=new er,a=new er,s=new _n,c=new _,l=new on,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new I({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new er},radius:{value:4}},vertexShader:gf,fragmentShader:_f}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new en;g.setAttribute(`position`,new P(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new N(g,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(h(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=S!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){h(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();i.multiply(g),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/g.x),i.x=a.x*g.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/g.y),i.y=a.y*g.y,f.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=_,f.map===null||m===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){h(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new gn(i.x,i.y,{format:M,type:x,minFilter:y,magFilter:y,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new R(i.x,i.y,o),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=z,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=ce,f.map.depthTexture.magFilter=ce}else u.isPointLight?(f.map=new pi(i.x),f.map.depthTexture=new rn(i.x,ot)):(f.map=new gn(i.x,i.y),f.map.depthTexture=new R(i.x,i.y,ot)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=z,this.type===1?(f.map.depthTexture.compareFunction=_?518:515,f.map.depthTexture.minFilter=y,f.map.depthTexture.magFilter=y):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=ce,f.map.depthTexture.magFilter=ce);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let v=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let b=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<v;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),rp.setFromMatrixPosition(u.matrixWorld),e.position.copy(rp),ip.copy(e.position),ip.add(ep[t]),e.up.copy(tp[t]),e.lookAt(ip),e.updateMatrixWorld(),n.makeTranslation(-rp.x,-rp.y,-rp.z),np.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(np,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),E(n,c,i,u,b,this.type)}f.isPointLightShadow!==!0&&this.type===3&&C(f,c),f.needsUpdate=!1}S=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function C(n,r){let a=t.update(v);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new gn(i.x,i.y,{format:M,type:x}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,v,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,v,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function op(e,t){let n=new function(){let t=!1,n=new _n,r=null,i=new _n(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=sn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new dn(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,te=0,A=e.getParameter(e.VERSION);A.indexOf(`WebGL`)===-1?A.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),ee=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(A)[1]),ee=te>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),j=new _n().fromArray(ie),oe=new _n().fromArray(ae);function M(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let N={};N[e.TEXTURE_2D]=M(e.TEXTURE_2D,e.TEXTURE_2D,1),N[e.TEXTURE_CUBE_MAP]=M(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[e.TEXTURE_2D_ARRAY]=M(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),N[e.TEXTURE_3D]=M(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),P(!1),fe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ft(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ft(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ft(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ft(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function P(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function F(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),P(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),F(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:P,setCullFace:fe,setLineWidth:function(t){t!==E&&(ee&&e.lineWidth(t),E=t)},setPolygonOffset:F,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+k-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||N[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){ft(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){ft(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){ft(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){ft(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){ft(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){ft(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){ft(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){ft(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ft(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ft(`WebGLState:`,e)}},scissor:function(t){j.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),j.copy(t))},viewport:function(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ne=null,re={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new dn(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,j.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function sp(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new er,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,_=new FinalizationRegistry(e=>m.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):E(`canvas`)}function C(e,t,n){let r=1,i=_t(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=S(n,a));let o=t?S(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),h(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&h(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];h(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||h(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?oe:he.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,h(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ee(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function A(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),_.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),_.unregister(t))}function re(e){ae(e.target)}function ie(e){j(e.target)}function ae(e){e.removeEventListener(`dispose`,re),ne(e),M(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function j(e){e.removeEventListener(`dispose`,ie),ne(e),ue(e)}function M(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function ue(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ae(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let de=0;function P(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function F(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)h(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)h(`WebGLRenderer: Texture marked for update but image is incomplete`);else{it(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?at(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let me={[v]:e.REPEAT,[pt]:e.CLAMP_TO_EDGE,[g]:e.MIRRORED_REPEAT},ge={[ce]:e.NEAREST,[le]:e.NEAREST_MIPMAP_NEAREST,[se]:e.NEAREST_MIPMAP_LINEAR,[y]:e.LINEAR,[tr]:e.LINEAR_MIPMAP_NEAREST,[te]:e.LINEAR_MIPMAP_LINEAR},_e={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function et(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&b(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=ce,s=s!==1003&&s!==1006&&a.mipmaps.length>0?le:ce),e.texParameteri(n,e.TEXTURE_WRAP_S,me[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ge[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ge[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,_e[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function tt(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),A(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=P(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function nt(e,t,n){return Math.floor(Math.floor(e/n)/t)}function rt(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=nt(n.start,r.width,4),c=nt(t.start,r.width,4);n.start<=i+1&&a===c&&nt(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function it(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=tt(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=he.getPrimaries(he.workingColorSpace),r=o.colorSpace===``?null:he.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=C(o.image,!1,i.maxTextureSize);r=gt(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),g=O(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);et(c,o);let _,v=o.mipmaps,y=o.isVideoTexture!==!0,b=f.__version===void 0||l===!0,x=u.dataReady,S=ee(o,r);if(o.isDepthTexture)g=k(o.format===fe,o.type),b&&(y?n.texStorage2D(e.TEXTURE_2D,1,g,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(v.length>0){y&&b&&n.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,p,m,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,p,m,_.data);o.generateMipmaps=!1}else y?(b&&n.texStorage2D(e.TEXTURE_2D,S,g,r.width,r.height),x&&rt(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){y&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,v[0].width,v[0].height,r.depth);for(let t=0,i=v.length;t<i;t++)if(_=v[t],o.format!==1023){if(p!==null){if(y){if(x){if(o.layerUpdates.size>0){let r=ut(_.width,_.height,o.format,o.type);for(let i of o.layerUpdates){let a=_.data.subarray(i*r/_.data.BYTES_PER_ELEMENT,(i+1)*r/_.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,_.width,_.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,p,_.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,_.data,0,0)}else h(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?x&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,p,m,_.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,p,m,_.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{y&&b&&n.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,p,m,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,p,m,_.data):p===null?h(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,p,_.data):n.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(o.isDataArrayTexture){if(y){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,r.width,r.height,r.depth),x){if(o.layerUpdates.size>0){let t=ut(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,g,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)y?(b&&n.texStorage3D(e.TEXTURE_3D,S,g,r.width,r.height,r.depth),x&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,g,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(b){if(y)n.texStorage2D(e.TEXTURE_2D,S,g,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<S;r++)n.texImage2D(e.TEXTURE_2D,r,g,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(b||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(v.length>0){if(y&&b){let t=_t(v[0]);n.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}for(let t=0,r=v.length;t<r;t++)_=v[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,_):n.texImage2D(e.TEXTURE_2D,t,g,p,m,_);o.generateMipmaps=!1}else if(y){if(b){let t=_t(r);n.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}x&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,g,p,m,r);w(o)&&o.mipmapsAutoUpdate===!0&&T(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function at(t,o,s){if(o.image.length!==6)return;let c=tt(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=he.getPrimaries(he.workingColorSpace),r=o.colorSpace===``?null:he.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=gt(o,m[e]);let g=m[0],_=a.convert(o.format,o.colorSpace),v=a.convert(o.type),y=O(o.internalFormat,_,v,o.normalized,o.colorSpace),b=o.isVideoTexture!==!0,x=u.__version===void 0||c===!0,S=l.dataReady,E=ee(o,g),D;if(et(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(y=k(o.format===fe,o.type),x){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(f){b&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,E,y,g.width,g.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let i=D[r];o.format===1023?b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?h(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(D=o.mipmaps,b&&x){D.length>0&&E++;let t=_t(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,E,y,t.width,t.height)}for(let t=0;t<6;t++)if(p){b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,_,v,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,m[t].width,m[t].height,0,_,v,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,m[t]);for(let r=0;r<D.length;r++){let i=D[r];b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}w(o)&&o.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ot(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=O(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ht(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,mt(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function st(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ht(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,mt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,mt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=O(o.internalFormat,c,l,o.normalized,o.colorSpace);ht(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,mt(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,mt(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ct(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?pe(i.depthTexture,0):F(i.depthTexture,0);let u=c.__webglTexture,d=mt(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ht(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ht(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function lt(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ct(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ct(i.__webglFramebuffer[0],t,0):ct(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),st(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),st(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let dt=[];function mt(e){return Math.min(i.maxSamples,e.samples)}function ht(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function gt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(he.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&h(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ft(`WebGLTextures: Unsupported texture color space:`,n)),t}function _t(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=de;return e>=i.maxTextures&&h(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),de+=1,e},this.resetTextureUnits=function(){de=0},this.getTextureUnits=function(){return de},this.setTextureUnits=function(e){de=e},this.setTexture2D=F,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?it(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?it(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=pe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ot(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&lt(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ie),A(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ht(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=mt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),st(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),et(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ot(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ot(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),et(c,a),ot(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),w(a)&&T(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),et(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ot(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ot(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&lt(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ht(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(dt.length=0,dt.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&dt.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,dt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=ht,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?j(t):ae(t))}m.clear(),d.clear()}}function cp(e,t){return{convert:function(n,r=``){let i,a=he.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var lp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,up=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,dp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new re(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new I({vertexShader:lp,fragmentShader:up,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new N(new _t(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fp=class extends hn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,g=new dp,_={},v=t.getContextAttributes(),y=null,b=null,x=[],S=[],C=new er,w=null,T=null,E=new tt;E.viewport=new _n;let D=new tt;D.viewport=new _n;let O=[E,D],k=new gt,ee=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new ie,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new ie,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new ie,x[e]=t),t.getHandSpace()};function A(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}ee=null,te=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),T!==null){let e=T.camera;e.fov=T.fov,e.zoom=T.zoom,e.updateProjectionMatrix(),T=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&h(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&h(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,ae),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?fe:z,a=v.stencil?an:ot);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new gn(d.textureWidth,d.textureHeight,{format:pn,type:ge,depthTexture:new R(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new gn(f.framebufferWidth,f.framebufferHeight,{format:pn,type:ge,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),N.setContext(r),N.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function j(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),k.near=D.near=E.near=t,k.far=D.far=E.far=n,(ee!==k.near||te!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),ee=k.near,te=k.far),k.layers.mask=e.layers.mask|6,E.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;j(k,i);for(let e=0;e<a.length;e++)j(a[e],i);k.projectionMatrix.copy(E.projectionMatrix),k.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&e.isPerspectiveCamera&&(T={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,k,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(e){return _[e]};let M=null,N=new di;N.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=O[n];o===void 0&&(o=new tt,o.layers.enable(n),o.viewport=new _n,O[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new re,_[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}M&&M(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){M=e},this.dispose=function(){}}},pp=new ae,mp=new f;mp.set(-1,0,0,0,1,0,0,0,1);function hp(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(pp.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(mp),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,S(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function gp(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?h(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):h(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var _p=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),em=null;function tm(){return em===null&&(em=new ue(_p,16,16,M,x),em.name=`DFG_LUT`,em.minFilter=y,em.magFilter=y,em.wrapS=pt,em.wrapT=pt,em.generateMipmaps=!1,em.needsUpdate=!0),em}var nm=class{constructor(e={}){let{canvas:t=s(),context:n=null,depth:r=!0,stencil:i=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:f=!1,powerPreference:m=`default`,failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:_=!1,outputBufferType:v=ge}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);y=n.getContextAttributes().alpha}else y=o;let b=v,S=new Set([_e,p,d]),C=new Set([ge,ot,mn,an,it,de]),E=new Uint32Array(4),D=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,A=null,ne=[],re=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,oe=!1,M=null,N=null,se=null,ce=null;this._outputColorSpace=ee;let le=0,ue=0,P=null,fe=-1,pe=null,me=new _n,et=new _n,tt=null,nt=new dn(0),rt=0,at=t.width,st=t.height,ct=1,lt=null,ut=null,pt=new _n(0,0,at,st),mt=new _n(0,0,at,st),ht=!1,gt=new T,_t=new dt,en=!1,tn=!1,nn=new ae,rn=new F,on=new _n,sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},cn=!1;function ln(){return P===null?ct:1}let I=n;function un(e,n){return t.getContext(e,n)}let fn,pn,L,hn,R,z,er,tr,nr,rr,ir,ar,or,sr,cr,lr,ur,dr,fr,pr,mr,hr,gr;try{let e={alpha:!0,depth:r,stencil:i,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:f,powerPreference:m,failIfMajorPerformanceCaveat:g};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ei,!1),t.addEventListener(`webglcontextrestored`,ti,!1),t.addEventListener(`webglcontextcreationerror`,ni,!1),I===null){let t=`webgl2`;if((I=un(t,e))===null)throw un(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}_r()}catch(e){throw t.removeEventListener(`webglcontextlost`,ei,!1),t.removeEventListener(`webglcontextrestored`,ti,!1),t.removeEventListener(`webglcontextcreationerror`,ni,!1),ft(`WebGLRenderer: `+e.message),e}function _r(){fn=new uo(I),fn.init(),mr=new cp(I,fn),pn=new pa(I,fn,e,mr),L=new op(I,fn),pn.reversedDepthBuffer&&_&&L.buffers.depth.setReversed(!0),N=I.createFramebuffer(),se=I.createFramebuffer(),ce=I.createFramebuffer(),hn=new mo(I),R=new rf,z=new sp(I,fn,L,R,pn,mr,hn),er=new lo(j),tr=new fi(I),hr=new da(I,tr),nr=new fo(I,tr,hn,hr),rr=new go(I,nr,tr,hr,hn),dr=new ho(I,pn,z),cr=new ma(R),ir=new nf(j,er,fn,pn,hr,cr),ar=new hp(j,R),or=new cf,sr=new hf(fn),ur=new ua(j,er,L,rr,y,l),lr=new ap(j,rr,pn),gr=new gp(I,hn,pn,L),fr=new fa(I,fn,hn),pr=new po(I,fn,hn),hn.programs=ir.programs,j.capabilities=pn,j.extensions=fn,j.properties=R,j.renderLists=or,j.shadowMap=lr,j.state=L,j.info=hn}b!==1009&&(ie=new es(b,t.width,t.height,c,r,i));let B=new fp(j,I);this.xr=B,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=fn.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=fn.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(e){e!==void 0&&e!==ct&&(ct=e,this.setSize(at,st,!1))},this.getSize=function(e){return e.set(at,st)},this.setSize=function(e,n,r=!0){B.isPresenting?h(`WebGLRenderer: Can't change size while VR device is presenting.`):(at=e,st=n,t.width=Math.floor(e*ct),t.height=Math.floor(n*ct),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(at*ct,st*ct).floor()},this.setDrawingBufferSize=function(e,n,r){at=e,st=n,ct=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(b===1009)ft(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){h(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(pt)},this.setViewport=function(e,t,n,r){e.isVector4?pt.set(e.x,e.y,e.z,e.w):pt.set(e,t,n,r),L.viewport(me.copy(pt).multiplyScalar(ln()).round())},this.getScissor=function(e){return e.copy(mt)},this.setScissor=function(e,t,n,r){e.isVector4?mt.set(e.x,e.y,e.z,e.w):mt.set(e,t,n,r),L.scissor(et.copy(mt).multiplyScalar(ln()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(e){L.setScissorTest(ht=e)},this.setOpaqueSort=function(e){lt=e},this.setTransparentSort=function(e){ut=e},this.getClearColor=function(e){return e.copy(ur.getClearColor())},this.setClearColor=function(){ur.setClearColor(...arguments)},this.getClearAlpha=function(){return ur.getClearAlpha()},this.setClearAlpha=function(){ur.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=S.has(t)}if(e){let e=P.texture.type,t=C.has(e),n=ur.getClearColor(),r=ur.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferuiv(I.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,I.clearBufferiv(I.COLOR,0,D))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ei,!1),t.removeEventListener(`webglcontextrestored`,ti,!1),t.removeEventListener(`webglcontextcreationerror`,ni,!1),ie!==null&&ie.dispose(),ur.dispose(),or.dispose(),sr.dispose(),z.dispose(),R.dispose(),er.dispose(),rr.dispose(),nr.dispose(),hr.dispose(),gr.dispose(),ir.dispose(),B.dispose(),B.removeEventListener(`sessionstart`,oi),B.removeEventListener(`sessionend`,V),si.stop()};function ei(e){e.preventDefault(),w(`WebGLRenderer: Context Lost.`),oe=!0}function ti(){w(`WebGLRenderer: Context Restored.`),oe=!1;let e=hn.autoReset,t=lr.enabled,n=lr.autoUpdate,r=lr.needsUpdate,i=lr.type;_r(),hn.autoReset=e,lr.enabled=t,lr.autoUpdate=n,lr.needsUpdate=r,lr.type=i}function ni(e){ft(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ri(e){let t=e.target;t.removeEventListener(`dispose`,ri),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){ir.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ir.releaseShaderCache(e)})(e),R.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=sn);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ta(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=nr.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;hr.setup(i,r,s,n,c);let h,g=fr;if(c!==null&&(h=tr.get(c),(g=pr).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*ln()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*ln()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(fn.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?tr.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ii(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),en===!0&&cr.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,hi(e,t,r),e.side=0,e.needsUpdate=!0,hi(e,t,r),e.side=2):hi(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),A=sr.get(n),A.init(t),re.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),M!==null&&M.updateLights(A.state.lightsArray),tn=this.localClippingEnabled,(en=cr.init(this.clippingPlanes,tn))===!0&&cr.setGlobalState(this.clippingPlanes,t),M!==null&&lr.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ii(o,n,t,e),r.add(o)}else ii(i,n,t,e),r.add(i)}}),A=re.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}fn.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ai=null;function oi(){si.stop()}function V(){si.start()}let si=new di;si.setAnimationLoop(function(e){ai&&ai(e)}),typeof self<`u`&&si.setContext(self),this.setAnimationLoop=function(e){ai=e,B.setAnimationLoop(e),e===null?si.stop():si.start()},B.addEventListener(`sessionstart`,oi),B.addEventListener(`sessionend`,V),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ft(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;M!==null&&M.renderStart(e,t);let n=B.enabled===!0&&B.isPresenting===!0,r=ie!==null&&(P===null||n)&&ie.begin(j,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(B.cameraAutoUpdate===!0&&B.updateCamera(t),t=B.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,P),A=sr.get(e,re.length),A.init(t),A.state.textureUnits=z.getTextureUnits(),re.push(A),nn.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?_t.setFromArrayCamera(t):gt.setFromProjectionMatrix(nn,a,t.reversedDepth),tn=this.localClippingEnabled,en=cr.init(this.clippingPlanes,tn),k=or.get(e,ne.length),k.init(),ne.push(k),this.info.render.frame++,B.enabled===!0&&B.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&ci(e,t,-1/0,j.sortObjects)}ci(e,t,0,j.sortObjects),k.finish(),M!==null&&M.updateLights(A.state.lightsArray),j.sortObjects===!0&&k.sort(lt,ut),(cn=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1)&&ur.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),en===!0&&cr.beginShadows();let i=A.state.shadowsArray;if(lr.render(i,e,t),en===!0&&cr.endShadows(),(r&&ie.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ui(n,r,e,i[t]);cn&&ur.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];li(k,e,n,n.viewport)}}else r.length>0&&ui(n,r,e,t),cn&&ur.render(e),li(k,e,t)}P!==null&&ue===0&&(z.updateMultisampleRenderTarget(P),z.updateRenderTargetMipmap(P)),r&&ie.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),hr.resetDefaultState(),fe=-1,pe=null,re.pop(),re.length>0?(A=re[re.length-1],z.setTextureUnits(A.state.textureUnits),en===!0&&cr.setGlobalState(j.clippingPlanes,A.state.camera)):A=null,ne.pop(),k=ne.length>0?ne[ne.length-1]:null,M!==null&&M.renderEnd()};function ci(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?_t:gt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&on.setFromMatrixPosition(e.matrixWorld).applyMatrix4(nn);let i=rr.update(e),a=e.material;a.visible&&k.push(e,i,a,n,on.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?_t:gt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=rr.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),on.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),on.copy(e.boundingSphere.center)),on.applyMatrix4(e.matrixWorld).applyMatrix4(nn)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,on.z,s,t)}}else a.visible&&k.push(e,i,a,n,on.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ci(i[e],t,n,r)}function li(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),en===!0&&cr.setGlobalState(j.clippingPlanes,n),r&&L.viewport(me.copy(r)),i.length>0&&H(i,t,n),a.length>0&&H(a,t,n),o.length>0&&H(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function ui(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=fn.has(`EXT_color_buffer_half_float`)||fn.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new gn(1,1,{generateMipmaps:!0,type:e?x:ge,minFilter:te,samples:Math.max(4,pn.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(nt),(rt=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),cn&&ur.render(n);let u=j.toneMapping;j.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),en===!0&&cr.setGlobalState(j.clippingPlanes,r),H(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),fn.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,pi(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}j.setRenderTarget(s,c,l),j.setClearColor(nt,rt),d!==void 0&&(r.viewport=d),j.toneMapping=u}function H(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&pi(o,t,n,s,l,c)}}function pi(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function mi(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function hi(e,t,n){t.isScene!==!0&&(t=sn);let r=R.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=ir.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=ir.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=er.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ri),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ea(e,s),d}else s.uniforms=ir.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,j),d=ir.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=cr.uniform),ea(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=mi(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function gi(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=hi(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function _i(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=lu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ea(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ta(e,t,n,r,i){t.isScene!==!0&&(t=sn),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?j.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:he.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=er.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),y=A.state.lights;if(en===!0&&(tn===!0||e!==pe)){let t=e===pe&&r.id===fe;cr.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==cr.numPlanes||v.numIntersection!==cr.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===mi(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?gi(r,t,i,s,h):hi(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(L.useProgram(S.program)&&(T=w=C=!0),r.id!==fe&&(fe=r.id,w=!0),C||pe!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(I,`projectionMatrix`,e.projectionMatrix),E.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(I,rn.setFromMatrixPosition(e.matrixWorld)),pn.logarithmicDepthBuffer&&E.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(I,`sunShadowMap`,y.state.sunShadowMap,z),y.state.directionalShadowMap.length>0&&E.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,z),y.state.spotShadowMap.length>0&&E.setValue(I,`spotShadowMap`,y.state.spotShadowMap,z),y.state.pointShadowMap.length>0&&E.setValue(I,`pointShadowMap`,y.state.pointShadowMap,z)),i.isSkinnedMesh){E.setOptional(I,i,`bindMatrix`),E.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(E.setOptional(I,i,`batchingTexture`),E.setValue(I,`batchingTexture`,i._matricesTexture,z),E.setOptional(I,i,`batchingIdTexture`),E.setValue(I,`batchingIdTexture`,i._indirectTexture,z),E.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&dr.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=tm()),w){if(E.setValue(I,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&na(D,T),a&&r.fog===!0&&ar.refreshFogUniforms(D,a),ar.refreshMaterialUniforms(D,r,ct,st,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=O,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution,D.probesIntensity.value=e.intensity}lu.upload(I,_i(v),D,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(lu.upload(I,_i(v),D,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(I,`center`,i.center),E.setValue(I,`modelViewMatrix`,i.modelViewMatrix),E.setValue(I,`normalMatrix`,i.normalMatrix),E.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];gr.update(n,S),gr.bind(n,S)}}return S}function na(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),et.copy(e.scissor),tt=e.scissorTest,L.viewport(me),L.scissor(et),L.setScissorTest(tt),fe=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),et.copy(e.scissor),tt=e.scissorTest}else me.copy(pt).multiplyScalar(ct).round(),et.copy(mt).multiplyScalar(ct).round(),tt=ht;if(n!==0&&(r=N),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(me),L.scissor(et),L.setScissorTest(tt),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}fe=-1};function ra(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pn.textureFormatReadable(e.format),t.__typeReadable=pn.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ft(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=ra(o);if(u.__formatReadable===!1){ft(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ft(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,mr.convert(c),mr.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],d=l.format,f=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let p=ra(l);if(p.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(p.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let m=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,m),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,mr.convert(d),mr.convert(f),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let h=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await u(I,h,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,m),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(m),I.deleteSync(h),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=mr.convert(t.format),_=mr.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,se),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){le=0,ue=0,P=null,L.reset(),hr.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return a}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=he._getDrawingBufferColorSpace(e),t.unpackColorSpace=he._getUnpackColorSpace()}},rm={name:`full`,px:1/0,ratio:1.75,msaa:4,mirror:.5,ao:1,fine:1,people:1,near:34,lod:1,air:1,env:512,far:2.2,age:9,rest:1,dots:1,shape:1},im={...rm,name:`phone`,ratio:1.3,msaa:2,mirror:.3,ao:0,fine:0,near:20,lod:1.6,env:256},am={full:rm,phone:im,balanced:{...rm,name:`balanced`,px:145e4,ratio:1,msaa:0,mirror:.25,ao:0,fine:0,people:.5,near:11,lod:1.7,air:.5,far:5,age:30,rest:2,dots:0},light:{...rm,name:`light`,px:7e5,ratio:1,msaa:0,mirror:.2,ao:0,fine:-1,people:.3,near:5,lod:2.6,air:.32,far:9,age:60,rest:3,dots:0,shape:.12}},om=[`full`,`balanced`,`light`],sm=`shibuya-graphics`,cm=class{constructor(e,t,n=1){this.phone=e,this.cut=n;let r=null;try{r=localStorage.getItem(sm)}catch{}this.mode=om.includes(t)?t:om.includes(r)?r:`full`,this.t=[],this.last=0,this.slow=0,this.told=!1}get q(){return this.mode===`full`&&this.phone?im:am[this.mode]}ratio(e,t,n){return Math.min(n,this.q.ratio,Math.sqrt(this.q.px/Math.max(1,e*t)))*this.cut}next(){this.mode=om[(om.indexOf(this.mode)+1)%om.length],this.told=!0;try{localStorage.setItem(sm,this.mode)}catch{}return this.mode}struggling(e){let t=e-this.last;if(this.last=e,this.told||this.mode!==`full`||t>2500||(this.t.push(t),this.t.length<40))return!1;let n=this.t.sort((e,t)=>e-t)[20];return this.t=[],this.slow=n>48?this.slow+1:0,this.slow>2&&(this.told=!0)}},lm=(e,t,n)=>new F(e,t,n),um=lm(.115,.8,-.15).normalize(),dm=new ct().setFromUnitVectors(lm(0,1,0),um),fm={walk:`walk_u`,stroll:`stroll_u`,brisk:`brisk_u`,hurry:`hurry_u`,idle:`idle_u`,phone:`idle_u`,talk:`idle_u`,look:`idle_u`},pm=[[`walk_u`,`walk`],[`stroll_u`,`stroll`],[`idle_u`,`idle`],[`brisk_u`,`walk`],[`hurry_u`,`walk`]],mm=e=>lm(-.185,e.neck[1]-.115,.235);function hm(e,t,n,r){let i=e=>t.indexOf(`Bip01 R `+e),a=i(`UpperArm`),o=i(`Forearm`),s=i(`Hand`),c=[0,1,2,3,4].map(e=>i(`Finger`+e)),l=[0,1,2,3,4].map(e=>i(`Finger${e}1`)),u=r.map(e=>e.clone().invert()),d=(e,t)=>n[e].clone().sub(n[t]),f=d(o,a).length(),p=d(s,o).length(),m=d(o,a).normalize(),h=d(s,o).normalize(),g=lm(0,0,0);for(let e=1;e<5;e++)g.add(d(c[e],s));g.normalize();let _=d(c[1],c[4]);_.addScaledVector(g,-_.dot(g)).normalize();let v=(e,t)=>new ae().makeBasis(e.clone().cross(t),e,t),y=um.clone(),b=lm(.42,0,.9);b.addScaledVector(y,-b.dot(y)).normalize();let x=y.clone().cross(b),S=new ct().setFromRotationMatrix(v(y,b).multiply(v(_,g).transpose())),C=mm(e),w=lm(-.42,-1,-.28).normalize(),T=e=>new ct().setFromAxisAngle(y,e).multiply(S),E=new ct;return(e,t,n)=>{let r=t[a],i=C.clone();i.y-=n,i.addScaledVector(b,-.088).addScaledVector(x,-.03);let g=i.clone().sub(r),_=g.length(),v=f+p-.004;_>v&&(g.multiplyScalar(v/_),_=v,i.copy(r).add(g)),g.normalize();let y=(f*f+_*_-p*p)/(2*f*_),D=w.clone().addScaledVector(g,-w.dot(g)).normalize(),O=r.clone().addScaledVector(g,f*y).addScaledVector(D,f*Math.sqrt(Math.max(0,1-y*y)));e[a].copy(E.setFromUnitVectors(m,O.clone().sub(r).normalize())).multiply(u[a]),t[o].copy(O),e[o].copy(E.setFromUnitVectors(h,i.clone().sub(O).normalize())).multiply(u[o]),t[s].copy(i),e[s].copy(S).multiply(u[s]);for(let n=0;n<5;n++){let r=T(n?1.15:.35),a=T(n?2.55:.95);t[c[n]].copy(d(c[n],s).applyQuaternion(S)).add(i),e[c[n]].copy(r).multiply(u[c[n]]),t[l[n]].copy(d(l[n],c[n]).applyQuaternion(r)).add(t[c[n]]),e[l[n]].copy(a).multiply(u[l[n]])}}}var gm=1800,_m=8,eh=.54,th=.84,nh=.235,rh=1.22,ih=(e,t)=>{let n=Math.abs(Math.cos(t*_m/2)),r=eh*Math.sin(e*rh)/Math.sin(rh)*(1-.085*(1-n)*e*e),i=th-nh*(1-Math.cos(e*rh))/(1-Math.cos(rh))+.012*(1-n)*e;return[Math.cos(t)*r,i,Math.sin(t)*r]},ah=class{constructor(){this.group=new lt;let e=()=>new C(new Float32Array(gm*4),4).setUsage(A),t=()=>{let e=[],t=[],n=[];for(let n=0;n<=9;n++)for(let r=0;r<=48;r++){let i=r/48*Math.PI*2;e.push(...ih(n/9,i)),t.push(r/48,n/9)}for(let e=0;e<9;e++)for(let t=0;t<48;t++){let r=e*49+t;n.push(r,r+1,r+48+1,r+1,r+48+2,r+48+1)}return[e,t,n]},n=()=>{let e=[],t=[],n=[],r=(r,i,a,o=6)=>{let s=e.length/3;r.forEach((n,s)=>{let c=lm(...r[Math.min(s+1,r.length-1)]).sub(lm(...r[Math.max(s-1,0)])).normalize(),l=(Math.abs(c.y)>.9?lm(1,0,0):lm(0,1,0)).clone().cross(c).normalize(),u=c.clone().cross(l),d=Array.isArray(i)?i[s]:i;for(let i=0;i<=o;i++){let c=i/o*6.2832;e.push(n[0]+(l.x*Math.cos(c)+u.x*Math.sin(c))*d,n[1]+(l.y*Math.cos(c)+u.y*Math.sin(c))*d,n[2]+(l.z*Math.cos(c)+u.z*Math.sin(c))*d),t.push(a,s/(r.length-1))}});for(let e=0;e<r.length-1;e++)for(let t=0;t<o;t++){let r=s+e*(o+1)+t;n.push(r,r+1,r+o+1,r+1,r+o+2,r+o+1)}};r([[0,.06,0],[0,.45,0],[0,th,0]],.0052,2),r([[0,th,0],[0,.885,0]],[.007,.003],2);let i=[[0,.07,0],[0,-.06,0],[0,-.11,0]];for(let e=1;e<=8;e++){let t=e/8*Math.PI;i.push([0,-.11-Math.sin(t)*.034,.034-Math.cos(t)*.034])}i.push([0,-.09,.068]),r(i,.0112,3,8);for(let e=0;e<_m;e++){let t=e/_m*Math.PI*2,n=[];for(let e=0;e<=7;e++){let r=ih(e/7,t);r[1]-=.006,n.push(r)}n.push(ih(1.03,t)),r(n,.003,1,4);let i=ih(.52,t);r([[0,.6399999999999999,0],[i[0],i[1]-.008,i[2]]],.0024,1,4)}return[e,t,n]},r=([t,n,r],a,o)=>{let s=new D;s.setAttribute(`position`,new P(new Float32Array(t),3)),s.setAttribute(`uv`,new P(new Float32Array(n),2)),s.setIndex(r);let c=e(),l=e();s.setAttribute(`iPos`,c),s.setAttribute(`iB`,l),s.instanceCount=0;let u=new N(s,B(i,a,{tilt:{value:new f().setFromMatrix4(new ae().makeRotationFromQuaternion(dm))}},o));return u.frustumCulled=!1,u.matrixAutoUpdate=!1,this.group.add(u),{m:u,a:c,b:l,g:s}},i=`${ci} ${ai} uniform mat4 projectionMatrix, viewMatrix; uniform mat3 tilt; in vec3 position; in vec2 uv; in vec4 iPos, iB; out vec3 vWp, vA, vL, vD; out vec2 vUv; flat out float vS; void main(){ vec3 p = position; float o = iB.y, up = smoothstep(.10, .35, p.y), rad = length(p.xz); if (p.y > .10) { p.xz *= mix(.10, 1., o); p.y -= (1. - o)*rad*.9; } p.y += up*iB.w; p = tilt*p*iB.z; float c = cos(iPos.w), s = sin(iPos.w); vWp = vec3(c*p.x + s*p.z, p.y, c*p.z - s*p.x) + iPos.xyz; vec3 ax = tilt*vec3(0., 1., 0.); vA = vec3(c*ax.x + s*ax.z, ax.y, c*ax.z - s*ax.x); vS = iB.x; vUv = uv; vL = probe(vWp + vec3(0., .35, 0.), vec3(0., 1., 0.)); vD = probe(vWp - vec3(0., .25, 0.), vec3(0., -1., 0.)); gl_Position = projectionMatrix*viewMatrix*vec4(vWp, 1.); }`,a=`${ci} ${ui} in vec3 vWp, vA, vL, vD; in vec2 vUv; flat in float vS; vec3 nrm(){ vec3 n = normalize(cross(dFdx(vWp), dFdy(vWp))); return n; }`;this.frame=r(n(),`${a} void main(){ if (vWp.y < clipY) discard; vec3 V = normalize(eye - vWp), N = nrm(); if (dot(N, V) < 0.) N = -N; float k = vUv.x; bool clear = vS < .60; vec3 alb = k < 1.5 ? vec3(.55, .56, .58) : k < 2.5 ? vec3(.62, .63, .65) : clear ? vec3(.80, .80, .78) : vec3(.045, .035, .030); float m = k < 2.5 ? .75 : 0.; vec3 E = mix(vD, vL, .5 + .5*N.y); outColor = vec4(fog(alb*(1. - m*.6)*E + envSpec(N, V, .32, mix(vec3(.04), alb, m), .8, vWp), vWp), 1.); }`,{side:2}),this.cloth=r(t(),`${a} void main(){ if (vWp.y < clipY) discard; vec3 V = normalize(eye - vWp), N = nrm(); if (dot(N, vA) < 0.) N = -N; float in_ = step(dot(N, V), 0.); vec3 F = in_ > .5 ? -N : N; float h = fract(vS*37.); vec3 alb = h < .34 ? vec3(.012, .013, .016) : h < .54 ? vec3(.012, .022, .060) : h < .70 ? vec3(.21, .012, .018) : h < .84 ? vec3(.10, .085, .062) : vec3(.018, .055, .040); alb *= .85 + .25*noise(vUv*vec2(260., 90.)); float cap = cover*step(.35, vA.y)*in_*0. + (1. - in_)*cover*smoothstep(1., .45, vUv.y)*smoothstep(.35, .6, noise(vWp.xz*9.) + .15); alb = mix(alb, vec3(.52,.56,.62), cap); float seam = abs(fract(vUv.x*8. + .5) - .5); alb *= mix(.55, 1., smoothstep(.0, .012, seam)); float hem = smoothstep(.965, .985, vUv.y); alb = mix(alb, alb*1.7 + .01, hem); vec3 E = mix(vD, vL, .5 + .5*F.y); vec3 thru = alb*mix(vL, vD, .5 + .5*F.y)*.55; float wetK = 1. - in_; outColor = vec4(fog(alb*E + thru + envSpec(F, V, mix(.85, .30, wetK), vec3(.04), .8, vWp)*mix(.3, 1., wetK), vWp), 1.); }`,{side:2}),this.vinyl=r(t(),`${a} void main(){ if (vWp.y < clipY) discard; vec3 V = normalize(eye - vWp), N = nrm(); if (dot(N, V) < 0.) N = -N; float d = distance(vWp, eye), nv = max(dot(N, V), 0.), f = .05 + .95*pow(max(0., 1. - nv), 4.5); vec2 g = vec2(vUv.x*150.*(.15 + vUv.y), vUv.y*34.), id = floor(g), o = fract(g) - .5 - (vec2(hash(id + vS*9.), hash(id + 7.)) - .5)*.55; float drop = step(.52, hash(id + 3.1 + vS))*smoothstep(.30, .16, length(o))*smoothstep(16., 5., d); vec3 M = normalize(N + vec3(o.x, o.y, o.x)*drop*2.2); vec3 r = min(envAt(reflect(-V, M), vWp, mix(.10, .03, drop)), vec3(6.)); float seam = 1. - smoothstep(.004, .016, abs(fract(vUv.x*8. + .5) - .5)), hem = smoothstep(.955, .975, vUv.y); vec3 milk = vec3(.62, .68, .70)*(vL*.6 + vD*.4); float a = .13 + .10*smoothstep(.5, 1., vUv.y) + .30*seam + .42*hem + .16*drop; vec3 c = milk*a + r*(f + .05 + drop*.25) + milk*pow(1. - nv, 3.)*.25; a = clamp(a + f*.55, 0., .92); c = fog(c, vWp); outColor = vec4(c, a); }`,{side:2,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205}),this.vinyl.m.renderOrder=7,this.group.visible=!1,this.sort=[]}update(e,t,n,r){let i=this.sort;i.length=0;for(let t of e){if(t.open<.03)continue;let e=Math.hypot(t.x-n.x,t.y-n.y,t.z-n.z);if(e>150)continue;let a=!1;for(let e of r)if(e.normal.x*t.x+e.normal.y*(t.y+1.8)+e.normal.z*t.z+e.constant<-1.2){a=!0;break}a||i.push([e,t])}if(this.group.visible=i.length>0,!i.length)return;i.sort((e,t)=>t[0]-e[0]);let a=(e,n,r)=>{let i=t[r.c].grip,a=r.size,o=Math.cos(r.yaw),s=Math.sin(r.yaw);e.a.setXYZW(n,r.x+(o*i.x+s*i.z)*a,r.y+i.y*a,r.z+(o*i.z-s*i.x)*a,r.yaw),e.b.setXYZW(n,r.tall,r.open,a,r.tall*13.7%1*.11)},o=0,s=0,c=0;for(let[e,t]of i)e<70&&o<gm&&a(this.frame,o++,t),t.tall<.6?c<gm&&a(this.vinyl,c++,t):s<gm&&a(this.cloth,s++,t);for(let[e,t]of[[this.frame,o],[this.cloth,s],[this.vinyl,c]]){e.g.instanceCount=t,e.m.visible=t>0;for(let n of[e.a,e.b])n.clearUpdateRanges(),n.addUpdateRange(0,t*4),n.needsUpdate=!0}}},W=(e,t,n)=>new F(e,t,n),oh=W(1,0,0),sh={drive_car:{lean:8,leg:[.22,.7],foot:.4,wheel:[.36,.42,.195,.43,.9]},ride_car:{lean:13,leg:[.22,.68],foot:.25},drive_van:{lean:3,leg:[.36,.5],foot:.2,wheel:[.16,.38,.185,.47,.88]},drive_truck:{lean:3,leg:[.46,.42],foot:.1,wheel:[.2,.38,.21,.77,.64]},drive_bus:{lean:2,leg:[.36,.5],foot:.15,wheel:[.21,.35,.235,.93,.36]},ride_van:{lean:5,leg:[.36,.48],foot:.1},sit_doze:{nod:30},sit_phone:{phone:!0,nod:8}},ch=[...Object.keys(sh).map(e=>[e,`sit`,3]),[`strap`,`idle`,3],[`eat`,`sit`,2],[`read`,`idle`,3],[`cook`,`idle`,2],[`sip`,`sit`,2]];function lh(e,t,n,r,i,a){let o=e=>t.indexOf(`Bip01 `+e),s=r.map(e=>e.clone().invert()),c=(e,t)=>n[e].clone().sub(n[t]),l=new ct,u=new ct,d=e=>{let t=o(`${e} UpperArm`),n=o(`${e} Forearm`),r=o(`${e} Hand`),i=[0,1,2,3,4].map(t=>o(`${e} Finger${t}`)),a=[0,1,2,3,4].map(t=>o(`${e} Finger${t}1`)),s=W(0,0,0);for(let e=1;e<5;e++)s.add(c(i[e],r));s.normalize();let l=c(i[1],i[4]);return l.addScaledVector(s,-l.dot(s)).normalize(),{s:e===`R`?1:-1,arm:[t,n,r],leg:[o(`${e} Thigh`),o(`${e} Calf`),o(`${e} Foot`)],toe:o(`${e} Toe0`),fin:i,tip:a,fr:s,kr:l}},f=[d(`R`),d(`L`)],p=new Set(f.flatMap(e=>[...e.leg,e.toe])),m=o(`Neck`),h=o(`Head`),g=new Set(f.flatMap(e=>[o(`${e.s>0?`R`:`L`} Clavicle`),...e.arm,...e.fin,...e.tip])),_=new Set([o(`Spine1`),o(`Spine2`),m,h,...g]),v=(t,n)=>{for(let r=0;r<n.length;r++)i[r]&&n[r].copy(i[r]).applyQuaternion(t[e.parent[r]]).add(n[e.parent[r]])},y=(e,t,[n,r,i],a,o)=>{let u=c(r,n),d=c(i,r),f=u.length(),p=d.length(),m=a.clone().sub(t[n]),h=m.length();h=Math.min(h,f+p-.004),m.normalize();let g=(f*f+h*h-p*p)/(2*f*h),_=o.clone().addScaledVector(m,-o.dot(m)).normalize(),v=t[n].clone().addScaledVector(m,f*g).addScaledVector(_,f*Math.sqrt(Math.max(0,1-g*g))),y=t[n].clone().addScaledVector(m,h);e[n].copy(l.setFromUnitVectors(u.normalize(),v.clone().sub(t[n]).normalize())).multiply(s[n]),e[r].copy(l.setFromUnitVectors(d.normalize(),y.sub(v).normalize())).multiply(s[r])},b=(e,t)=>new ae().makeBasis(e.clone().cross(t),e,t),x=(e,t,n,r,i,a,o,c=1,l=.086,d=.028)=>{i=i.clone().normalize(),a=a.clone().addScaledVector(i,-a.dot(i)).normalize();let f=i.clone().cross(a).multiplyScalar(n.s),p=new ct().setFromRotationMatrix(b(i,a).multiply(b(n.kr,n.fr).transpose())),m=r.clone().addScaledVector(a,-l).addScaledVector(f,-d);y(e,t,n.arm,m,o),e[n.arm[2]].copy(p).multiply(s[n.arm[2]]);for(let t=0;t<5;t++)for(let[r,a]of[[n.fin,t?1.15:.35],[n.tip,t?2.45:.95]])e[r[t]].copy(u.setFromAxisAngle(i,a*c*n.s)).multiply(p).multiply(s[r[t]])},S=e=>(t,n,r,i,o,c)=>{if(e.phone){let e=a(`phone`,o/c);for(let n of _)e(n,t[n])}if(e.lean){u.setFromAxisAngle(oh,-e.lean*Math.PI/180);for(let n=0;n<t.length;n++)!p.has(n)&&n!==h&&(n===m?t[n].premultiply(l.setFromAxisAngle(oh,-e.lean*Math.PI/360)):t[n].premultiply(u))}e.nod&&(t[m].premultiply(l.setFromAxisAngle(oh,e.nod*.4*Math.PI/180)),t[h].premultiply(l.setFromAxisAngle(oh,e.nod*Math.PI/180))),v(t,n);let d=n[0];if(e.leg)for(let r of f){y(t,n,r.leg,W(d.x-r.s*(r.s>0?.1:.13),d.y-e.leg[0],d.z+e.leg[1]-(r.s>0?0:.05)),W(-r.s*.22,1,.35));let i=l.setFromAxisAngle(oh,-e.foot);t[r.leg[2]].copy(i).multiply(s[r.leg[2]]),t[r.toe].copy(i).multiply(s[r.toe])}if(e.wheel){let[r,i,a,s,l]=e.wheel,u=W(0,l,s),p=Math.sin(o/c*6.2832)*.05;for(let e of f){let o=.36+p*e.s,s=W(-e.s,0,0),c=W(d.x,d.y+r,d.z+i).addScaledVector(s,a*Math.cos(o)).addScaledVector(u,a*Math.sin(o)),l=s.clone().multiplyScalar(-Math.sin(o)).addScaledVector(u,Math.cos(o));x(t,n,e,c,l,W(0,.15,1),W(-e.s*.45,-1,-.15))}}v(t,n)},C={};for(let e in sh)C[e]=S(sh[e]);C.strap=(e,t,n)=>{v(e,t);let r=f[0];x(e,t,r,W(-.2,1.66-n,.26),W(1,0,0),W(0,1,.25),W(-.5,-1,.25)),v(e,t)};let w=(e,t,n)=>{u.setFromAxisAngle(oh,n*Math.PI/180);for(let t=1;t<e.length;t++)!p.has(t)&&t!==h&&e[t].premultiply(t===m?l.setFromAxisAngle(oh,n*Math.PI/360):u)},T=(e,t)=>{e[m].premultiply(l.setFromAxisAngle(oh,t*.4*Math.PI/180)),e[h].premultiply(l.setFromAxisAngle(oh,t*Math.PI/180))},E=(e,t,n,r,i)=>{let a=e=>e*e*(3-2*e),o=e=>a(Math.min(1,Math.max(0,e)));return o((e-t)/(n-t))*(1-o((e-r)/(i-r)))};return e.track={eat:[],read:[],sip:[]},C.eat=(t,i,a,o,s,c)=>{let l=s/c,u=E(l,.22,.4,.6,.74),d=E(l,.04,.14,.18,.24);w(t,i,13+u*11),T(t,12+u*6),v(t,i);let p=i[0],m=W(0,e.eyes[1]-.072,e.eyes[2]+.022).sub(n[h]).applyQuaternion(t[h].clone().multiply(r[h])).add(i[h]),g=W(p.x-.01,p.y+.335-d*.045,p.z+.535).lerp(m,u),_=W(-.42,.86,-.28).lerp(W(-.62,.16,.77),u).normalize(),y=g.clone().addScaledVector(_,.165);x(t,i,f[0],y,W(-.35,.62,-.55),W(.62,-.18,.62).lerp(W(.7,.15,-.4),u),W(-.75,-1,-.1)),x(t,i,f[1],W(p.x+.125,p.y+.285,p.z+.47),W(-.15,1,.1),W(-.5,0,.85),W(.55,-1,-.05)),v(t,i),e.track.eat[s]=[y.x,y.y,y.z,g.x,g.y,g.z]},C.read=(t,n,r,i,a,s)=>{let c=Math.sin(a/s*6.2832),l=E(a/s,.6,.66,.7,.78);T(t,25+c*1.5),v(t,n);let u=n[o(`Spine2`)],d=W(u.x,u.y+.015+c*.004,u.z+.335);for(let e of f)x(t,n,e,W(d.x-e.s*(.128-(e.s>0?l*.05:0)),d.y-.035,d.z-.012-(e.s>0?l*.05:0)),W(0,.84,.55),W(e.s*.45,-.45,.75),W(-e.s*.55,-1,-.1));v(t,n),e.track.read[a]=[d.x,d.y-r*0,d.z]},C.sip=(t,i,a,o,s,c)=>{let l=s/c,u=E(l,.5,.58,.7,.79),d=1-E(l,.06,.14,.34,.42);w(t,i,4+d*3+u*2),T(t,5+d*7-u*3),v(t,i);let p=i[0],m=u*.52,g=W(0,e.eyes[1]-.07,e.eyes[2]+.02).sub(n[h]).applyQuaternion(t[h].clone().multiply(r[h])).add(i[h]),_=new ct().setFromAxisAngle(oh,-m),y=W(p.x,p.y+.285,p.z+.285).lerp(g.clone().sub(W(0,.066,-.041).applyQuaternion(_)),u),b=y.clone().add(W(0,.03,0).applyQuaternion(_)),S=W(0,1,0).applyQuaternion(_);for(let e of f)x(t,i,e,b,S,W(e.s*.34,.12,.93).applyQuaternion(_),W(-e.s*.7,-1,-.15),.34,.084,.07);v(t,i),e.track.sip[s]=[y.x,y.y,y.z,m]},C.cook=(e,t,n,r,i,a)=>{let s=i/a*6.2832*4;w(e,t,9),T(e,19),v(e,t);let c=t[o(`Spine2`)];x(e,t,f[0],W(c.x-.13+Math.cos(s)*.055,c.y-.135+Math.sin(s*2)*.016,c.z+.43+Math.sin(s)*.055),W(.12,1,.25),W(.35,-.1,.9),W(-.8,-1,-.2)),x(e,t,f[1],W(c.x+.19,c.y-.22,c.z+.33),W(-1,.1,.1),W(0,-.2,1),W(.8,-1,-.2)),v(e,t)},C}var uh={sedan:[`drive_car`,.325,.135,.51,.92],mercedes:[`drive_car`,.355,.075,.5,.92],evoque:[`drive_car`,.38,.1,.64,.94],van:[`drive_van`,.38,.8,.975,.95],truck:[`drive_truck`,.46,1.6,1.155,.97],bus:[`drive_bus`,.66,3.7,1.145,.97]},dh={mercedes:[`ride_car`,-.355,.03,.51,.92],evoque:[`ride_car`,-.38,.04,.64,.94],van:[`ride_van`,-.38,.78,.97,.95],truck:[`ride_van`,-.46,1.58,1.15,.97]},fh=[...[1.55,.72,-.1,-.92,-1.74].map(e=>[.92,e,.42]),...[1.95,1.15].map(e=>[-.92,e,.42]),...[-3,-3.75,-4.5].flatMap(e=>[-.93,-.45,.45,.93].map(t=>[t,e,.76]))],ph=[[.36,1.68],[.36,.84],[.36,-.42],[.36,-1.68],[-.36,1.28],[-.36,-.4],[-.36,-1.24],[-.36,-2.08]],mh=Math.random,hh=e=>e[Math.floor(mh()*e.length)];function gh(e,t,n){let r=[],i=[],a=n.map((e,t)=>(e.p.gender===`m`&&r.push(t),/^Business_Male/.test(e.p.name)&&i.push(t),t)),o=[],s=(e,t,n,r,i,s,c={})=>o.push({c:hh(a),clip:e,lx:-t,lz:n,ly:r,size:i,cab:s,coat:mh()<.8?Math.floor(mh()*10):-1,hat:-1,scarf:mh()<.3?Math.floor(mh()*8):-1,t0:mh(),turn:0,mix:0,hold:!1,x:0,y:0,z:0,yaw:0,t:0,...c}),[c,l,u,d,f]=uh[t];if(e===`taxi`?s(c,l,u,d,f,1,{c:hh(i),coat:-1,scarf:-1}):t===`bus`?s(c,l,u,d,f,3,{c:hh(i),coat:1,scarf:-1}):t===`truck`||t===`van`?s(c,l,u,d,f,1,{c:hh(r),coat:hh([-1,1,3,5]),scarf:-1}):s(c,l,u,d,f,1),e!==`taxi`&&dh[t]&&mh()<(t===`truck`?.3:.42)){let[e,n,r,i,a]=dh[t];s(e,n,r,i,a,1)}if(t===`bus`){let e=.35+mh()*.45;for(let[t,n,r]of fh)mh()<e&&s(hh([`sit`,`sit`,`sit_phone`,`sit_phone`,`sit_doze`]),t,n+.05,r+.565,.94+mh()*.06,2,{hat:mh()<.16?Math.floor(mh()*8):-1,turn:(mh()-.5)*.16});for(let[t,n]of ph)if(mh()<e*.45){let e=t>0?1:-1;s(`strap`,t,n,.42,.96+mh()*.05,2,{turn:-e*Math.PI/2,foot:!0})}}for(let e of o)e.ly-=e.foot?0:n[e.c].seat*e.size;return o}var _h=[[`brisk`,`walk`,1.14],[`hurry`,`walk`,1.42]],eg={walk:1,stroll:1,walk_u:1,stroll_u:1,brisk:1.14,hurry:1.42,brisk_u:1.14,hurry_u:1.42},tg=new F(1,0,0),ng=new F(0,1,0);function rg(e,t,n,r,i){let a=e=>t.indexOf(`Bip01 `+e),o=[`L`,`R`].map(e=>({thigh:a(e+` Thigh`),calf:a(e+` Calf`),foot:a(e+` Foot`),toe:a(e+` Toe0`),arm:[`UpperArm`,`Forearm`,`Hand`,...[0,1,2,3,4].flatMap(e=>[`Finger`+e,`Finger${e}1`])].map(t=>a(`${e} ${t}`)),up:a(e+` UpperArm`),fore:a(e+` Forearm`),clav:a(e+` Clavicle`)})),s=a(`Pelvis`),c=a(`Spine`),l=a(`Spine1`),u=a(`Spine2`);a(`Neck`);let d=new Set(o.flatMap(e=>[e.thigh,e.calf,e.foot,e.toe])),f=o.map(e=>n[e.calf].distanceTo(n[e.thigh])),p=o.map(e=>n[e.foot].distanceTo(n[e.calf])),m=new ct,h=new F,g=new F,_=new F,v=new F,y=(e,t,n,r)=>e[t].premultiply(m.setFromAxisAngle(n,r));return{study:(e,t,n,r,i)=>{let a=Array.from({length:t},(t,n)=>{let{Q:r,H:i}=e(n);return{hip:i[s].z,thigh:o.map(e=>i[e.thigh].clone()),foot:o.map(e=>i[e.foot].clone()),toe:o.map(e=>i[e.toe].clone()),arm:o.map(e=>{let t=i[e.fore].clone().sub(i[e.up]);return Math.atan2(t.z,-t.y)})}}),c=r*i*n/t,l=(e,t)=>e.hip+(e.foot[t].z-e.hip)*i+(e.toe[t].z-e.foot[t].z),u=o.map((e,n)=>{let r=a.map(e=>e.toe[n].y),i=Math.min(...r),o=r.map(e=>e<i+.024),s=new Float32Array(t),u=o.findIndex((e,n)=>e&&!o[(n+t-1)%t]);if(u<0)return s;let d=[];for(let e=0;e<t&&o[(u+e)%t];e++)d.push((u+e)%t);let f=d.reduce((e,t,r)=>e+l(a[t],n)+c*r,0)/d.length;d.forEach((e,t)=>{s[e]=f-c*t-l(a[e],n)});let p=s[d.at(-1)],m=s[d[0]],h=t-d.length;for(let e=1;e<=h;e++){let n=e/(h+1),r=n*n*(3-2*n);s[(d.at(-1)+e)%t]=p+(m-p)*r}return s}),d=0,m=0;a.forEach((e,n)=>{let r=n/t*2*Math.PI,i=e.foot[0].y-e.foot[1].y;d+=i*Math.cos(r),m+=i*Math.sin(r)});let h=Math.atan2(m,d),g=0,_=0;a.forEach((e,n)=>{let r=n/t*2*Math.PI,i=e.foot[0].z-e.foot[1].z;g+=i*Math.cos(r),_+=i*Math.sin(r)});let v=Math.atan2(_,g),y=o.map((e,n)=>a.reduce((e,t)=>e+t.arm[n],0)/t),b=new Float32Array(t);a.forEach((e,t)=>o.forEach((n,r)=>{+e.foot[r].z-e.thigh[r].z;let a=e.hip+(e.foot[r].z-e.hip)*i+u[r][t]-e.thigh[r].z,o=(f[r]+p[r])*.9985,s=e.thigh[r].y-e.foot[r].y;Math.abs(a)<o&&(b[t]=Math.max(b[t],s-Math.sqrt(o*o-a*a-(e.foot[r].x-e.thigh[r].x)**2*.9)))}));let x=b.map((e,n)=>Math.max(b[(n+t-1)%t],b[n],b[(n+1)%t]));return{F:a,lock:u,swing:h,ahead:v,rest:y,drop:x.map((e,n)=>{let r=0,i=0;for(let e=-3;e<=3;e++){let a=Math.exp(-e*e/4);r+=a*x[(n+e+t)%t],i+=a}return Math.min(.085,r/i)}),s:i}},apply(e,t,n,a,b,x){let S=n.F[a],C=a/b*2*Math.PI,w=Math.cos(C-n.swing),T=Math.cos(C-n.ahead),E=Math.min(1.5,.75+n.s*.25),D=o.map(e=>t[e.calf].clone()),O=-T*.085*E;t[s].x-=w*(i?.02:.017)*E,t[s].y-=n.drop[a];let k=w*(i?.052:.034)*E;y(e,s,ng,O),y(e,s,new F(0,0,1),-k),y(e,c,ng,O*.35),y(e,l,ng,-O*.35),y(e,u,ng,-O*1.05);for(let t of o)y(e,t.clav,ng,-O*1.05);if(n.s>1){let t=(n.s-1)*.13;for(let n of[c,l,u])y(e,n,tg,t);o.forEach((t,r)=>{let i=-(S.arm[r]-n.rest[r])*(n.s-1)*.85;for(let n of t.arm)y(e,n,tg,i)})}for(let n=0;n<e.length;n++)x[n]>=0&&(!d.has(n)||n===o[0].thigh||n===o[1].thigh)&&t[n].copy(r[n]).applyQuaternion(e[x[n]]).add(t[x[n]]);o.forEach((i,o)=>{let s=_.set(S.foot[o].x,S.foot[o].y,S.hip+(S.foot[o].z-S.hip)*n.s+n.lock[o][a]),c=t[i.thigh],l=h.copy(s).sub(c),u=l.length(),d=(f[o]+p[o])*.9995;u>d&&(l.multiplyScalar(d/u),u=d,s.copy(c).add(l)),l.divideScalar(u);let y=Math.max(-1,Math.min(1,(f[o]**2+u*u-p[o]**2)/(2*f[o]*u))),b=g.copy(D[o]).sub(S.thigh[o]),x=v.copy(S.foot[o]).sub(S.thigh[o]).normalize();b.addScaledVector(x,-b.dot(x)),b.z+=.02,b.addScaledVector(l,-b.dot(l)).normalize();let C=new F().copy(c).addScaledVector(l,f[o]*y).addScaledVector(b,f[o]*Math.sqrt(1-y*y)),w=D[o].clone().sub(S.thigh[o]).normalize(),T=C.clone().sub(c).normalize(),E=S.foot[o].clone().sub(D[o]).normalize(),O=s.clone().sub(C).normalize();e[i.thigh].premultiply(m.setFromUnitVectors(w,T)),e[i.calf].premultiply(m.setFromUnitVectors(E,O)),t[i.calf].copy(C),t[i.foot].copy(s),t[i.toe].copy(r[i.toe]).applyQuaternion(e[i.foot]).add(s)})}}}var ig=Math.random,ag=/^(phone|film|read|eat|cook|sip|sit_phone|sit_doze|drive|strap)/,og=/^talk/,sg=e=>Math.atan2(Math.sin(e),Math.cos(e)),cg=(e,t)=>Math.max(-t,Math.min(t,e));function lg(e,t,n,r,i){let a=0;for(let e of n)for(let t of e)t.f?.see>0&&!t.f.far&&a++;for(let o of n)for(let n of o){let o=r.x-n.x,s=r.z-n.z,c=o*o+s*s;if(c>330){n.f&&(n.f.far=!0);continue}let l=n.f??={yaw:0,pitch:0,smile:0,blink:0,gy:0,gp:0,jaw:0,ty:0,tp:0,next:ig(),b:ig()*4,bt:9,see:0,cool:ig()*4,warm:ig(),say:0,turn:ig()*6},u=ag.test(n.clip),d=Math.sqrt(c);if((l.b-=e)<0&&(l.bt=0,l.b=ig()<.14?.28:1.8+ig()*4.6),l.bt<1){l.bt+=e/.19;let t=l.bt;l.blink=t<.36?t/.36:Math.max(0,1-(t-.36)/.64)}else l.blink=0;let f=sg(Math.atan2(o,s)-n.yaw);if(l.cool-=e,l.see>0?(l.see-=e,(Math.abs(f)>1.35||d>6.5)&&(l.see=0)):i&&a<2&&l.cool<0&&d<4.6&&Math.abs(f)<1.15&&!n.deck!=!!n.indoors&&ig()<e*(u?.06:.45)*(d<2.4?1.8:1)&&(a++,l.see=.7+ig()*(n.v>.3?1.1:2.3),l.cool=4.5+ig()*10,ig()<.4&&(l.b=0)),l.see>0)l.ty=cg(f,1.15),l.tp=Math.atan2(n.y+1.56*n.size-(n.sits?.5:0)-r.y,Math.max(.6,d)),l.next=.2;else if((l.next-=e)<0){let e=ig(),t=Math.abs(l.ty);u?(l.next=.5+ig()*1.8,l.ty=(ig()-.5)*.16,l.tp=.05+ig()*.1):(l.next=.45+ig()*ig()*4,l.ty=e<.55?(ig()-.5)*.22:e<.86?(ig()<.5?-1:1)*(.25+ig()*.55):(ig()-.5)*.4,l.tp=e>.86?.22+ig()*.14:(ig()-.55)*.13),Math.abs(l.ty-t)>.4&&ig()<.5&&(l.b=Math.min(l.b,.02))}let p=u?.25:l.see>0?.78:.62,m=Math.abs(l.ty)<.16?0:l.ty*p,h=l.tp*(u?0:.55),g=1-Math.exp(-e*(l.see>0?5.5:3.4));l.yaw+=(cg(m,.85)-l.yaw)*g,l.pitch+=(cg(h,.3)-l.pitch)*g;let _=1-Math.exp(-e*34);l.gy+=(cg(l.ty-l.yaw,.52)-l.gy)*_,l.gp+=(cg(l.tp-l.pitch+(u?.3:0),.38)-l.gp)*_,l.say>0&&(l.say-=e),l.turn-=e,l.turn<0&&(l.turn=1.6+ig()*4,l.on=og.test(n.clip)&&ig()<.6);let v=l.say>0||l.on&&og.test(n.clip),y=Math.abs(Math.sin(t*8.3+l.warm*40))*.6+Math.abs(Math.sin(t*13.1+l.warm*17))*.4;l.jaw+=((v?.15+y*.85*(Math.sin(t*2.1+l.warm*9)>-.55?1:.1):n.clip===`eat`?.1*y:0)-l.jaw)*(1-Math.exp(-e*22));let b=-.1+l.warm*.3+(l.see>0&&l.warm>.35?.45+l.warm*.35:0)+(v?.18:0);l.smile+=(b-l.smile)*(1-Math.exp(-e*4)),l.far=!1}}var ug=[[8,10],[16,24],[23,31],[29,35],[33,36]],dg=/^(idle|walk|stroll|brisk|hurry|talk|look|sit|sit_doze|ride_.*)$/,fg=/^(.*_u|phone|film|sit_phone|strap)$/;function pg(e,t,n,r,i){let a=e=>t.indexOf(`Bip01 `+e),o=[`R`,`L`].map(e=>{let t=[0,1,2,3,4].map(t=>a(`${e} Finger${t}`));return{s:e===`R`?1:-1,hand:a(`${e} Hand`),fin:t,tip:[0,1,2,3,4].map(t=>a(`${e} Finger${t}1`)),k:n[t[1]].clone().sub(n[t[4]]).normalize()}}),s=new ct,c=new ct,l=new ct,u=new F,d=new F,f=(e,t,n)=>(c.copy(s).invert().multiply(l.copy(e[t]).multiply(r[t])),sg(2*Math.atan2(d.set(c.x,c.y,c.z).dot(n),c.w)));return(e,t,n)=>{let a=dg.test(n);if(a||fg.test(n)){for(let n of o)if(!(!a&&n.s>0)){s.copy(e[n.hand]).multiply(r[n.hand]),u.copy(n.k).applyQuaternion(s).normalize();for(let r=0;r<5;r++){let a=Math.PI/180,o=f(e,n.fin[r],n.k)*n.s,s=f(e,n.tip[r],n.k)*n.s,c=r?1:.35,d=(ug[r][0]*a-o)*.8*c,p=(ug[r][0]*a+ug[r][1]*a-s)*.8*c;e[n.fin[r]].premultiply(l.setFromAxisAngle(u,d*n.s)),e[n.tip[r]].premultiply(l.setFromAxisAngle(u,p*n.s)),t[n.tip[r]].copy(i[n.tip[r]]).applyQuaternion(e[n.fin[r]]).add(t[n.fin[r]])}}}}}var mg={u32:Uint32Array,u16:Uint16Array,u8:Uint8Array,i8:Int8Array},hg=[`#1b1d23`,`#1d2944`,`#ab8a5e`,`#33343a`,`#66635c`,`#28352a`,`#d8d2c5`,`#57202a`,`#292523`,`#82694c`].map(e=>new dn(e)),gg=[`#7d1420`,`#cfc8ba`,`#1c2b25`,`#a8742a`,`#22314f`,`#26262a`,`#858992`,`#bfae96`].map(e=>new dn(e));function _g(e,t){let n=new en;for(let[r,[i,a,o,s]]of Object.entries(e.attrs)){let e=new mg[o](t,i,a);if(r===`index`)n.setIndex(new P(e,1));else if(n.setAttribute(r,new P(e,s,!0)),r===`normal`){let t=new Float32Array(a/4);for(let n=0;n<t.length;n++)t[n]=e[n*4+3];n.setAttribute(`part`,new P(t,1))}}return n.userData={lo:new F(...e.min),sz:new F(...e.size)},n}var e_=`vec3 turnX(vec3 p, float a){ float c = cos(a), s = sin(a); return vec3(p.x, c*p.y - s*p.z, s*p.y + c*p.z); } vec3 turnY(vec3 p, float a){ float c = cos(a), s = sin(a); return vec3(c*p.x + s*p.z, p.y, c*p.z - s*p.x); }
vec4 luck(float s, float k){ return fract(sin(vec4(1.7, 3.1, 5.3, 7.9)*(s*61.7 + k) + k)*4375.85453) - .5; }
vec3 person(vec3 P, float sd){ vec4 a = luck(sd, 1.), b = luck(sd, 2.), c = luck(sd, 3.); float x = P.x, hd = smoothstep(chin - .035, chin + .015, P.y), mouth = chin + .051, low = 1. - smoothstep(chin + .02, eyes.y - .02, P.y), front = smoothstep(headP.z - .02, headP.z + .06, P.z);
  if (hd > 0.) { P.x *= 1. + hd*(a.x*.085 + a.y*.125*low); P.y -= hd*a.z*.017*low; P.y += hd*a.w*.012*smoothstep(eyes.y + .02, eyes.y + .12, P.y); vec3 q = (P - vec3(0., nose.x + .004, nose.y - .008))*vec3(1., .70, .80); float nw = exp(-dot(q, q)*2500.)*hd; P.x += P.x*b.x*.52*nw; P.z += b.y*.013*nw; P.y += b.z*.009*nw; float lw = exp(-(P.y - mouth)*(P.y - mouth)*7000. - x*x*1300.)*front*hd; P.z += b.w*.0065*lw; float bw = exp(-(P.y - eyes.y - .024)*(P.y - eyes.y - .024)*4200.)*front*hd; P.z += c.x*.0075*bw; vec2 k = vec2(abs(x) - .046, P.y - eyes.y + .038); float cw = exp(-dot(k, k)*1700.)*front*hd; P.x += sign(x)*c.y*.011*cw; P.z += c.y*.006*cw; }
  float body = (1. - smoothstep(chin - .10, chin - .04, P.y))*smoothstep(.12, .45, P.y); P.x += sign(x)*min(abs(x), .19)*c.z*.15*body; P.z += (P.z - headP.z - .02)*c.z*.20*body*smoothstep(.30, .18, abs(x)); return P; }`,t_=`{ vec3 bc = vec3(ball.x*sign(P.x), ball.yz); if (face.w > .5) { vEye = 1.; vec3 q = P - bc; P = turnY(turnX(q, iFace.z), iFace.y) + bc; n = turnY(turnX(n, iFace.z), iFace.y); } else { if (face.x > .01) { float fx = face.x/lid; vLid = vec2(smoothstep(.12, .55, iFace.x)*smoothstep(.0, .2, fx), fx); vec3 q = P - bc; float a = (iFace.x*.64 + iFace.z*.42 + .04)*fx; q = turnX(q, a); q.z += iFace.x*fx*.0011; P = q + bc; n = turnX(n, a*.6); } if (face.z > .01) { float k = face.z*iLook.z; P += vec3(sign(P.x)*.0070, .0080, -.0050)*k; } if (face.y > .01) { vec3 h = vec3(0., eyes.y - .045, ball.z - .085); P = turnX(P - h, iFace.w*.070*face.y) + h; } } }`,n_=(e,t)=>`${ci} ${ai} uniform mat4 projectionMatrix, viewMatrix; uniform vec3 boxMin, boxSize; uniform highp sampler2D pose; uniform vec3 coats[10], wool[8], cuffA, cuffP; in vec4 position, normal, skinI, skinW, iPos, iPose, iWear, iLook; ${t?`in vec4 face, iFace; uniform vec3 ball; uniform float lid;`:``} uniform vec3 eyes, headP, nose; uniform float neck, chin; in vec2 uv; in float part; flat out float vSeed; out float vEye; out vec2 vLid; out vec3 vWp, vN, vR, vTint, vLight; out vec2 vUv; flat out float vPart; flat out float vHat, vCab; out float vUnder; out vec3 vT;
${e_}
mat4x3 bone(int b, int r){ vec4 a = texelFetch(pose, ivec2(b*3, r), 0), c = texelFetch(pose, ivec2(b*3 + 1, r), 0), d = texelFetch(pose, ivec2(b*3 + 2, r), 0); return mat4x3(a.x,c.x,d.x, a.y,c.y,d.y, a.z,c.z,d.z, a.w,c.w,d.w); }
mat4x3 posed(int b){ if (iPose.z > 1.5) { float u = fract(iPose.x), w = fract(iPose.y), m = iPose.z - 2.; int i = int(iPose.x), j = int(iPose.y); return (bone(b, i)*(1. - u) + bone(b, i + 1)*u)*(1. - m) + (bone(b, j)*(1. - w) + bone(b, j + 1)*w)*m; } return bone(b, int(iPose.x))*(1. - iPose.z) + bone(b, int(iPose.y))*iPose.z; } /* blended at every distance: without it, planted feet slide */
void main(){ vec3 P = boxMin + position.xyz*boxSize, n = normal.xyz; float p = floor(part + .5); vR = P; vPart = p; vSeed = iLook.w; vEye = 0.; vLid = vec2(0.); ${t?t_:``} P = person(P, iLook.w); vHat = iWear.y; vUnder = p == 9. && iWear.x >= 0. ? 1. : 0.; bool coat = iWear.x >= 0., hat = iWear.y >= 0., scarf = iWear.z >= 0., phone = mod(iWear.w, 2.) > .5; vCab = floor(iWear.w*.5 + .01);
  if (vUnder > .5 && abs(P.x) > .19 && dot(vec3(abs(P.x), P.yz) - cuffP, cuffA) > 0.) P += n*.007; bool hide = (p == 8. && !coat) || (p == 3. && !hat) || p == 10. || (p == 4. && !scarf) || (p > 4.5 && p < 6.5 && !phone) || p > 10.5; vTint = p == 8. || p == 9. ? coats[int(max(iWear.x, 0.))] : p == 3. ? wool[int(max(iWear.y, 0.))] : p == 4. ? wool[int(max(iWear.z, 0.))] : vec3(0.);
  ivec4 bi = ivec4(skinI*255. + .5); { vec4 on = vec4(equal(bi, ivec4(5))) + .42*vec4(equal(bi, ivec4(4))); float w = dot(on, skinW)/max(dot(skinW, vec4(1.)), .01); if (w > .01 && abs(iLook.x) + abs(iLook.y) > .002) { P = turnY(turnX(P - headP, iLook.y*w), iLook.x*w) + headP; n = turnY(turnX(n, iLook.y*w), iLook.x*w); } } mat4x3 K = posed(bi.x)*skinW.x + posed(bi.y)*skinW.y; float ws = skinW.x + skinW.y; ${e?`if (skinW.z > .01) { K += posed(bi.z)*skinW.z; ws += skinW.z; } if (skinW.w > .01) { K += posed(bi.w)*skinW.w; ws += skinW.w; }`:``} K *= 1./max(ws, .01); vec3 q = K*vec4(P, 1.)*iPose.w; n = mat3(K)*n; if (iWear.w > 1.5 && p == 8. && q.z < .36*iPose.w) q.y = max(q.y, .478*iPose.w); if (hide) q = vec3(0., -50., 0.);
  float c = cos(iPos.w), s = sin(iPos.w); vec3 wp = vec3(c*q.x + s*q.z, q.y, c*q.z - s*q.x) + iPos.xyz; /*SWAY*/ n = normalize(vec3(c*n.x + s*n.z, n.y, c*n.z - s*n.x)); vT = vec3(c, 0., -s); vWp = wp; vN = n; vUv = uv; vLight = probe(vec3(wp.x, wp.y, wp.z) + n*.15, n)*(.62 + .38*smoothstep(0., 1.2, q.y)); if (vCab > .5) { vec3 lamp = vec3(1., .95, .86)*(.50 + .34*n.y); vec3 dash = vec3(.60, .78, 1.)*.055*max(0., dot(n, normalize(vec3(s, -.55, c))) + .25)*smoothstep(1.5, .5, q.y); vLight = vCab < 1.5 ? vLight*.70 + dash : vCab < 2.5 ? lamp : vLight*.45 + lamp*.16; } gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.); }`,r_=`uniform vec3 nose; uniform float chin, hairL; uniform vec3 lidC; uniform float legs; flat in float vSeed; in float vEye; in vec2 vLid;
vec4 luck(float s, float k){ return fract(sin(vec4(1.7, 3.1, 5.3, 7.9)*(s*61.7 + k) + k)*4375.85453); }
/** Hair as people in Tokyo wear it: mostly black and dark brown, some dyed, some as the person was scanned. */
vec3 hairOf(float s, vec3 own, float detail){ vec4 r = luck(s, 5.); vec3 c = r.x < .40 ? vec3(.0115, .0098, .0092) : r.x < .64 ? vec3(.026, .0155, .0105) : r.x < .75 ? vec3(.066, .036, .020) : r.x < .80 ? vec3(.150, .108, .074) : r.x < .815 ? vec3(.21, .070, .085) : vec3(-1.); return c.r < 0. ? own : c*detail; }
/** Clothes keep their folds and print, but not always their colour. */
vec3 dyed(float s, vec3 c){ vec4 r = luck(s, 8.); if (r.x < .30) return c; float a = (r.y - .5)*1.5, k = .57735, cs = cos(a), sn = sin(a); vec3 q = c*cs + cross(vec3(k), c)*sn + vec3(k)*dot(vec3(k), c)*(1. - cs); float l = dot(q, vec3(.2126, .7152, .0722)); return max(vec3(0.), mix(vec3(l), q, (.25 + .65*r.z)*(1. - .55*smoothstep(.12, .45, l))))*mix(.62, 1.22, r.w); }`,i_=e=>`${ci} ${ui} ${e?ai:``} in vec3 vWp, vN, vR, vTint, vLight, vT; in vec2 vUv; flat in float vPart, vHat, vCab; in float vUnder; uniform sampler2D map, bumps; uniform vec3 brim, eyes; uniform float neck, hasBumps; uniform vec3 cuffA, cuffP; ${r_} ${e?`uniform sampler2DArray scanN; vec3 heightN(vec3 N, vec3 wp, float h, float k){ vec3 dx = dFdx(wp), dy = dFdy(wp); float hx = dFdx(h), hy = dFdy(h); vec3 r1 = cross(dy, N), r2 = cross(N, dx); float det = dot(dx, r1); vec3 g = sign(det)*(hx*r1 + hy*r2); return normalize(abs(det)*N - g*k); }`:``}
void main(){ bool body = vPart < 1.5 || abs(vPart - 8.) > .5 && vPart > 6.5 && vPart < 9.5, cloth = body && !(vUv.x > .5012 && vUv.y < .6665); bool lining = vUnder > .5; bool sleeve = lining && abs(vR.x) > .19 && dot(vec3(abs(vR.x), vR.yz) - cuffP, cuffA) > 0.; if (vWp.y < clipY) discard; if ((lining && !sleeve && (vR.y < neck - .30 || abs(vR.x) > .19))) discard; vec4 t = texture(map, vUv); vec3 N = normalize(vN), V = normalize(eye - vWp); if (!gl_FrontFacing) N = -N; if (vPart == 2. && t.a < .42) discard; if (vHat >= 0. && vPart > .5 && vPart < 2.5 && vR.y > brim.x + brim.y*(vR.z - brim.z) + .016) discard; vec3 alb = t.rgb, G = N; float rough = .78, sheen = 0., skin = 0., d = distance(vWp, eye), close = smoothstep(9., 2.5, d);
  if (lining) { alb = vTint*.8; rough = .95; } if (vPart < 2.5 || body) { float w = smoothstep(1.12, 1.45, alb.r/max(alb.g, .001))*smoothstep(1.04, 1.28, alb.g/max(alb.b, .001))*smoothstep(.05, .16, alb.r); skin = vPart < 1.5 || body ? w : 0.; }
  float hairy = vPart == 2. ? 1. : 0.; vec3 relief = vec3(.5, .5, 0.); if (hasBumps > .5 && (vPart < 2.5 || body) && !lining) { relief = texture(bumps, vUv).rgb; if (!cloth && vPart < 1.5) hairy = relief.b*(1. - step(.5, vEye)); }
  if (vLid.x > .01) { float lash = smoothstep(.86, .95, vLid.y); alb = mix(alb, lidC*mix(.97, .10, lash)*mix(vec3(1.), vec3(1.04, .95, .94), .5), vLid.x*(1. - .0*lash)); }
  if ((vPart < 2.5 || body) && !lining) { if (hairy > .02 && hairL > .0005) { float l = dot(alb, vec3(.2126, .7152, .0722)); alb = mix(alb, hairOf(vSeed, alb, clamp(l/hairL, .30, 1.7)), hairy); } skin *= 1. - hairy; vec3 alb0 = alb; vec4 q = luck(vSeed, 11.); vec3 tone = pow(vec3(mix(.90, 1.16, q.x)), vec3(1., 1.12, 1.22 + .25*q.y)); if (vEye < .5) { alb.r = mix(alb.r, min(alb.r, alb.g*2.05), skin); alb *= mix(vec3(1.), tone, skin); } if (cloth) { skin *= max(step(-.015, dot(vec3(abs(vR.x), vR.yz) - cuffP, cuffA))*step(.30, abs(vR.x)), legs*step(vR.y, .62)*step(.20, vR.y)); alb = mix(dyed(vSeed, alb0), alb, skin); } }
  if (hairy > .3) { vec3 q = normalize((vR - vec3(0., eyes.y + .015, nose.y - .105))*vec3(1., .85, 1.)); q = vT*q.x + vec3(0., q.y, 0.) + cross(vT, vec3(0., 1., 0.))*q.z; G = normalize(mix(G, q, .82*hairy)); N = normalize(mix(N, q, .66*hairy)); }
  ${e?`if (hasBumps > .5 && (vPart < 2.5 || body) && !lining && vEye < .5) N = bumpN(N, vWp, vec2(vUv.x, vUv.y), relief.xy, (cloth ? 1.05 : .80)*close); float micro = smoothstep(2.6, .7, d), cav = 1.; vec3 Ns = N; if (skin > .05 && vEye < .5) { float cold = smoothstep(.030, .012, length(vR - vec3(0., nose.xy))) + .8*exp(-dot(vec2(abs(vR.x) - .046, vR.y - eyes.y + .040), vec2(abs(vR.x) - .046, vR.y - eyes.y + .040))*2600.) + smoothstep(.066, .076, abs(vR.x))*step(chin, vR.y); float patch_ = fbm(vR.xy*70. + vR.z*50.); alb *= mix(vec3(1.), vec3(1.10, .90, .88), clamp(cold, 0., 1.)*.42*skin) * mix(vec3(1.), mix(vec3(.93, .90, .89), vec3(1.06, 1.05, 1.03), patch_), skin); if (micro > 0.) { vec3 p = vR*1550.; float h = noise(p.xy + p.z*.7)*.6 + noise(p.zy*1.9 + p.x)*.4, l = noise(vR.xy*vec2(260., 520.) + vR.z*300.); Ns = heightN(N, vWp, (h*.00020 + l*.00016)*micro*skin, 1.); cav = mix(1., .80 + .34*h, micro*skin); } float lip = exp(-(vR.y - chin - .049)*(vR.y - chin - .049)*14000. - vR.x*vR.x*2100.)*step(eyes.z, vR.z)*smoothstep(1.35, 1.9, alb.r/max(alb.g, .001)); rough = mix(.52, .44, lip); cav *= 1. - .75*exp(-(vR.y - chin - .051)*(vR.y - chin - .051)*90000.)*step(abs(vR.x), .032)*step(eyes.z, vR.z); alb *= mix(vec3(1.), vec3(.95, .80, .82), lip*.6); }`:``}
  if (vPart == 2.) { alb *= .80; rough = .62; } ${e?`if (hairy > .3) { float sf = smoothstep(1.9, .7, d), st = mix(.5, noise(vec2(vR.x*2300. + vR.z*2100., vR.y*42. + vR.z*13.)), sf), lock = noise(vec2(vR.x*210. + vR.z*190., vR.y*9.)); alb *= mix(1., (.72 + .56*st)*(.93 + .14*lock), close*hairy); rough = mix(rough, .66, hairy); cav = mix(cav, .4 + .6*st, hairy); }`:``} if (vPart == 8.) { alb = vTint; float w = noise(vR.xy*620. + vR.z*510.)*.4*close + noise(vR.xy*38. + vR.z*31.)*.6; alb *= .88 + .22*w; rough = .92; sheen = .5; ${e?`float fold = fbm(vec2(vR.x*7. + vR.z*5., vR.y*1.6) + vTint.r*9.); vec3 k = vec3(noise(vR.xy*340.), noise(vR.yz*340.), noise(vR.zx*340.)) - .5; N = normalize(N + k*.10*close + vT*(fbm(vec2(vR.x*8. + vR.z*6., vR.y*2.)) - .5)*.42 + vec3(0., (fbm(vec2(vR.y*6., vR.x*3. + vR.z*2.)) - .5)*.26, 0.)); alb *= .82 + .30*fold; float bt = length(vec2(abs(vR.x - .012) - .055, (fract((vR.y - neck)/.125) - .5)*.125)); if (vR.z > .02 && vR.y < neck - .16 && bt < .0125) { alb = vTint*.25; rough = .28; N = normalize(G + vec3(0., (fract((vR.y - neck)/.125) - .5)*7., 0.)); } if (vR.z > .02 && abs(vR.x - .075) < .0032 && vR.y < neck - .05) alb *= .35; alb *= .72 + .28*smoothstep(.0, .09, abs(vR.y - neck + .03)); if (micro > 0.) { vec3 w = texture(scanN, vec3(vec2(vR.x + vR.z, vR.y)*3.1, 11.)).rgb; N = normalize(N + (vT*(w.x - .5) + vec3(0., w.y - .5, 0.))*.7*micro); }`:``} }
${e?`  else if (cloth && !lining && skin < .5) { sheen = .22; if (micro > 0.) { vec3 an = abs(normalize(vN)); vec2 q = vec2(vR.x + vR.z, vR.y)*4.4; vec3 w = texture(scanN, vec3(q, 11.)).rgb; N = normalize(N + (vT*(w.x - .5) + vec3(0., w.y - .5, 0.))*.55*micro); alb *= 1. + (noise(vR.xy*900. + vR.z*800.) - .5)*.22*micro; } }`:``}
  else if (vPart == 3. || vPart == 4.) { alb = vTint; float a = atan(vR.x, vR.z), row = sin(vR.y*520. + sin(a*70. + vR.x*420.)*1.3); alb *= mix(.9, .74 + .30*row*close + .12*noise(vR.xy*90. + vR.z*70.), 1.); rough = 1.; sheen = .55; ${e?`N = normalize(N + vec3(0., row*.32*close, 0.) + vT*sin(a*70. + vR.x*420.)*.22*close);`:``} } else if (vPart > 4.5 && vPart < 6.5) { vec3 e = vPart > 5.5 ? vec3(.7,.85,1.)*2.6 : vec3(.01); outColor = vec4(fog(e, vWp), 1.); return; }
  float oS = openSky(vWp); if (rain > .02 && vPart != 6. && vCab < .5) { float wt = rain*oS*smoothstep(-.2, .5, G.y); alb *= mix(1., .74, wt*(1. - skin)); rough = mix(rough, .45, wt*.7); } if (cover > .02 && snow > .05 && vCab < .5) { float s = cover*oS*smoothstep(.42, .80, G.y)*smoothstep(.35, .62, noise(vR.xz*26. + vR.y*9.))*(1. - skin); alb = mix(alb, vec3(.52,.56,.62), s*.85); }
  vec3 E = vLight, S = vec3(0.); ${e?`if (d < 7.5 && vCab < .5) { vec3 p = vWp + G*.1; vec3 px = probe(p, vec3(1.,0.,0.)), nx = probe(p, vec3(-1.,0.,0.)), py = probe(p, vec3(0.,1.,0.)), ny = probe(p, vec3(0.,-1.,0.)), pz = probe(p, vec3(0.,0.,1.)), nz = probe(p, vec3(0.,0.,-1.)); vec3 W = vec3(.3,.55,.15); vec3 g = vec3(dot(px - nx, W), dot(py - ny, W), dot(pz - nz, W)); vec3 L = normalize(g + 1e-4), key = abs(px - nx)*abs(L.x) + abs(py - ny)*abs(L.y) + abs(pz - nz)*abs(L.z), amb = (px + nx + py + ny + pz + nz)/6.;
    float nl = dot(N, L); vec3 A = N*N; E = A.x*(N.x > 0. ? px : nx) + A.y*(N.y > 0. ? py : ny) + A.z*(N.z > 0. ? pz : nz); if (skin > 0. && vEye < .5) { vec3 r_ = normalize(mix(N, G, .80) + L*.34), g_ = normalize(mix(N, G, .45) + L*.14), b_ = normalize(mix(Ns, G, .10)); vec3 R2 = r_*r_, G2 = g_*g_, B2 = b_*b_; vec3 soft = vec3(R2.x*(r_.x > 0. ? px.r : nx.r) + R2.y*(r_.y > 0. ? py.r : ny.r) + R2.z*(r_.z > 0. ? pz.r : nz.r), G2.x*(g_.x > 0. ? px.g : nx.g) + G2.y*(g_.y > 0. ? py.g : ny.g) + G2.z*(g_.z > 0. ? pz.g : nz.g), B2.x*(b_.x > 0. ? px.b : nx.b) + B2.y*(b_.y > 0. ? py.b : ny.b) + B2.z*(b_.z > 0. ? pz.b : nz.b)); E = mix(E, soft, skin); }
    E = mix(amb, E, 1.03); E = max(E, amb*.34); E /= 1. + max(0., dot(E, W) - .9)*.55; E *= .60 + .40*smoothstep(0., 1.2, vR.y); if (vPart < 1.5) E *= 1. - .52*smoothstep(chin + .012, chin - .018, vR.y)*smoothstep(chin - .105, chin - .035, vR.y)*smoothstep(-.09, -.02, vR.z - eyes.z)*smoothstep(-.6, .3, .3 - G.y); 
    vec3 H = normalize(L + V); float vh = pow(1. - max(dot(H, V), 0.), 5.); vec3 M = skin > .05 && vEye < .5 ? Ns : N; float nh = max(dot(M, H), 0.);
    if (vEye > .5) { vec2 q = (vec2(abs(vR.x), vR.y) - vec2(abs(eyes.x), eyes.y))/.0152; float rr = length(q), iris = smoothstep(.50, .40, rr); alb *= mix(vec3(.80, .77, .76), vec3(1.30), iris); float lidded = 1. - .62*smoothstep(.10, .62, G.y) - .30*smoothstep(-.35, -.75, G.y); lidded *= 1. - .45*smoothstep(.55, .98, abs(q.x)); E *= lidded; cav = lidded; vec3 C = normalize(G + (vT*sign(vR.x)*q.x + vec3(0., q.y, 0.))*.55*iris); N = C; Ns = C; M = C; nh = max(dot(C, H), 0.); rough = .045; }
    float a2 = pow(max(rough, .10), 4.), D = a2/(3.1416*pow(nh*nh*(a2 - 1.) + 1., 2.)); S = key*D*max(dot(M, L), 0.)*(.03 + .97*vh)*.55*cav; if (skin > .05 && vEye < .5) { float oil = exp(-vR.x*vR.x*900.)*smoothstep(chin + .03, eyes.y, vR.y), a3 = pow(.30, 4.), D2 = a3/(3.1416*pow(nh*nh*(a3 - 1.) + 1., 2.)); S = mix(S, S*.75 + key*D2*max(dot(M, L), 0.)*(.028 + .97*vh)*.55*cav*(.22 + .55*oil), skin); float thin = smoothstep(.068, .082, abs(vR.x))*step(chin, vR.y); E += key*vec3(1., .22, .12)*thin*max(0., -dot(G, L))*.55; }
    S *= 1. - .85*smoothstep(.02, .3, hairy)*(1. - smoothstep(.3, .9, hairy)); if (hairy > .3) { float sf = smoothstep(1.9, .7, d), st = mix(.5, noise(vec2(vR.x*2300. + vR.z*2100., vR.y*42. + vR.z*13.)), sf), lock = noise(vec2(vR.x*210. + vR.z*190., vR.y*9.)); vec3 T = normalize(cross(G, vT) + vT*.25*(lock - .5)), T1 = normalize(T + G*((st - .5)*.30 + (lock - .5)*.34 - .10)), T2 = normalize(T + G*((st - .5)*.25 + (lock - .5)*.40 + .22)); float a = dot(T1, H), b2 = dot(T2, H), w = smoothstep(-.3, .7, dot(G, L))*(.55 + .6*st)*(.6 + .8*lock); S = mix(S, (key*.0135*pow(sqrt(max(0., 1. - a*a)), 70.) + key*(alb*1.3 + .0015)*pow(sqrt(max(0., 1. - b2*b2)), 14.))*w, hairy); } }`:``}
  float lum = dot(E, vec3(.3,.55,.15)); rough = specAA(N, rough); float wet_ = step(.5, vEye); vec3 col = alb*(E + live(vWp, N) + bounce(vWp, N) + flash*(.10 + 1.2*max(dot(N, flashDir), 0.))) + S + envSpec(${e?`mix(N, Ns, step(.05, skin))`:`N`}, V, rough, vec3(.035), clamp(lum*1.4, 0., .7), vWp)*mix(${e?`mix(.5, .62*cav, step(.05, skin))`:`.5`}, 1.25${e?`*cav`:``}, wet_) + alb*E*sheen*pow(1. - max(dot(N, V), 0.), 3.); outColor = vec4(fog(col, vWp), 1.); }`;function a_(e,t,n){let r=t.clone(),i=n.clone();r.x=Math.abs(r.x),i.x=Math.abs(i.x),i.sub(r).normalize();let a=e.attributes.position.array,o=e.attributes.part.array,{lo:s,sz:c}=e.userData,l=0;for(let e=0;e<o.length;e++){if(Math.round(o[e])!==8)continue;let t=Math.abs(s.x+a[e*4]/65535*c.x)-r.x,n=s.y+a[e*4+1]/65535*c.y-r.y,u=s.z+a[e*4+2]/65535*c.z-r.z,d=t*i.x+n*i.y+u*i.z,f=t*t+n*n+u*u-d*d;d>l&&f<.02&&(l=d)}return{cuffA:{value:i},cuffP:{value:r.addScaledVector(i,Math.max(.02,l-.05))}}}var o_=[[0,0],[0,1],[1,1],[1,2],[2,2],[2,3],[3,3]],s_=[3.5,7,13,26,1e9,1e9,1e9],c_=class{async load(e,{max:t=700,near:n=!0}={}){let[r,i]=await Promise.all([ri(`./people/people.json`).then(e=>e.json()),or()]);this.J=r,this.err=i.err;let a=r.bones.length,o={};this.fore=[`Bip01 R Forearm`,`Bip01 R Hand`].map(e=>r.bones.indexOf(e)),this.max=t;for(let e of[`f`,`m`]){let t=await _r(`./people/motion_${e}.bin`),n=r.motion[e].frames;o[e]={...r.motion[e],hip:new Float32Array(t,0,n*3),rot:new Int16Array(t,n*12,n*a*4)}}e();let s=r.bones.map((e,t)=>/Toe0/.test(e)?t:-1).filter(e=>e>=0),c=L.toHalfFloat,l=r.people.filter(e=>!e.role),u={coats:{value:hg},wool:{value:gg}};return this.chars=await Promise.all(l.map(async t=>{let[l,d,...f]=await Promise.all([mr(`./people/${t.name}.webp`),n?mr(`./people/${t.name}_n.webp`):null,...t.lods.map(e=>e.lod===`near`&&!n?null:_r(`./people/${e.file}`))]);e();let p=o[t.gender],m={...p.clips},h=p.frames;for(let[e,t,n]of _h)m[e]={...p.clips[t],start:h,src:t,speed:p.clips[t].speed*n},h+=p.clips[t].count;for(let[e,t]of pm)m[e]={...p.clips[t],start:h,src:t},h+=p.clips[t].count;for(let[e,t,n]of ch){let r=Math.floor(p.clips[t].count/n);m[e]={...p.clips[t],start:h,src:t,step:n,count:r},h+=r}let g=new Uint16Array(a*3*h*4),_=t.restQ.map(e=>new ct(...e).invert()),v=t.restP.map(e=>new F(...e)),y=v.map((e,n)=>t.parent[n]<0?null:e.clone().sub(v[t.parent[n]]).applyQuaternion(_[t.parent[n]])),b=v.map(()=>new F),S=v.map(()=>new ct),C=new ct,w=new ae,T=new F,E=v[0].y/+o[t.gender].hip[p.clips.idle.start*3+1],D=Math.min(...s.map(e=>v[e].y)),O={},k=hm(t,r.bones,v,_),ee=pg(t,r.bones,v,_,y),te=lh(t,r.bones,v,_,y,(e,t)=>{let n=p.clips[e],r=n.start+Math.floor(t*n.count);return(e,t)=>{let n=(r*a+e)*4;t.set(p.rot[n],p.rot[n+1],p.rot[n+2],p.rot[n+3]).normalize()}}),A=rg(t,r.bones,v,y,t.gender===`f`),ne=e=>{for(let n=0;n<a;n++){let r=(e*a+n)*4;S[n].set(p.rot[r],p.rot[r+1],p.rot[r+2],p.rot[r+3]).normalize(),t.parent[n]<0?b[n].set(p.hip[e*3],p.hip[e*3+1],p.hip[e*3+2]).multiplyScalar(E):b[n].copy(y[n]).applyQuaternion(S[t.parent[n]]).add(b[t.parent[n]])}return{Q:S,H:b}},re={};for(let e of[0,1])for(let[n,r]of Object.entries(m)){let i=9;if(!r.src||e){r.src&&(O[n]=O[r.src]);for(let o=0;o<r.count;o++){let l=r.src?m[r.src].start+o*(r.step??1):r.start+o,u=r.start+o;for(let e=0;e<a;e++){let n=(l*a+e)*4;S[e].set(p.rot[n],p.rot[n+1],p.rot[n+2],p.rot[n+3]).normalize(),t.parent[e]<0?b[e].set(p.hip[l*3],p.hip[l*3+1],p.hip[l*3+2]).multiplyScalar(E):b[e].copy(y[e]).applyQuaternion(S[t.parent[e]]).add(b[t.parent[e]])}if(e){if(eg[n]){let e=r.src?m[r.src]:r,i=re[n]??=(()=>{let t=A.study(t=>ne(e.start+t),r.count,r.seconds,e.speed*E,eg[n]);return ne(l),t})();A.apply(S,b,i,o,r.count,t.parent)}r.src&&!_h.some(e=>e[0]===n)&&(te[n]??k)(S,b,O[n],l,o,r.count),ee(S,b,n);for(let e=0;e<a;e++){C.copy(S[e]).multiply(_[e]),w.makeRotationFromQuaternion(C),T.copy(v[e]).applyQuaternion(C);let t=w.elements,r=(u*a+e)*12,i=[t[0],t[4],t[8],b[e].x-T.x,t[1],t[5],t[9],b[e].y-T.y+O[n],t[2],t[6],t[10],b[e].z-T.z];for(let e=0;e<12;e++)g[r+e]=c(i[e])}}else for(let e of s)i=Math.min(i,b[e].y)}e||(O[n]=r.lift??(n===`sit`?0:D-i))}}let ie=new ue(g,a*3,h,pn,x);ie.needsUpdate=!0;let j=dr(l,{aniso:4}),oe=d?dr(d,{srgb:!1,aniso:4}):j,M=t.lods.map((e,t)=>f[t]&&_g(e,f[t])),N=t.lods.map(e=>e.lod);{let e=t.lods[2],n=M[2].clone();n.attributes=M[2].attributes,n.userData=M[2].userData,i[e.file]&&n.setIndex(i[e.file]),M.push(n),N.push(`far`)}return{p:t,lods:o_.map(([e,n])=>M[e]&&this.batch(t,M[e],N[e],()=>({pose:{value:ie},map:{value:j},bumps:{value:oe},hasBumps:{value:+!!d},eyes:{value:new F(...t.eyes)},brim:{value:new F(...t.brim)},neck:{value:t.neck[1]},chin:{value:t.chin},hairL:{value:t.hair},lid:{value:t.lid},legs:{value:+!!/Female_Adult_(09|15)/.test(t.name)},lidC:{value:new F(...t.skin)},nose:{value:new F(t.nose[0],t.nose[1],0)},ball:{value:new F(...t.ball)},headP:{value:new F(...t.restP[r.bones.indexOf(`Bip01 Head`)])},...u}),e===n?null:[M[n],N[n]])),clips:m,seat:p.hip[(p.clips.sit.start+20)*3+1]*E,k:E,grip:mm(t)}})),this.group=new lt,this.chars.forEach(e=>e.lods.forEach(e=>e&&this.group.add(...new Set([e.mesh,e.wet])))),this}side(e){for(let t of this.chars)for(let n of t.lods)n&&n.wet!==n.mesh&&(n.wet.visible=e&&n.n>0,n.mesh.visible=!e&&n.n>0)}batch(e,t,n,r,i){let a=n===`near`?14:Math.ceil(this.max/6),o=new D;o.index=t.index,o.attributes={...t.attributes};let s={};for(let e of[`iPos`,`iPose`,`iWear`,`iLook`,`iFace`])s[e]=new C(new Float32Array(a*4),4).setUsage(A),o.setAttribute(e,s[e]);o.instanceCount=0;let c=(t,n,i)=>{let a=r();Object.assign(a,a_(n,new F(...e.restP[this.fore[0]]),new F(...e.restP[this.fore[1]])));let o=i!==`far`,s=new N(t,B(n_(o,i===`near`),i_(i===`near`),{boxMin:{value:n.userData.lo},boxSize:{value:n.userData.sz},...a},{side:o?2:0}));return s.frustumCulled=!1,s.matrixAutoUpdate=!1,s.renderOrder=-2,s},l=c(o,t,n),u=l;if(i){let e=new D;e.index=i[0].index,e.attributes={...i[0].attributes,...s},e.instanceCount=0,u=c(e,...i),u.visible=!1}return{mesh:l,wet:u,at:s,cap:a,n:0,lod:n}}draw(e,t,n,r=1,i=640){s_[5]=Math.max(26,this.err*i*2*r),s_[4]=Math.max(26,s_[5]/2);for(let e of this.chars)for(let t of e.lods)t&&(t.n=0);for(let i of e)for(let e of i){let i=e.x-t.x,a=e.z-t.z,o=e.y+1-t.y,s=Math.sqrt(i*i+o*o+a*a)*r;if(s>190)continue;let c=!1;for(let t of n)if(t.normal.x*e.x+t.normal.y*(e.y+1)+t.normal.z*e.z+t.constant<-1.6){c=!0;break}if(c)continue;let l=this.chars[e.c],u=0;for(;s>=s_[u];)u++;(!l.lods[u]||l.lods[u].n>=l.lods[u].cap)&&(u=Math.min(6,u+1));let d=l.lods[u];if(!d||d.n>=d.cap)continue;let f=d.n++*4,p=l.clips[e.hold?fm[e.clip]:e.clip]??l.clips.idle,m=(e.t%1+1)%1*p.count,h=Math.floor(m),g=d.at.iPos.array,_=d.at.iPose.array,v=d.at.iWear.array,y=d.at.iLook.array,b=d.at.iFace.array,x=e.f&&!e.f.far?e.f:null;if(y[f+3]=e.seed??=Math.random(),x?(y[f]=x.yaw,y[f+1]=x.pitch,y[f+2]=x.smile,b[f]=x.blink,b[f+1]=x.gy,b[f+2]=x.gp,b[f+3]=x.jaw):y[f]=y[f+1]=y[f+2]=b[f]=b[f+1]=b[f+2]=b[f+3]=0,g[f]=e.x,g[f+1]=e.y,g[f+2]=e.z,g[f+3]=e.yaw,e.mix>0&&u<4){let t=l.clips[e.fromHold?fm[e.from]:e.from]??p,n=(e,t)=>e>t-1?t-1:e;_[f]=p.start+n(m,p.count),_[f+1]=t.start+n((e.ft%1+1)%1*t.count,t.count),_[f+2]=2+Math.min(.999,e.mix)}else _[f]=p.start+h,_[f+1]=p.start+(h+1)%p.count,_[f+2]=m-h;_[f+3]=e.size,v[f]=e.coat,v[f+1]=e.hat,v[f+2]=e.scarf,v[f+3]=+((e.clip===`phone`||e.clip===`film`||e.clip===`sit_phone`)&&!e.hold)+2*(e.cab??0)}for(let e of this.chars)for(let t of e.lods)if(t&&(t.mesh.geometry.instanceCount=t.wet.geometry.instanceCount=t.n,t.mesh.visible=t.n>0,t.wet!==t.mesh&&(t.wet.visible=!1),t.n))for(let e in t.at)t.at[e].clearUpdateRanges(),t.at[e].addUpdateRange(0,t.n*4),t.at[e].needsUpdate=!0}},l_={u32:Uint32Array,u16:Uint16Array,u8:Uint8Array,i8:Int8Array},u_=e=>`${ci} ${ai} uniform mat4 projectionMatrix, viewMatrix; uniform vec3 boxMin, boxSize; uniform vec2 uvMin, uvSize; in vec4 position, normal, albedo, params, iPos, iCar; in vec3 iPaint, iPaint2; in vec2 uv; out vec3 vWp, vN, vAlb, vPar, vPaint, vPaint2, vLp, vLight; out vec2 vUv; out float vBrake, vBack; flat out float vLayer, vKind;
void main(){ vec3 P = boxMin + position.xyz*boxSize, n = normal.xyz; vLp = P; vUv = uvMin + uv*uvSize; vAlb = albedo.rgb*albedo.rgb; vPar = params.xyz; vPaint = iPaint; vPaint2 = iPaint2; vBrake = iCar.y; vBack = iCar.z*max(0., -n.z)*smoothstep(1.35, .45, P.y); float f = floor(params.w*255. + .5), part = floor(f/16.); vKind = f - part*16.; vLayer = floor(albedo.a*255. + .5);
  if (part > .5) { float ax = part < 1.5 ? ${e.axles[0].toFixed(3)} : ${e.axles[1].toFixed(3)}, r = ${e.radius.toFixed(3)}, c = cos(iCar.x), k = sin(iCar.x); vec2 d = vec2(P.y - r, P.z - ax); P.y = r + d.x*c - d.y*k; P.z = ax + d.x*k + d.y*c; n.yz = vec2(n.y*c - n.z*k, n.y*k + n.z*c); }
  float c = cos(iPos.w), s = sin(iPos.w); vWp = vec3(c*P.x + s*P.z, P.y, c*P.z - s*P.x) + iPos.xyz; vN = vec3(c*n.x + s*n.z, n.y, c*n.z - s*n.x); vLight = probe(vWp + vN*.3, normalize(vN))*mix(.35, 1., smoothstep(.0, .5, P.y)); gl_Position = projectionMatrix*viewMatrix*vec4(vWp, 1.); }`,d_=e=>`${ci} ${ui} uniform sampler2DArray carC, carP; in vec3 vWp, vN, vAlb, vPar, vPaint, vPaint2, vLp, vLight; in vec2 vUv; in float vBrake, vBack; flat in float vLayer, vKind;
void main(){ if (vWp.y < clipY) discard; vec3 V = normalize(eye - vWp), N = normalize(vN); if (!gl_FrontFacing) N = -N;
  ${e?`float f = .06 + .94*pow(1. - max(dot(N, V), 0.), 5.); float op = vKind == 7. ? vPar.z : .54; outColor = vec4(min(envAt(reflect(-V, N), vWp, .07), vec3(5.))*(f + .03) + vLight*.004*rain, op + (1. - op)*f*.9);`:`vec3 alb = vAlb, glow = vec3(0.); float rough = vPar.x, metal = vPar.y, coat = 0.; if (vLayer < 254.5) { vec3 at = vec3(vUv, vLayer - 7.); alb = texture(carC, at).rgb; vec3 p = texture(carP, at).rgb; rough = p.r; metal = p.g; if (vLayer < 7.5) { float k = smoothstep(.4, .6, p.b); vec3 pt = mix(vPaint, vPaint2, step(abs(vLp.y - .66), .085)); alb = mix(alb, pt, k); coat = k; rough = mix(rough, .3, k); metal *= 1. - k; } else if (vLayer < 8.5) { metal *= .25; rough = max(rough, .34); if (rough < .62) coat = .8; } }
  if (!gl_FrontFacing && vKind < 1.5) { alb = vec3(.030, .029, .028); coat = 0.; metal = 0.; rough = .9; } else if (vKind == 1.) { alb = vPaint; metal = .45; rough = .34; coat = 1.; } else if (vKind == 4. || vKind == 8.) { alb = vKind == 4. ? vPaint : vPaint2; alb *= .90 + .10*smoothstep(.25, 1.1, vLp.y + noise(vLp.zy*2.5)*.3); metal = 0.; rough = .32; coat = 1.; } else if (vKind == 9.) coat = 1.; float lum = dot(alb, vec3(.3,.55,.15)); if (vKind == 5.) glow = alb*vPar.z*5.5; if (vKind == 2.) glow = mix(vec3(1.,.93,.80), alb, .25)*(.30 + 2.1*lum*lum + .9*lum); if (vKind == 3. && (vLayer < 7.5 || vLayer > 8.5)) glow = vec3(1.,.035,.015)*(.22 + lum*1.3)*(.9 + 3.*vBrake);
  float w = rain*smoothstep(.3, 1., N.y + .4); rough = mix(rough, .15, w*.5); alb = mix(alb, vec3(.52,.56,.62), cover*smoothstep(.72, .92, N.y)*smoothstep(1. - cover*.7, 1.12 - cover*.7, noise(vLp.xz*3.) + .28)); float li = dot(vLight, vec3(.3,.55,.15)), oc = clamp(li*2. + .12, 0., 1.); vec3 col = alb*(1. - metal)*(vLight + live(vWp, N) + bounce(vWp, N) + flash*.5 + vec3(1., .93, .80)*vBack)*(vKind == 5. ? .25 : 1.) + envSpec(N, V, rough, mix(vec3(.04), alb, metal), oc, vWp) + glow; if (coat > 0.) { float fr = .04 + .96*pow(1. - max(dot(N, V), 0.), 5.); col += min(envAt(reflect(-V, N), vWp, .10), vec3(5.))*fr*coat*oc*.62; } outColor = vec4(fog(col, vWp), 1.);`} }`,f_=`${ci} uniform mat4 projectionMatrix, viewMatrix; in vec3 position; in vec4 iPos, iCar; out vec2 vM; flat out vec3 vI; /*BEAM IN*/ /*BEAM FLAT*/ void main(){ float t = position.y*.5 + .5, head = 1. - iCar.x, len = mix(2.6, min(19., iCar.w + .5), head), D = t*len; vM = vec2(position.x*(1.5 + D*mix(.35, .42, head)), D); vI = vec3(iCar.xy, len); vec3 p = vec3(vM.x, .012, (iCar.z + D)*mix(-1., 1., head)); float c = cos(iPos.w), s = sin(iPos.w); gl_Position = projectionMatrix*viewMatrix*vec4(vec3(c*p.x + s*p.z, p.y, c*p.z - s*p.x) + iPos.xyz, 1.); gl_Position.z -= .16*.014; /*BEAM PASS*/ }`,p_=`precision highp float; in vec2 vM; flat in vec3 vI; out vec4 outColor; /*BEAM FS*/ float beam(float x, float D){ float a = x/(D + 1.6); return exp(-a*a*14.); }
void main(){ float D = vM.y, X = vM.x; vec3 c; if (vI.x < .5) { float reach = mix(4.6, 7.2, smoothstep(-.10, .30, X/(D + 2.))); float f = (beam(X - .64, D)/*BEAM R*/ + beam(X + .64, D)/*BEAM L*/)*smoothstep(.15, 3.2, D)*exp(-D/reach)*1.55; f *= 1. - smoothstep(vI.z - min(3., vI.z*.4), vI.z, D); f *= smoothstep(1., .72, abs(X)/(1.5 + D*.42)); c = vec3(1., .94, .82)*f/*BEAM K*/; } else { float f = (exp(-pow((X - .66)*1.5, 2.)) + exp(-pow((X + .66)*1.5, 2.)))*smoothstep(0., .5, D)*pow(max(0., 1. - D/vI.z), 1.8)*smoothstep(1., .7, abs(X)/(1.5 + D*.35)); c = vec3(1.5, .06, .03)*f; } outColor = vec4(c*vI.y, 0.); }`,m_=`${ci} uniform mat4 projectionMatrix, viewMatrix; in vec3 position; in vec4 iL, iD; out vec2 q; flat out vec3 vC; flat out float vR; void main(){ q = position.xy; vec3 to = eye - iL.xyz; float d = length(to), f = dot(vec3(iD.x, 0., iD.y), to/d), head = 1. - iL.w, wetAir = 1. + .45*max(rain, snow); float I = iD.z*mix(smoothstep(.02, .35, f)*(.35 + .65*f), smoothstep(.02, .30, f)*(.07 + .93*pow(max(f, 0.), 9.)), head); float R = mix(.22, .62, head)*wetAir*(.55 + .45*smoothstep(1., 9., d)); vec4 v = viewMatrix*vec4(iL.xyz, 1.); float px = R*projectionMatrix[1][1]*res.y*.5/max(-v.z, .05), grow = max(1., 6./px); R *= grow; vR = max(mix(.045, .058, head)/R, 1.1/(px*grow)); vC = mix(vec3(1., .045, .02), vec3(1., .92, .78), head)*I*mix(.62, 1., head)/pow(grow, .8); v.xy += q*R; gl_Position = projectionMatrix*v; gl_Position.z -= .16*.03; if (I < .004 || iL.y < clipY) gl_Position = vec4(2., 2., 2., 1.); }`,h_=`precision highp float; in vec2 q; flat in vec3 vC; flat in float vR; out vec4 outColor; void main(){ float r = length(q); if (r > 1.) discard; float core = smoothstep(vR*1.5, vR*.45, r), e = r/.10, halo = (1./(1. + e*e) - .0099)*smoothstep(1., .55, r), ray = exp(-abs(q.y)*42.)*pow(max(0., 1. - abs(q.x)), 3.) + .5*exp(-abs(q.x)*52.)*pow(max(0., 1. - abs(q.y)), 4.); outColor = vec4(vC*(core*13. + halo*2.1 + ray*.20), 0.); }`,g_={sedan:[.55,.665,2.32,.66,.66,2.29],mercedes:[.66,.7,2.17,.66,.82,2.27],evoque:[.58,.93,2.08,.75,1.05,1.99],van:[.7,.695,2.24,.745,.97,2.28],truck:[.79,.845,2.58,.86,.72,3.27],bus:[.98,.72,5.09,1.03,1.03,5.31]},__=10.3/3,e1=3.1,t1=e=>new dn(e),n1={green:[t1(`#0f5a35`),t1(`#e08416`)],yellow:[t1(`#dfa216`),t1(`#bf3214`)],black:[t1(`#0d121c`),t1(`#0d121c`)],silver:[t1(`#80858b`),t1(`#80858b`)],white:[t1(`#c9cbcc`),t1(`#c9cbcc`)],navy:[t1(`#16233f`),t1(`#16233f`)],wine:[t1(`#3f0d15`),t1(`#3f0d15`)],bus_a:[t1(`#d4d5d1`),t1(`#17614f`)],bus_b:[t1(`#d9d3c1`),t1(`#a32018`)],cab_blue:[t1(`#1d4f86`),t1(`#1d4f86`)]},r1={van_white:`van`,van_silver:`van`,truck:`truck`,bus_a:`bus`,bus_b:`bus`},i1=class{constructor(){this.plan=[11,3,2,11,3,2,30,8,3],this.k=6,this.t=0,this.changed=!0}update(e){this.t+=e,this.changed=!1,this.t>this.plan[this.k]&&(this.t=0,this.k=(this.k+1)%9,this.changed=!0)}get walk(){return this.k===6}get flashing(){return this.k===7}get left(){return this.plan[this.k]-this.t}car(e){let t=e===`z`?0:3;return this.k===t?2:+(this.k===t+1)}get untilWalk(){if(this.k===6)return 0;let e=this.left;for(let t=(this.k+1)%9;t!==6;t=(t+1)%9)e+=this.plan[t];return e}},a1=class{async load(e,t,{density:n=1,chars:r=[]}={}){let i=await or();this.err=i.err,this.world=e,this.chars=r,this.aboard=[];let a=this.J=await(await ri(`./cars/cars.json`)).json(),[o,s]=await Promise.all([mr(`./cars/cars_c.webp`),mr(`./cars/cars_p.webp`)]),c={carC:{value:hr(o,512,{aniso:4})},carP:{value:hr(s,512,{srgb:!1,aniso:2})}};this.group=new lt,this.sets={},await Promise.all(Object.entries(a.models).map(async([e,n])=>{let r=e=>new C(new Float32Array(90*e),e).setUsage(A),a=Object.fromEntries(await Promise.all([`near`,`mid`,`far`].map(async e=>[e,await Promise.all(n.files.filter(t=>t.lod===e).map(async e=>{let t=await _r(`./cars/${e.file}`),r=new en;for(let[n,[i,a,o,s]]of Object.entries(e.attrs)){let e=new l_[o](t,i,a);n===`index`?r.setIndex(new P(e,1)):r.setAttribute(n,new P(e,s,!0))}let i={boxMin:{value:new F(...e.min)},boxSize:{value:new F(...e.size)},uvMin:{value:new er(...e.uvMin)},uvSize:{value:new er(...e.uvSize)},...c};return{g:r,file:e.file,glass:e.glass,mat:B(u_(n),d_(e.glass),i,e.glass?{transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205}:{side:2})}}))])));a.tiny=a.far.map(e=>{let t=i[e.file];if(!t)return e;let n=new en;return n.attributes=e.g.attributes,n.setIndex(t),{...e,g:n}}),this.sets[e]=[[`near`,`near`],[`near`,`mid`],[`mid`,`mid`],[`mid`,`far`],[`far`,`far`],[`far`,`tiny`],[`tiny`,`tiny`]].map(([e,t])=>{let n={iPos:r(4),iCar:r(4),iPaint:r(3),iPaint2:r(3)},i=e=>a[e].map(e=>{let t=new D;t.index=e.g.index,t.attributes={...e.g.attributes,...n};let r=new N(t,e.mat);return r.frustumCulled=!1,r.matrixAutoUpdate=!1,r.renderOrder=e.glass?4:-2,r.visible=!1,this.group.add(r),r}),o=i(e);return{a:n,meshes:o,wet:t===e?o:i(t),n:0}}),t()})),this.kit={};for(let t of[`bus_a`,`bus_b`,`taxi_top`])this.kit[t]=e.place(t,Array.from({length:t===`taxi_top`?60:16},()=>[0,-50,0,0,1]),!0);this.train=[`train_cab`,`train_mid`].map(t=>e.place(t,Array.from({length:6},()=>[0,-50,0,0,1]),!0));{let t=(e,t,n,r,i,a)=>{let o=new D,s={};o.setAttribute(`position`,new P(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),o.setIndex([0,1,2,0,2,3]);for(let n of t)o.setAttribute(n,s[n]=new C(new Float32Array(e*4),4).setUsage(A));let c=new N(o,B(n,r,{},{transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:i,blendDst:201}));return c.frustumCulled=!1,c.matrixAutoUpdate=!1,c.renderOrder=a,this.group.add(c),[c,s]};[this.pool,this.pa]=t(300,[`iPos`,`iCar`],f_,p_,208,3),[this.flare,this.fa]=t(600,[`iL`,`iD`],m_,h_,201,6.5),e.mirrorHide.push(this.pool)}this.extra=[...Object.values(this.kit),...this.train].flatMap(e=>e.meshes),this.lanes=[];let l=[`taxi`,`taxi`,`car`,`taxi`,`van_white`,`car`,`suv`,`taxi`,`van_silver`,`truck`,`car`,`taxi`],u=0,d=this.R=()=>Math.random();for(let e=0;e<3;e++)for(let[t,r]of[[`z`,1],[`z`,-1],[`x`,1],[`x`,-1]]){let i=t===`z`?__:e1,a=(e+.5)*i+.15,o={axis:t,sign:r,at:t===`z`?a*r:-a*r,stop:t===`z`?-30.7:-31.7,cars:[],i:e},s=-178;for(;s<172;){let t=l[u++%l.length];e===2&&d()<.22&&(t=d()<.5?`bus_a`:`bus_b`);let r={bus_a:10.6,bus_b:10.6,truck:5.9,van_white:4.6,van_silver:4.6}[t]??4.8;(s+=r/2)>-29&&s<34||o.cars.push(this.make(t,s,r)),s+=r/2+(6+d()*26)/n}this.lanes.push(o)}return this.trainT=14,this.trainX=999,this}riders(e,t){let n=this.aboard;if(n.length=0,!this.chars.length)return n;for(let r of this.lanes)for(let i of r.cars){if(Math.hypot(i.x-e.x,i.z-e.z,e.y)>(i.model===`bus`?100:60))continue;i.crew??=gh(i.kind,i.model,this.chars);let r=Math.sin(i.yaw),a=Math.cos(i.yaw);for(let e of i.crew)e.x=i.x+a*e.lx+r*e.lz,e.y=e.ly,e.z=i.z-r*e.lx+a*e.lz,e.yaw=i.yaw+e.turn,e.t=e.t0+t/(this.chars[e.c].clips[e.clip].seconds??4.9),n.push(e)}return n}make(e,t,n){let r=Math.random,i=e===`taxi`,a=e.startsWith(`bus`)?e:e===`truck`?r()<.6?`white`:`cab_blue`:e===`van_white`?r()<.75?`white`:`black`:e===`van_silver`?r()<.7?`silver`:`navy`:i?[`green`,`yellow`,`black`,`green`][Math.floor(r()*4)]:[`black`,`silver`,`white`,`navy`,`black`,`wine`][Math.floor(r()*6)];return{kind:e,model:i?`sedan`:e===`car`?r()<.75?`mercedes`:`sedan`:e===`suv`?`evoque`:r1[e],taxi:i,lv:a,s:t,L:n,v:0,spin:0,brake:0,v0:9+r()*3,x:0,z:0,yaw:0,ride:!1}}update(e,t,n,r=[]){let i=r.filter(e=>e.y<.06&&!e.deck);for(let r of this.lanes){let a=t.car(r.axis),o=r.cars.length,s=[];for(let e of i)Math.abs((r.axis===`z`?e.x:e.z)-r.at)<1.55&&s.push((r.axis===`z`?e.z:e.x)*r.sign);r.cars.sort((e,t)=>t.s-e.s);for(let t=0;t<o;t++){let i=r.cars[t],c=r.cars[(t+o-1)%o],l=c.s-i.s-(c.L+i.L)/2;t===0&&(l+=356),i.gap=l,c.behind=l;let u=i.v-c.v,d=Math.max(.1,l),f=i.s+i.L/2,p=r.stop-f;if(p>-1.2&&p<60&&(a===0||a===1&&p>i.v*i.v/5)&&p<d&&(d=Math.max(.1,p+1.6),u=i.v),n){let e=Math.abs((r.axis===`z`?n.x:n.z)-r.at),t=(r.axis===`z`?n.z:n.x)*r.sign-f;e<1.5&&t>-.6&&t<34&&t<d&&(d=Math.max(.1,t-1.2),u=i.v)}for(let e of s){let t=e-f;t>-.4&&t<26&&t<d&&(d=Math.max(.1,t-.9),u=i.v)}i.hold>0&&(i.hold-=e,d=.3,u=i.v);let m=2+Math.max(0,i.v*1.15+i.v*u/3.9),h=1.7*(1-(i.v/i.v0)**4-(m/d)**2);h=Math.max(-6,h),i.v=Math.max(0,i.v+h*e),i.brake+=(+(h<-.5||i.v<.3)-i.brake)*Math.min(1,e*9),i.s+=i.v*e,i.spin=(i.spin+i.v*e/this.J.models[i.model].radius)%6.2832,i.s>178&&(i.s-=356);let g=i.s*r.sign;r.axis===`z`?(i.x=r.at,i.z=g,i.yaw=r.sign>0?0:Math.PI):(i.x=g,i.z=r.at,i.yaw=r.sign*Math.PI/2)}}this.trainT-=e,this.trainT<0&&this.trainX>260&&(this.trainX=-260,this.trainDir=-(this.trainDir??1),this.trainT=38+Math.random()*25,this.onTrain?.()),this.trainX<270&&(this.trainX+=15.5*e)}draw(e,t,n=640){let r=Math.max(50,this.err*n*2),i=Math.max(50,r/2);for(let e in this.sets)for(let t of this.sets[e])t.n=0;let a={};for(let e in this.kit)a[e]=0;let o=0,s=0,c=(e,t,n,r,i,a)=>{t<e.n&&e.a.setXYZW(t,n,r,i,a)};for(let n of this.lanes)for(let l of n.cars){let n=Math.hypot(l.x-e.x,l.z-e.z,e.y),u=l.L*.6;if(n>185)continue;let d=!1;for(let e of t)if(e.normal.x*l.x+e.normal.y+e.normal.z*l.z+e.constant<-u-1.5){d=!0;break}if(d)continue;let f=g_[l.model],p=Math.sin(l.yaw),m=Math.cos(l.yaw);n<90&&o<298&&(this.pa.iPos.setXYZW(o,l.x,0,l.z,l.yaw),this.pa.iCar.setXYZW(o++,0,1-Math.max(0,n-70)/20,f[2],l.gap??20),this.pa.iPos.setXYZW(o,l.x,0,l.z,l.yaw),this.pa.iCar.setXYZW(o++,1,(.25+.75*l.brake)*(1-Math.max(0,n-70)/20),f[5],0));let h=(e.x-l.x)*p+(e.z-l.z)*m;if(s<598)for(let e of[-1,1]){let t=h>0?0:3,n=e*f[t],r=t?-f[5]:f[2];this.fa.iL.setXYZW(s,l.x+m*n+p*r,f[t+1],l.z-p*n+m*r,+!!t),this.fa.iD.setXYZW(s++,t?-p:p,t?-m:m,t?.22+.78*l.brake:1,0)}this.kit[l.kind]&&c(this.kit[l.kind],a[l.kind]++,l.x,0,l.z,l.yaw+Math.PI);let g=r1[l.kind]?17:13,_=this.sets[l.model][n<g/2?0:n<g?1:n<25?2:n<50?3:n<i?4:n<r?5:6],v=_.n++;if(v>=90)continue;let[y,b]=n1[l.lv];_.a.iPos.setXYZW(v,l.x,0,l.z,l.yaw),_.a.iCar.setXYZW(v,l.spin,l.brake,1.5/(1+((l.behind??99)/2.4)**2),0),_.a.iPaint.setXYZ(v,y.r,y.g,y.b);let x=b;_.a.iPaint2.setXYZ(v,x.r,x.g,x.b),l.taxi&&c(this.kit.taxi_top,a.taxi_top++,l.x,0,l.z,l.yaw+Math.PI)}for(let e in this.sets)for(let t of this.sets[e]){for(let e of t.wet)e.geometry.instanceCount=t.n,e.visible=!1;for(let e of t.meshes)e.geometry.instanceCount=t.n,e.visible=t.n>0;if(t.n)for(let e in t.a)t.a[e].needsUpdate=!0}for(let e in this.kit)this.kit[e].count=Math.min(a[e],this.kit[e].n),this.kit[e].a.needsUpdate=!0;this.pool.geometry.instanceCount=o,this.flare.geometry.instanceCount=s;for(let e in this.fa)this.fa[e].needsUpdate=!0;for(let e in this.pa)this.pa[e].needsUpdate=!0;let l=this.trainDir??1,u=this.trainX<265,d=0,f=0;if(u)for(let e=0;e<6;e++){let t=l*(this.trainX-e*20),n=l>0?-53.5:-47.5,r=e===0;c(this.train[+!r],r?d++:f++,t,7.6,n,l>0?0:Math.PI)}this.train[0].count=d,this.train[1].count=f,this.train.forEach(e=>{e.a.needsUpdate=!0})}side(e){for(let t in this.sets)for(let n of this.sets[t])if(n.wet!==n.meshes){for(let t of n.wet)t.visible=e&&n.n>0;for(let t of n.meshes)t.visible=!e&&n.n>0}}nearestTaxi(e,t){let n=null,r=1e9;for(let i of this.lanes)for(let a of i.cars)if(a.taxi){let o=Math.hypot(a.x-e,a.z-t);o<r&&(r=o,n={c:a,l:i,d:o})}return n}},o1=24,s1=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),c1=(e,t,n)=>(n=s1((n-e)/(t-e)))*n*(3-2*n),l1=class e{constructor(e){this.sound=e,this.songs=[],this.song=null,this.src=null,this.on=0,this.time=0,this.beat=0,this.per=4,this.energy=0,this.big=!1,this.spec=new Float32Array(o1),this.kept=new Map,this.token=0,this.rest=1/0,this.at=-1}async load(){return this.songs=(await(await ri(`./music/songs.json`)).json()).map(e=>e.show?{...e,show:{...e,show:null,...e.show}}:e),this}wire(){if(this.in)return;let e=this.c=this.sound.c,t=(t,n)=>Object.assign(e.createBiquadFilter(),{type:t}),n=t=>{let n=e.createGain();return n.gain.value=t,n};this.in=n(1),this.hp=t(`highpass`),this.hp.frequency.value=20,this.lp=t(`lowpass`),this.lp.frequency.value=18e3,this.level=n(.8),this.wet=n(.08),this.in.connect(this.hp).connect(this.lp).connect(this.level).connect(this.sound.music);let r=Math.round(e.sampleRate*1.3),i=e.createBuffer(2,r,e.sampleRate);for(let t=0;t<2;t++){let n=i.getChannelData(t),a=0;for(let t=0;t<r;t++){let r=t/e.sampleRate;a+=(Math.random()*2-1-a)*(.55-.35*r),n[t]=a*Math.exp(-r*4.6)*(r>.045?.5:0)}for(let[r,i]of[[.071,.5],[.118,.42],[.164,.33],[.231,.24],[.317,.15]])n[Math.round((r+t*.009)*e.sampleRate)]+=i*(t?-1:1)}let a=e.createConvolver();a.buffer=i,this.lp.connect(a),a.connect(this.wet).connect(this.sound.music),this.tap=e.createDelay(1),this.an=e.createAnalyser(),this.an.fftSize=2048,this.an.smoothingTimeConstant=.55,this.in.connect(this.tap).connect(this.an),this.bins=new Uint8Array(this.an.frequencyBinCount),this.edges=Array.from({length:25},(t,n)=>Math.round(45*(11e3/45)**(n/o1)/(e.sampleRate/2)*this.bins.length));for(let e=1;e<=o1;e++)this.edges[e]=Math.max(this.edges[e],this.edges[e-1]+1)}static lag(e,t){if(t===void 0)return 0;let n=e.getChannelData(0),r=Math.min(n.length,Math.round(e.sampleRate*3)),i=0;for(let e=0;e<r;e++)i=Math.max(i,Math.abs(n[e]));for(let a=0;a<r;a++)if(Math.abs(n[a])>i*.15){let n=a/e.sampleRate-t;return Math.abs(n)<.2?n:0}return 0}async underscore(e){return this.wire(),this.beds=[{jp:`すずめ ピアノ`,name:`Suzume, piano`,...await(await ri(`./music/bed.json`)).json()},...await ri(`./music/beds.json`).then(e=>e.ok?e.json():[]).catch(()=>[])],this.bedOn??=!0,this.lay(this.beds.find(t=>t.file===e)??this.beds[0])}async lay(e){this.under=e;let t=this.c,n=e.buf??=await t.decodeAudioData(await(await ri(`./music/${e.file}`)).arrayBuffer());if(this.under!==e)return;let r=t.createBufferSource(),i=t.createGain();i.gain.value=0,r.buffer=n,r.loop=!0,r.loopStart=e.start,r.loopEnd=e.start+e.len,r.connect(i).connect(this.sound.music),r.start(0,e.from??.95),this.bed&&(this.bed.gain.setTargetAtTime(0,t.currentTime,.5),this.bedSrc.stop(t.currentTime+4)),this.bed=i,this.bedSrc=r}async play(e){this.wire();let t=++this.token;this.stop(.5,!0),this.rest=1/0;let n=await this.fetch(e);return t===this.token&&(this.begin(e,n),this.at=this.songs.findIndex(t=>t===e||t.show===e),!0)}fetch(e){this.wire();for(let t of this.kept.keys())t!==e&&t.dur>90&&this.kept.delete(t);if(!this.kept.has(e)){let t=ri(`./music/${e.file}`).then(e=>{if(!e.ok)throw Error(e.status);return e.arrayBuffer()}).then(e=>this.c.decodeAudioData(e));t.catch(()=>this.kept.delete(e)),this.kept.set(e,t)}return this.kept.get(e)}begin(t,n){let r=this.c,i=r.createBufferSource(),a=r.createGain();i.buffer=n,i.connect(a).connect(this.in),t.lag??=e.lag(n,t.first);let o=r.currentTime+.18,s=t.gain??1;i.start(o),a.gain.setValueAtTime(s,o),t.fade&&(a.gain.setValueAtTime(s,o+n.duration-t.fade),a.gain.linearRampToValueAtTime(0,o+n.duration-.02)),this.src={s:i,g:a,at:o,end:n.duration},this.song=t,this.time=-.18,this.clock=null,this.k=0,this.next=0,this.sec=0,this.per=t.per??4,this.beat=0,this.onstart?.(t)}stop(e=1.2,t=!1){let n=this.src;if(n){let r=this.c.currentTime,i=n.g.gain.value;n.g.gain.cancelScheduledValues(r),n.g.gain.setValueAtTime(i,r),n.g.gain.linearRampToValueAtTime(0,r+e),n.s.stop(r+e+.05),this.src=null;let a=this.song;this.song=null,this.onstop?.(a,t)}t||(this.token++,this.rest=1/0)}heard(){let e=this.c,t=e.getOutputTimestamp?.();if(t&&t.contextTime>0&&t.performanceTime>0){let n=t.contextTime+(performance.now()-t.performanceTime)/1e3;if(n<=e.currentTime+.06&&n>e.currentTime-1.2)return n}return e.currentTime-(e.outputLatency||e.baseLatency||.012)}update(e,t){if(this.on+=(+!!this.src-this.on)*Math.min(1,e*(this.src?1.6:1.1)),this.on<.002&&(this.on=0),this.bed&&this.bed.gain.setTargetAtTime(this.bedOn&&!this.src?.26:0,this.c.currentTime,this.src?.5:1.6),this.in){let e=this.c.currentTime,n=(t,n,r=.35)=>t.setTargetAtTime(n,e,r),r=c1(34,118,t.d),i=t.ride;n(this.level.gain,.86*(1-.6*r)*(t.alley?.55:1)*(t.under?.82:1)*(i?.72:1)*(1-.3*t.high)),n(this.lp.frequency,i?5600:18e3*(1-.72*r)*(t.alley?.3:1)*(t.under?.42:1)),n(this.hp.frequency,i?150:20),n(this.wet.gain,i?0:.07+.26*r+(t.alley?.16:0)+(t.under?.22:0)),n(this.tap.delayTime,Math.min(.9,this.c.outputLatency||.012),.5)}if(!this.src){this.rest<1/0&&(this.rest-=e)<=0&&(this.rest=1/0,this.songs.length&&this.play(this.songs[(this.at+1)%this.songs.length]).catch(()=>{})),this.energy+=(0-this.energy)*Math.min(1,e);for(let t=0;t<o1;t++)this.spec[t]*=Math.max(0,1-e*3);return}let n=this.song,r=n.beats,i=this.heard()-this.src.at-n.lag;for(this.frame=(this.frame??.017)*.95+e*.05,this.clock===null||Math.abs(i-this.clock-e)>.06?this.clock=i:this.clock+=e+(i-this.clock-e)*.12,this.time=this.clock+this.frame*1.5;this.k<r.length-2&&r[this.k+1]<=this.time;)this.k++;for(;this.k>0&&r[this.k]>this.time;)this.k--;let a=r[this.k],o=r[this.k+1]??a+.5;for(this.beat=this.time<r[0]?(this.time-r[0])/(r[1]-r[0]):this.k+Math.min(1,(this.time-a)/(o-a)),this.time>r[r.length-1]+.1&&(this.beat=r.length-1);this.sec<n.sections.length-1&&n.sections[this.sec+1].t<=this.time;)this.sec++;let s=n.sections[this.sec];this.energy+=(s.e*c1(0,Math.min(2.5,n.dur*.04),n.dur-Math.min(1,n.dur*.01)-this.time)-this.energy)*Math.min(1,e*(s.e>this.energy?14:2.2)),this.big=s.name===`chorus`||s.e>=.94,this.tonic=s.tonic??n.tonic,this.an.getByteFrequencyData(this.bins);for(let t=0;t<o1;t++){let n=0;for(let e=this.edges[t];e<this.edges[t+1];e++)n=Math.max(n,this.bins[e]);let r=s1((n/255-.22-.006*(o1-t))*1.55)**1.5;this.spec[t]=r>this.spec[t]?r:Math.max(r,this.spec[t]-e*2.6)}this.time>Math.min(n.dur,this.src.end)-.05&&(this.src=null,this.song=null,this.onstop?.(n,!0))}*due(e){let t=this.song?.cues;if(t)for(;this.next<t.length&&t[this.next].t-this.time<=(t[this.next].k===`fire`?e:0);){let e=t[this.next++];e.t-this.time>-.15&&(yield e)}}async own(e,t){this.wire();let n=++this.token;this.rest=1/0;let r;try{r=await this.c.decodeAudioData(await e.arrayBuffer())}catch{throw Error(`That file didn’t open as music. Try an MP3, M4A, WAV or FLAC.`)}if(r.duration<12)throw Error(`That one is very short. Try a full song.`);t?.(`Listening for the beat…`);let i=r.sampleRate>3e4?2:1,a=Math.floor(Math.min(r.length,r.sampleRate*720)/i),o=new Float32Array(a),s=r.getChannelData(0),c=r.numberOfChannels>1?r.getChannelData(1):s;if(i===2)for(let e=0;e<a;e++)o[e]=(s[e*2]+s[e*2+1]+c[e*2]+c[e*2+1])*.25;else for(let e=0;e<a;e++)o[e]=(s[e]+c[e])*.5;let l=new Worker(new URL(new URL(`beat-of1m9u0v.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),u=await new Promise((e,t)=>{l.onmessage=n=>n.data.ok?e(n.data.ok):t(Error(`I couldn’t find a beat in that one.`)),l.onerror=()=>t(Error(`I couldn’t find a beat in that one.`)),l.postMessage({x:o,rate:r.sampleRate/i},[o.buffer])}).finally(()=>l.terminate());if(n!==this.token)return null;let d={key:`own`,own:!0,jp:``,title:e.name.replace(/\.[^.]+$/,``).slice(0,60),mood:`Your song`,lag:0,...u,dur:r.duration};return this.stop(.5,!0),this.begin(d,r),d}},u1=240,d1=u1/2,f1=(e,t)=>ir(e,t)<.06,p1=class{constructor(e){this.grid=e,this.open=new Uint8Array(57600);for(let t=0;t<u1;t++)for(let n=0;n<u1;n++){let r=n-d1+.5,i=t-d1+.5;e.free(r,i,.3)&&(this.open[t*u1+n]=f1(r,i)?2:1)}this.g=new Float32Array(57600),this.from=new Int32Array(57600),this.seen=new Uint32Array(57600),this.done=new Uint32Array(57600),this.run=0}clear(e,t,n,r,i){let a=Math.hypot(n-e,r-t),o=Math.ceil(a/.3),s=f1(e,t);for(let a=1;a<=o;a++){let c=e+(n-e)*a/o,l=t+(r-t)*a/o;if(!this.grid.free(c,l,.2))return!1;if(!i){let e=f1(c,l);if(e&&!s)return!1;s=e}}return!0}cell(e,t){let n=Math.floor(e+d1),r=Math.floor(t+d1);for(let e=0;e<6;e++)for(let t=-e;t<=e;t++)for(let i=-e;i<=e;i++){if(Math.max(Math.abs(t),Math.abs(i))!==e)continue;let a=n+i,o=r+t;if(a>=0&&o>=0&&a<u1&&o<u1&&this.open[o*u1+a])return o*u1+a}return-1}reach(e,t){let n=Math.floor(e+d1),r=Math.floor(t+d1),i=-1,a=1e9;for(let o=-5;o<=5;o++)for(let s=-5;s<=5;s++){let c=n+s,l=r+o;if(c<0||l<0||c>=u1||l>=u1||!this.open[l*u1+c])continue;let u=c-d1+.5,d=l-d1+.5,f=Math.hypot(u-e,d-t);if(f>=a)continue;let p=!0;for(let n=.3;n<f;n+=.12)if(this.grid.blocked(e+(u-e)*n/f,t+(d-t)*n/f)){p=!1;break}p&&(a=f,i=l*u1+c)}return i>=0?i:this.cell(e,t)}path(e,t,n,r,i=!1){let a=this.reach(e,t),o=this.cell(n,r);if(a<0||o<0)return null;let s=++this.run,{g:c,from:l,seen:u,done:d,open:f}=this,p=o%u1,m=o/u1|0,h=[[0,a]],g=(e,t)=>{h.push([e,t]);let n=h.length-1;for(;n;){let e=n-1>>1;if(h[e][0]<=h[n][0])break;[h[e],h[n]]=[h[n],h[e]],n=e}},_=()=>{let e=h[0],t=h.pop();if(h.length){h[0]=t;let e=0;for(;;){let t=e*2+1;if(t>=h.length||(t+1<h.length&&h[t+1][0]<h[t][0]&&t++,h[e][0]<=h[t][0]))break;[h[e],h[t]]=[h[t],h[e]],e=t}}return e};c[a]=0,u[a]=s,l[a]=-1;let v=0;for(;h.length&&v++<14e3;){let[,e]=_();if(d[e]===s)continue;if(d[e]=s,e===o)break;let t=e%u1,n=e/u1|0;for(let r=0;r<8;r++){let a=[1,-1,0,0,1,1,-1,-1][r],o=[0,0,1,-1,1,-1,1,-1][r],h=t+a,_=n+o;if(h<0||_<0||h>=u1||_>=u1)continue;let v=_*u1+h,y=f[v];if(!y||d[v]===s||r>3&&(!f[n*u1+h]||!f[_*u1+t]))continue;let b=c[e]+(r>3?1.414:1)*(y===2&&!i?26:1);(u[v]!==s||b<c[v])&&(c[v]=b,u[v]=s,l[v]=e,g(b+Math.hypot(h-p,_-m),v))}}if(d[o]!==s)return null;let y=[[n,r]];for(let e=l[o];e>=0&&e!==a;e=l[e])y.push([e%u1-d1+.5,(e/u1|0)-d1+.5]);y.reverse();let b=[],x=e,S=t,C=0;for(;C<y.length;){let e=Math.min(y.length-1,C+28);for(;e>C&&!this.clear(x,S,y[e][0],y[e][1],i);)e--;b.push([y[e][0]+(Math.random()-.5)*.5*(e<y.length-1),y[e][1]+(Math.random()-.5)*.5*(e<y.length-1)]),[x,S]=y[e],C=e+1}return b}},G=Math.random,m1=e=>e[Math.floor(G()*e.length)],h1=Math.PI*2,g1=[[1,-1],[-1,-1],[-1,1],[1,1]],_1={"0-1":`N`,"1-0":`N`,"1-2":`W`,"2-1":`W`,"2-3":`S`,"3-2":`S`,"3-0":`E`,"0-3":`E`,"0-2":`D`,"2-0":`D`,"1-3":`X`,"3-1":`X`};function e0(e,t,n,r){let[i,a]=g1[e];if(t===`N`||t===`S`)return[i*(11.35+r),a*(21.9+n*5.2)];if(t===`E`||t===`W`)return[i*(22.9+n*5.2),a*(10.35+r)];let o=19.5+r,s=(n-.5)*7.6,c=i*.724,l=a*.69;return[c*o-l*s*i*a,l*o+c*s*i*a]}var t0=[0,0,2,3,3,4,6,7,8,9,11,13,13,14,14,2,6,17,5,1,10,15,16,12,3,13],n0=new Set([`stroll`,`walk`,`brisk`,`hurry`]),r0=class{constructor(e,t,n){this.grid=t,this.nav=new p1(t),this.jobs=[],this.rain=0,this.rescued=0,this.a=[],this.hash=new Map,this.sz=1.1;for(let t=0;t<e;t++){let n=this.make(t/e);n.id=t,this.a.push(n)}}make(e){let t={c:m1(t0),size:.93+G()*.1,coat:G()<.86?Math.floor(G()*10):-1,hat:G()<.2?Math.floor(G()*8):-1,scarf:G()<.45?Math.floor(G()*8):-1,v:0,want:1.05+G()*.5,clip:`walk`,t:G(),from:`idle`,ft:0,mix:0,x:0,y:0,z:0,yaw:G()*h1,wait:0,slow:0,umb:G()<.84,hold:!1,open:0,route:null,mark:[0,0,G()*2],level:0,squeeze:0,rest:0,tall:G()};return e<.56?(t.role=`cross`,t.at=Math.floor(G()*4),G()<.5?(this.toKerb(t),t.x=t.gx,t.z=t.gz):this.leave(t,!0)):e<.72?(t.role=`pave`,t.at=Math.floor(G()*4),this.leave(t,!0)):e<.82?(t.role=`plaza`,[t.x,t.z]=this.spot(),this.wander(t)):e<.92?(t.role=`stand`,[t.x,t.z]=this.spot(),t.clip=m1([`idle`,`phone`,`talk`,`look`,`phone`,`idle`]),t.rest=G()*22):(t.role=`alley`,t.x=-20-G()*86,t.z=43.6+G()*3.4,t.want*=.8,t.dir=G()<.5?1:-1,t.gx=t.dir>0?-19:-107,t.gz=43.8+G()*3),t.y=ir(t.x,t.z),t}spot(e=G()<.55){for(let t=0;t<40;t++){let t=e?[-58+G()*44,-(18+G()*23)]:[14+G()*26,13+G()*31];if(this.grid.free(...t,.5))return t}return e?[-30,-30]:[34,34]}wander(e){[e.gx,e.gz]=this.spot(e.x<0),e.state=`go`}toKerb(e){let t;do t=Math.floor(G()*4);while(t===e.at||_1[`${e.at}-${t}`]===`X`&&G()<.7);e.to=t,e.leg=_1[`${e.at}-${t}`],e.u=G(),e.back=.15+Math.abs(G()+G()+G()-1.5)*3.4,[e.gx,e.gz]=e0(e.at,e.leg,e.u,e.back),e.state=`approach`}leave(e,t,n){let[r,i]=g1[e.at],a=G()<.5,o=n??34+G()*76,s=2.6+G()*3.4;if(a?(e.gx=r*(11+(i<0?4.4+G()*2.1:s)),e.gz=i*o):(e.gx=r*o,e.gz=i*(10+s+.8)),e.state=`away`,t){let t=G();a?(e.x=e.gx,e.z=i*(26+(o-26)*t)):(e.x=r*(26+(o-26)*t),e.z=e.gz)}}stride(e,t,n){let r=n.clips,i=n.k*e.size,a=e.clip===`stroll`?1.04:.94,o=t<r.stroll.speed*i*1.18*a?`stroll`:t<r.walk.speed*i*1.14*(e.clip===`walk`?1.05:1)?`walk`:t<r.brisk.speed*i*1.16*(e.clip===`brisk`?1.05:1)?`brisk`:`hurry`;if(e.clip===o)return;let s=e.t,c=n0.has(e.clip);this.play(e,o),c&&(e.t=e.ft=s)}steps(e,t){for(let n of this.a){let r=t[n.c],i=r.clips[n.clip]??r.clips.idle,a=n.x-(n.px??n.x),o=n.z-(n.pz??n.z);n.px=n.x,n.pz=n.z;let s=a*Math.sin(n.yaw)+o*Math.cos(n.yaw);Math.hypot(a,o)>.5&&(s=0);let c=s/Math.max(e,.001);n.real=(n.real??0)+(c-(n.real??0))*Math.min(1,e*8);let l=t=>t.speed>0?s/(t.speed*r.k*n.size)/t.seconds:e/t.seconds;if(n.t+=l(i),n.mix>0){let e=r.clips[n.from];n0.has(n.from)&&n0.has(n.clip)?n.ft=n.t:e&&(n.ft+=l(e))}n.y=n.deck?24.6:ir(n.x,n.z)}}play(e,t){e.clip!==t&&(e.from=e.clip,e.fromHold=e.hold,e.ft=e.t,e.clip=t,e.t=G(),e.mix=1)}head(e){e.route=null,e.level=0,e.mark=[e.x,e.z,0],e.state!==`cross`&&!this.nav.clear(e.x,e.z,e.gx,e.gz,!1)&&this.ask(e)}ask(e){e.asked||(e.asked=!0,this.jobs.push(e))}think(){for(let e=0;e<4&&this.jobs.length;e++){let e=this.jobs.shift();e.asked=!1,e.route=this.nav.path(e.x,e.z,e.gx,e.gz,e.state===`cross`),e.route||this.elsewhere(e)}}elsewhere(e){e.role===`cross`?(e.at=[[1,-1],[-1,-1],[-1,1],[1,1]].findIndex(([t,n])=>t===(Math.sign(e.x)||1)&&n===(Math.sign(e.z)||1)),this.leave(e)):e.role===`pave`?this.leave(e):e.role===`alley`?(e.dir*=-1,e.gx=e.dir>0?-19.4:-107,e.gz=43.8+G()*3):this.wander(e),e.route=null,e.mark=[e.x,e.z,0],this.nav.clear(e.x,e.z,e.gx,e.gz,!1)||this.ask(e)}unstick(e,t,n){let r=e.mark;if(r[2]+=t,r[2]<1.6)return;let i=Math.hypot(e.x-r[0],e.z-r[1]);if(e.mark=[e.x,e.z,0],i>.55)e.level=0;else if(e.level++,this.rescued++,e.level===1)e.side=G()<.5?1:-1,e.dodge=.7,this.ask(e);else if(e.level===2)e.squeeze=2.4,this.stepOut(e),this.ask(e);else if(e.level===3){e.squeeze=3;let t=e.level;this.elsewhere(e),e.level=t}else{let t=e.x-n.x,r=e.z-n.z,i=Math.hypot(t,r);if(!(i<60&&(-Math.sin(n.yaw)*t-Math.cos(n.yaw)*r)/(i||1)>.3)&&i>6){let t=this.nav.cell(e.x+(G()-.5)*8,e.z+(G()-.5)*8);t>=0&&(e.x=t%240-119.5,e.z=Math.floor(t/240)-119.5),e.level=0}else e.level=1,this.stepOut(e);e.squeeze=3,this.elsewhere(e)}}stepOut(e){let t=this.nav.reach(e.x,e.z);t>=0&&(e.out=[t%240-119.5,Math.floor(t/240)-119.5,3])}update(e,t,n,r){this.think();let i=this.hash,a=this.sz;i.clear();for(let e of this.a){let t=Math.floor(e.x/a)*4096+Math.floor(e.z/a),n=i.get(t);n?n.push(e):i.set(t,[e])}for(let o of this.a){o.mix>0&&(o.mix=Math.max(0,o.mix-e*3.6));let s=!0,c=1;o.squeeze>0&&(o.squeeze-=e);let l=(this.rain>1||this.rain===1&&o.id%3==0)&&o.umb&&!(o.z<-44.2&&o.z>-56.8&&!o.deck);l!==o.hold&&(o.from=o.clip,o.fromHold=o.hold,o.ft=o.t,o.mix=1,o.hold=l),o.open+=(+!!l-o.open)*Math.min(1,e*5);let u=Math.hypot(o.gx-o.x,o.gz-o.z);if(o.deck)s=!1;else if(o.role===`stand`)o.rest>0?(o.rest-=e,s=!1):o.state===`go`?u<1&&(o.state=`rest`,o.rest=7+G()*20,o.idle=m1([`idle`,`phone`,`talk`,`look`,`phone`]),s=!1):(this.wander(o),this.head(o));else if(o.role===`cross`){if(o.state===`approach`&&(u<.5||u<2.6&&o.slow>.8)&&(o.state=`wait`,o.wait=G()*2.6+o.back*.55,o.idle=m1([`idle`,`idle`,`phone`,`look`,`phone`,`talk`]),o.bored=9+G()*16),o.state===`wait`){s=!1;let n=o.leg===`D`||o.leg===`X`?31:18;t.walk?(o.wait-=e,o.wait<0&&t.left+7>n/o.want&&(o.state=`cross`,[o.gx,o.gz]=e0(o.to,o.leg,o.leg===`D`||o.leg===`X`?1-o.u:o.u,.8+G()*1.6),this.head(o))):(o.bored-=e)<0&&(o.bored=6+G()*8,t.untilWalk>12&&(this.leave(o,!1,26+G()*22),this.head(o)))}else if(o.state===`cross`)c=t.flashing||!t.walk?1.75:1.08,u<.9&&(o.at=o.to,G()<.16?this.toKerb(o):this.leave(o),this.head(o));else if(o.state===`away`&&u<1.2){this.toKerb(o);let e=Math.hypot(o.gx-o.x,o.gz-o.z)/o.want;t.untilWalk-e>11&&G()<.75&&this.leave(o,!1,30+G()*60),this.head(o)}}else o.role===`plaza`&&o.rest>0?(o.rest-=e,s=!1):u<1.2&&(o.role===`plaza`?(this.wander(o),o.rest=G()<.45?2+G()*9:0,s=!o.rest):o.role===`alley`?(o.dir*=-1,o.gx=o.dir>0?-19.4:-107,o.gz=43.8+G()*3):this.leave(o),this.head(o));let d=r[o.c],f=o.want*c,p=s?f:0;if(s){let t=o.gx,r=o.gz;if(o.route){for(;o.route.length>1&&Math.hypot(o.route[0][0]-o.x,o.route[0][1]-o.z)<.8;)o.route.shift();[t,r]=o.route[0],o.route.length===1&&Math.hypot(t-o.x,r-o.z)<.5&&(o.route=null)}o.out&&(o.out[2]-=e,o.out[2]<0||Math.hypot(o.out[0]-o.x,o.out[1]-o.z)<.25?o.out=null:([t,r]=o.out,o.dodge=0));let s=t-o.x,c=r-o.z,l=Math.hypot(s,c)||1;if(s/=l,c/=l,o.dodge>0){o.dodge-=e;let t=-c*o.side,n=s*o.side;s=s*.35+t,c=c*.35+n}let u=0,m=0;if(!(o.squeeze>0)){let e=Math.floor(o.x/a),t=Math.floor(o.z/a);for(let n=-1;n<2;n++)for(let r=-1;r<2;r++)for(let a of i.get((e+n)*4096+t+r)??[]){if(a===o)continue;let e=o.x-a.x,t=o.z-a.z,n=Math.hypot(e,t);if(n>.95||n<1e-4)continue;let r=(.95-n)/n,i=-(e*s+t*c);u+=e*r*1.1,m+=t*r*1.1,i>0&&(u+=-c*r*.6,m+=s*r*.6)}(l=Math.hypot(u,m))>.85&&(u*=.85/l,m*=.85/l)}{let e=o.x-n.x,t=o.z-n.z,r=Math.hypot(e,t);if(n.y<3&&!n.ghost&&r<1.5&&r>1e-4){let n=(1.5-r)/r;u+=e*n*1.8-c*n*.9,m+=t*n*1.8+s*n*.9}}if(s+=u,c+=m,l=Math.hypot(s,c)||1,s/=l,c/=l,!o.out&&this.grid.blocked(o.x+s*.45,o.z+c*.45))for(let e of[.6,-.6,1.1,-1.1,1.7,-1.7,2.4,-2.4,3.1]){let t=Math.cos(e),n=Math.sin(e)*(o.side??1),r=s*t-c*n,i=s*n+c*t;if(!this.grid.blocked(o.x+r*.5,o.z+i*.5)){s=r,c=i;break}}let h=Math.atan2(s,c)-o.yaw;h=Math.atan2(Math.sin(h),Math.cos(h)),o.yaw+=Math.max(-e*3.4,Math.min(e*3.4,h*Math.min(1,e*6))),p*=Math.max(.25,Math.cos(h)),o.v+=(p-o.v)*Math.min(1,e*4);let g=o.x+Math.sin(o.yaw)*o.v*e,_=o.z+Math.cos(o.yaw)*o.v*e;this.grid.blocked(o.x,o.z)||o.out||!this.grid.blocked(g,_)?(o.x=g,o.z=_):this.grid.blocked(g,o.z)?this.grid.blocked(o.x,_)||(o.z=_):o.x=g,o.sx??=o.x,o.sz??=o.z;let v=Math.hypot(o.x-o.sx,o.z-o.sz)/Math.max(e,.001);o.sx=o.x,o.sz=o.z,o.slow=v<o.want*.35?o.slow+e:Math.max(0,o.slow-e*2),this.unstick(o,e,n),o.stuck=(o.real??0)<.12?(o.stuck??0)+e:o.real>.22?0:o.stuck??0,o.stuck>.45?this.play(o,`idle`):this.stride(o,Math.min(f,Math.max(o.v,.3)*1.12),d)}else{o.slow=0,o.stuck=0,o.mark=[o.x,o.z,0];let t=()=>{let t=o.x+Math.sin(o.yaw)*o.v*e,n=o.z+Math.cos(o.yaw)*o.v*e;!o.deck&&!this.grid.blocked(t,n)?(o.x=t,o.z=n):o.v=0};if(o.v=Math.max(0,o.v-e*2.6),o.v>.25)t(),this.stride(o,o.v,d);else if(o.state===`wait`){let n=o.leg===`D`||o.leg===`X`||o.leg===`N`||o.leg===`S`?0:o.x,r=o.leg===`D`||o.leg===`X`||o.leg===`E`||o.leg===`W`?0:o.z,i=Math.atan2(n-o.x,r-o.z)-o.yaw;i=Math.atan2(Math.sin(i),Math.cos(i)),Math.abs(i)>(o.turning?.12:.5)?(o.turning=!0,o.v=.24,o.yaw+=Math.sign(i)*Math.min(Math.abs(i),e*1.9),t(),this.stride(o,.24,d)):(o.turning=!1,o.v=0,this.play(o,o.idle))}else o.role===`plaza`?this.play(o,`phone`):o.idle&&this.play(o,o.idle)}}this.solid(e,n),this.steps(e,r)}solid(e,t){let n=this.hash,r=this.sz,i=(e,t,n)=>e.deck||!this.grid.blocked(e.x+t,e.z+n)?(e.x+=t,e.z+=n,!0):!1;n.clear();for(let e of this.a){let t=Math.floor(e.x/r)*4096+Math.floor(e.z/r),i=n.get(t);i?i.push(e):n.set(t,[e])}for(let t of this.a){let a=Math.floor(t.x/r),o=Math.floor(t.z/r);for(let r=0;r<2;r++)for(let s=r?-1:0;s<2;s++)for(let c of n.get((a+r)*4096+o+s)??[]){if(c===t||r===0&&s===0&&c.id<=t.id||!!t.deck!=!!c.deck||t.squeeze>0||c.squeeze>0)continue;let n=c.x-t.x,a=c.z-t.z,o=Math.hypot(n,a);if(o>.52)continue;o<.001&&(n=.01,a=.01,o=.014);let l=(.52-o)/o*.5*Math.min(1,e*5*(1+(.52-o)*10)),u=t.v>.2,d=u===c.v>.2?1:u?2:0,f=2-d;i(t,-n*l*d,-a*l*d),i(c,n*l*f,a*l*f)}}if(t&&!t.ghost)for(let n of this.a){if(!!n.deck!=!!t.deck)continue;let r=n.x-t.x,a=n.z-t.z,o=Math.hypot(r,a),s=.62;if(o>s||o<1e-4)continue;let c=(s-o)/o,l=n.v>.2?1:Math.min(1,e*2.2);i(n,r*c*l,a*c*l)||i(n,-a*c*l,r*c*l)}}},i0=new Intl.DateTimeFormat(`en-US`,{timeZone:`Asia/Tokyo`,hourCycle:`h23`,year:`numeric`,month:`numeric`,day:`numeric`,hour:`numeric`,minute:`numeric`,second:`numeric`,weekday:`short`}),a0=0,o0=null,s0=e=>{if(!e){let e=Math.floor(Date.now()/1e3);return e!==a0&&(a0=e,o0=s0(new Date)),o0}let t=Object.fromEntries(i0.formatToParts(e).map(e=>[e.type,e.value]));return{y:+t.year,m:+t.month,d:+t.day,h:+t.hour,min:+t.minute,s:+t.second,w:t.weekday}},c0=()=>{let e=s0();return(Date.UTC(e.y+1,0,1)-Date.UTC(e.y,e.m-1,e.d,e.h,e.min,e.s))/1e3},l0=`${ci} uniform mat4 projectionMatrix, viewMatrix; in vec3 position; in vec2 uv; out vec2 vUv; out vec3 vWp; void main(){ vUv = uv; vWp = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }`,u0=`${ci} ${ui} uniform float song, spec[24]; uniform vec4 songA; uniform sampler2D title;
vec3 video(vec2 u){ float asp = songA.w, e = music.z, b = music.x, q = fract(b), hit = exp(-q*5.), pal = songA.x; vec2 p = vec2((u.x - .5)*asp, .5 - u.y); vec3 top, mid, low; if (pal < .5) { top = mix(vec3(.014,.022,.12), vec3(.05,.07,.40), e); mid = mix(vec3(.10,.07,.30), vec3(.72,.20,.44), e); low = mix(vec3(.34,.20,.46), vec3(1.,.58,.30), e); } else if (pal < 1.5) { top = vec3(.018,.014,.13); mid = mix(vec3(.22,.02,.34), vec3(.80,.05,.46), e); low = mix(vec3(.05,.40,.70), vec3(.10,.80,1.), e); } else { top = vec3(.008,.030,.09); mid = vec3(.03,.16,.24); low = vec3(.95,.46,.17); }
  float hor = -.20; bool sea = p.y < hor; vec2 s = p; if (sea) { s.y = 2.*hor - p.y; s.x += sin(s.y*110. + time*2.2)*.0035 + sin(s.y*37. - time*1.3)*.004; } float h = clamp((s.y - hor)/(.5 - hor), 0., 1.); vec3 c = mix(mix(low, mid, smoothstep(0., .40, h)), top, smoothstep(.26, 1., h));
  vec2 g = s*46., id = floor(g); float st = hash(id); c += step(.93, st)*smoothstep(.36, .02, length(fract(g) - .5))*smoothstep(.22, .75, h)*(.35 + .5*sin(time*2.4 + st*50.)*.5 + 1.6*hit*step(.55, fract(st*17. + floor(b)*.37)))*vec3(.85,.93,1.);
  vec2 mo = vec2(.24*asp, .22); float md = length(s - mo); c += vec3(1.,.93,.80)*(smoothstep(.072, .068, md)*1.1 + .016/(md + .06)*(1. + .8*hit*e));
  for (int i = 0; i < 2; i++) { float z = float(i), y0 = .00 + .17*z; vec2 w = vec2(s.x*(1.7 + z) + time*(.010 + .012*z) + z*9., (s.y - y0)*(4.6 + z*1.4)); float n = fbm(w*1.5)*.72 + fbm(w*4.1 + 3.)*.28 - abs(s.y - y0)*2.4, l = fbm((w + vec2(-.16, .22))*1.5)*.72 + fbm((w + vec2(-.16, .22))*4.1 + 3.)*.28 - abs(s.y + .05 - y0)*2.4, m = smoothstep(.335, .355, n), tone = step(.02, n - l) *.5 + step(.075, n - l)*.5; c = mix(c, mix(mix(mid, top, .35)*.9 + .04, low*.75 + vec3(.26,.22,.24), tone), m*(.94 - .2*z)); }
  for (int i = 0; i < 2; i++) { float k = floor(b) - float(i)*.0 + float(i)*31.; if (i == 1 && e < .9) continue; vec2 a = vec2((hash(vec2(k, 1.)) - .35)*asp, .20 + .26*hash(vec2(k, 2.))), d = normalize(vec2(-.86, -.40 - .2*hash(vec2(k, 3.)))); float run = q*.62, along = dot(s - a, d), off = abs(dot(s - a, vec2(-d.y, d.x))); c += vec3(1.,.97,.88)*smoothstep(.0045, .0, off)*smoothstep(run - .30, run, along)*step(along, run)*(1. - q)*1.5*smoothstep(.1, .3, h); }
  float col = (s.x/asp + .5)*24., cf = fract(col); int ci = int(clamp(col, 0., 23.)); float bh = hor + .028 + .055*hash(vec2(float(ci), 3.)) + spec[ci]*.21; if (s.y < bh && cf > .05 && cf < .95) { float wy = (s.y - hor)*34., win = step(.34, fract(cf*4.))*step(.45, fract(wy))*step(.62, hash(vec2(floor(cf*4.) + float(ci)*4., floor(wy)))); c = mix(vec3(.010,.009,.035), low*.80, win*(.35 + .50*hit)) + low*(.9*smoothstep(bh - .010, bh, s.y)); }
  if (sea) c = c*.50 + mid*.05; float rq = fract(b/music.y)*music.y; c += low*exp(-abs(length(p - vec2(0., hor)) - rq*.40)*70.)*exp(-rq*1.5)*e*.55;
  vec2 tu = asp > 1. ? vec2((u.x - .045)/.62, (u.y - .69)/(.62*asp*.25)) : vec2((u.x - .05)/.90, (u.y - .80)/(.90*asp*.25)); if (tu.x > 0. && tu.x < 1. && tu.y > 0. && tu.y < 1.) { vec4 t = texture(title, tu); c = mix(c*(1. - .30*smoothstep(1., .2, tu.x)*smoothstep(0., .3, tu.y)), t.rgb*2.2, t.a); } if (u.y > .982 && u.x < songA.y) c = low*1.3 + .15; return c; } in vec2 vUv; in vec3 vWp; uniform sampler2D A, B; uniform float mixK, style, gain, led; void main(){ if (vWp.y < clipY) discard; vec2 u = vec2(vUv.x, 1. - vUv.y); float k = style < .5 ? mixK : style < 1.5 ? smoothstep(0., .12, mixK*1.12 - u.x) : smoothstep(0., .25, mixK*1.25 - fract(u.y*9.)*.5 - u.x*.5); vec2 z = (u - .5); vec3 a = texture(A, .5 + z*(1. - .05*mixK)).rgb, b = texture(B, .5 + z*(1.05 - .05*mixK)).rgb; vec3 c = mix(a, b, k); if (song > .002) c = mix(c, min(video(u), vec3(1.15))*.36, song); float d = distance(vWp, eye); vec2 g = abs(fract(u*led) - .5); c *= mix(1., mix(.62, 1.16, smoothstep(.5, .30, max(g.x, g.y))), smoothstep(20., 6., d)); outColor = vec4(fog(c*gain*dim, vWp), 1.); }`,d0=class{async load(e,t){let n=[`xmas`,`daruma`,`soda`,`ramen`,`perfume`,`village`,`phones`,`xmas_p`],r=this.tex={};await Promise.all(n.map(async e=>{r[e]=dr(await mr(`./screens/${e}.webp`),{aniso:8}),t()}));for(let e of[`clock`,`count`,`msg`,`msg_p`]){let t=document.createElement(`canvas`);t.width=e===`msg_p`?576:1024,t.height=e===`msg_p`?1024:576;let n=new pe(t);n.colorSpace=ee,n.flipY=!1,n.anisotropy=8,r[e]=n}{let e=document.createElement(`canvas`);e.width=1024,e.height=256;let t=this.title=new pe(e);t.colorSpace=ee,t.flipY=!1,t.anisotropy=8}let i={spec:{value:new Float32Array(24)},title:{value:this.title}};this.shared=i,this.group=new lt,this.list=[],this.message=null;let a={newyear:[`count`,`clock`],xmas:[`xmas`,`perfume`,`soda`,`phones`],daruma:[`daruma`,`village`,`xmas`,`ramen`],village:[`village`,`soda`,`clock`,`daruma`],ramen:[`ramen`,`perfume`,`phones`],soda:[`soda`,`xmas`],phones:[`phones`,`daruma`,`perfume`,`village`],xmas_p:[`xmas_p`]},o=new Map;for(let t of e.data.screens){if(t.kit)continue;let e=[t.key,Math.round(t.p[0][0]/30),Math.round(t.p[0][2]/30)].join();o.set(e,[...o.get(e)??[],t])}let s=0;for(let e of o.values()){let t=e[0].key,n=new en;n.setAttribute(`position`,new P(new Float32Array(e.flatMap(e=>e.p.flat())),3)),n.setAttribute(`uv`,new P(new Float32Array(e.flatMap(e=>e.uv.flat())),2)),n.setIndex(e.flatMap((e,t)=>[t*4,t*4+1,t*4+2,t*4,t*4+2,t*4+3]));let o=e[0].p,c=Math.hypot(o[1][0]-o[0][0],o[1][2]-o[0][2]),l={A:{value:r[a[t][0]]},B:{value:r[a[t][0]]},mixK:{value:0},style:{value:0},gain:{value:6.2},song:{value:0},songA:{value:new _n(0,0,0,t===`xmas_p`?.5625:1.7778)},...i,led:{value:new er(c*22,c*22*(t===`xmas_p`?1.78:.5625))}},u=u0.replace(`uniform float mixK, style, gain, led;`,`uniform float mixK, style, gain; uniform vec2 led;`),d=new N(n,B(l0,u,l));d.matrixAutoUpdate=!1,this.group.add(d),this.list.push({m:d,u:l,play:a[t],at:0,t:3+s++*1.7%8,k:0,tall:t===`xmas_p`,main:o[0][0]>10&&o[0][2]<-10,big:c>9})}return this.hero=this.list.filter(e=>e.main&&!e.tall).sort((e,t)=>t.big-e.big)[0]??this.list[0],this.paint(),this}name(e){let t=this.title.image.getContext(`2d`),n=(e,t)=>`${e} ${t}px "Hiragino Sans","Yu Gothic","Noto Sans JP",system-ui,sans-serif`;t.clearRect(0,0,1024,256),t.shadowColor=`rgba(0,0,20,.75)`,t.shadowBlur=16,t.textBaseline=`alphabetic`,t.fillStyle=`#fff`;let r=e.jp||e.title,i=e.jp?e.title:``,a=108;do t.font=n(800,a-=4);while(t.measureText(r).width>960&&a>30);t.fillText(r,24,150),i&&(t.font=n(600,46),t.fillStyle=`rgba(255,255,255,.88)`,t.fillText(i,28,220)),t.shadowBlur=0,this.title.needsUpdate=!0}say(e,t){for(let[n,r,i]of[[`msg`,1024,576],[`msg_p`,576,1024]]){let a=this.tex[n].image.getContext(`2d`),o=a.createLinearGradient(0,0,r,i);o.addColorStop(0,`#5a0d3a`),o.addColorStop(.5,`#1b1450`),o.addColorStop(1,`#0a3a52`),a.fillStyle=o,a.fillRect(0,0,r,i);for(let e=0;e<70;e++)a.fillStyle=`hsla(${[42,330,190][e%3]},90%,70%,${.06+Math.random()*.22})`,a.beginPath(),a.arc(Math.random()*r,Math.random()*i,4+Math.random()**3*70,0,7),a.fill();let s=r*.19;/[\u3000-\u9fff]/.test(e)&&[...e].length<9&&r>i&&(s=Math.min(s,r*.9/[...e].length));let c=[...e],l=/[\u3000-\u9fff]/.test(e)?c:e.split(/(?<=\s)/),u;do{s*=.93,a.font=`800 ${s}px "Hiragino Sans","Yu Gothic","Noto Sans JP",system-ui,sans-serif`,u=[``];for(let e of l){let t=u[u.length-1];a.measureText(t+e).width>r*.88&&t?u.push(e):u[u.length-1]=t+e}}while(u.length*s*1.2>i*(t?.66:.8)||u.some(e=>a.measureText(e).width>r*.9));a.textAlign=`center`,a.textBaseline=`middle`,a.shadowColor=`#ff8ad0`,a.shadowBlur=26,a.fillStyle=`#fff`;let d=i*(t?.44:.5)-(u.length-1)*s*.6;u.forEach((e,t)=>a.fillText(e.trim(),r/2,d+t*s*1.2)),t&&(a.font=`600 ${i*.065}px "Hiragino Sans",system-ui,sans-serif`,a.fillStyle=`#ffd98a`,a.fillText(`– ${t}`,r/2,i*.88)),a.shadowBlur=0,this.tex[n].needsUpdate=!0}this.message=40}paint(e){let t=s0(),n=c0(),r=1024,i=e=>String(e).padStart(2,`0`),a={Sun:`日`,Mon:`月`,Tue:`火`,Wed:`水`,Thu:`木`,Fri:`金`,Sat:`土`}[t.w],o=(e,t)=>`${e} ${t}px "Hiragino Sans","Yu Gothic","Noto Sans JP",system-ui,sans-serif`;if(e!==`count`){let e=this.tex.clock.image.getContext(`2d`),n=e.createLinearGradient(0,0,0,576);n.addColorStop(0,`#071a3a`),n.addColorStop(1,`#0f4a6a`),e.fillStyle=n,e.fillRect(0,0,r,576),e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#bfe6ff`,e.font=o(600,52),e.fillText(`${t.m}月${t.d}日（${a}）`,r/2,110),e.fillStyle=`#fff`,e.font=o(800,230),e.fillText(`${i(t.h)}:${i(t.min)}`,r/2,300),e.fillStyle=`#ffd36a`,e.fillRect(r*.15,455,r*.7*(t.s/60),10),e.fillStyle=`#bfe6ff`,e.font=o(600,40),e.fillText(`渋谷  SHIBUYA`,r/2,515),this.tex.clock.needsUpdate=!0}if(e!==`clock`){let e=this.tex.count.image.getContext(`2d`);e.fillStyle=`#0a0824`,e.fillRect(0,0,r,576);let a=n>31449600;for(let n=0;n<15;n++){let i=n*137.5%360,a=n*379%r,o=40+n*211%420,s=34+n*53%80+12*Math.sin(t.s+n);e.strokeStyle=`hsl(${i},90%,72%)`,e.lineWidth=2.5;for(let t=0;t<22;t++){let n=t*6.283/22;e.beginPath(),e.moveTo(a+Math.cos(n)*s*.35,o+Math.sin(n)*s*.35),e.lineTo(a+Math.cos(n)*s,o+Math.sin(n)*s),e.stroke()}}e.fillStyle=`rgba(8,6,30,.62)`,e.fillRect(110,60,804,456),e.textAlign=`center`,e.textBaseline=`middle`;let s=Math.floor(n/86400),c=t.y+1;e.fillStyle=`#fff`,a?(e.font=o(800,60),e.fillText(`${t.y}`,r/2,140),e.fillStyle=`#ffe28a`,e.font=o(800,118),e.fillText(`あけまして`,r/2,260),e.fillText(`おめでとう`,r/2,400)):(e.font=o(700,62),e.fillText(`${c}年まで`,r/2,130),e.fillStyle=`#ffe28a`,s>0?(e.font=o(800,210),e.fillText(`あと${s}日`,r/2,300)):(e.font=o(800,170),e.fillText(`${i(Math.floor(n/3600))}:${i(Math.floor(n/60)%60)}:${i(Math.floor(n)%60)}`,r/2,300)),e.fillStyle=`#fff`,e.font=o(700,46),e.fillText(`SHIBUYA NEW YEAR`,r/2,465)),this.tex.count.needsUpdate=!0}this.sec=t.s}update(e,t){let n=!!t?.song&&!this.message;if(t){this.shared.spec.value.set(t.spec);let r={stars:0,neon:1,train:2}[t.song?.key]??(t.song?0:this.pal??0);this.pal=r;for(let i of this.list){let a=n&&(i===this.hero||t.big)?1:0,o=i.u.song;o.value+=(a-o.value)*Math.min(1,e*(a?16:5)),o.value<.003&&!a&&(o.value=0),i.u.songA.value.x=r,i.u.songA.value.y=t.song?t.time/t.song.dur:0}}{let e=Math.floor(Date.now()/1e3);e!==this.last&&(this.last=e,this.stale={clock:!0,count:!0})}this.message&&(this.message-=e,this.message<=0&&(this.message=null));for(let t of this.list){let n=t.u;if(this.message){let e=this.tex[t.tall?`msg_p`:`msg`];n.B.value!==e&&n.A.value!==e&&(n.B.value=e,n.mixK.value=0,t.k=1,t.t=12,n.style.value=1)}else(t.t-=e)<=0&&t.play.length>1&&!t.k?(t.at=(t.at+1)%t.play.length,n.B.value=this.tex[t.play[t.at]],n.mixK.value=0,t.k=1,n.style.value=Math.floor(Math.random()*3),t.t=8+Math.random()*6):t.k||n.A.value!==this.tex.msg&&n.A.value!==this.tex.msg_p||(n.B.value=this.tex[t.play[t.at]],t.k=1,n.mixK.value=0);t.k&&(n.mixK.value=Math.min(1,n.mixK.value+e/1.1),n.mixK.value>=1&&(n.A.value=n.B.value,n.mixK.value=0,t.k=0))}for(let e of[`clock`,`count`])if(this.stale[e]&&this.list.some(t=>t.u.A.value===this.tex[e]||t.u.B.value===this.tex[e])){this.stale[e]=!1,this.paint(e);break}}},f0=`precision highp float; in vec3 position; out vec2 vv; void main(){ vv = position.xy*.5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,p0=(e,n)=>new j({glslVersion:t,vertexShader:f0,fragmentShader:`precision highp float; in vec2 vv; out vec4 o; vec2 v; ${e.replace(`void main(){`,`void main(){ v = vv;`)}`,uniforms:n,depthTest:!1,depthWrite:!1}),m0=class{constructor(e,t){this.r=e,this.q=t;let n=new en;n.setAttribute(`position`,new P(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.tri=new N(n),this.tri.frustumCulled=!1,this.cam=new k(-1,1,1,-1,0,1),this.fsq=new et,this.fsq.add(this.tri);let r={type:x,minFilter:y,magFilter:y},i=new R(4,4,ot);this.main=new gn(4,4,{...r,samples:t.msaa,depthTexture:i}),this.ao=new gn(4,4,{...r,depthBuffer:!1}),this.aoB=new gn(4,4,{...r,type:ge,depthBuffer:!1}),this.mirror=new gn(4,4,{...r,minFilter:te,generateMipmaps:!0}),this.down=[0,1,2,3,4,5].map(()=>new gn(4,4,{...r,depthBuffer:!1})),this.up=[0,1,2,3,4].map(()=>new gn(4,4,{...r,depthBuffer:!1})),this.none=new ue(new Uint8Array([0,0,0,255]),1,1),this.none.needsUpdate=!0,V.mirror.value=this.none,this.mAO=p0(`uniform sampler2D z; uniform vec2 px; uniform vec4 pj; uniform float time; vec2 sn(vec2 u){ return (floor(u/px) + .5)*px; } float lz(vec2 u){ float d = texture(z, u).r*2. - 1.; return 2.*pj.z*pj.w/(pj.w + pj.z - d*(pj.w - pj.z)); } vec3 P(vec2 u){ return vec3((u*2. - 1.)*pj.xy, -1.)*lz(u); }
      void main(){ vec2 w = sn(v); float d = lz(w); if (d > 90.) { o = vec4(1., d, 0., 1.); return; } vec3 p = P(w), a = P(w + vec2(px.x, 0.)) - p, b = p - P(w - vec2(px.x, 0.)), c = P(w + vec2(0., px.y)) - p, e = p - P(w - vec2(0., px.y)); vec3 N = normalize(cross(abs(a.z) < abs(b.z) ? a : b, abs(c.z) < abs(e.z) ? c : e)); float r = .55, s = 0., R = r/(d*pj.y)*.5; R = min(R, .16); ivec2 ip = ivec2(gl_FragCoord.xy) & 3; int bi = ((ip.x ^ ip.y) & 1)*8 + (ip.y & 1)*4 + (((ip.x ^ ip.y) >> 1) & 1)*2 + ((ip.y >> 1) & 1); float j = float(bi)/16.; const int K = 10; for (int i = 0; i < K; i++) { float t = (float(i) + .5)/float(K), g = (float(i) + j)*2.39996; vec2 u = sn(w + vec2(cos(g)*pj.y/pj.x, sin(g))*R*sqrt(t)*(.55 + .45*t)); if (u.x < 0. || u.y < 0. || u.x > 1. || u.y > 1.) continue; vec3 q = P(u) - p; float l = dot(q, q); s += max(0., dot(q, N) - .0035*d - .014)/(l + .02)*smoothstep(r*r*1.6, r*r*.25, l); } o = vec4(clamp(1. - s*r*2.1/float(K), 0., 1.)); o = vec4(mix(o.r, 1., smoothstep(45., 90., d)), d, 0., 1.); }`,{z:{value:null},px:{value:new er},pj:{value:new _n},time:V.time}),this.mBlur=p0(`uniform sampler2D t; void main(){ ivec2 p = ivec2(gl_FragCoord.xy), m = textureSize(t, 0) - 1; float z = texelFetch(t, p, 0).g, tol = .03*z + .05, s = 0., w = 0.; for (int y = -1; y < 3; y++) for (int x = -1; x < 3; x++) { vec2 q = texelFetch(t, clamp(p + ivec2(x, y), ivec2(0), m), 0).rg; float e = (q.g - z)/tol, k = exp(-e*e); s += q.r*k; w += k; } o = vec4(s/max(w, 1e-3)); }`,{t:{value:null}}),this.eyeRT=[0,1].map(()=>new gn(1,1,{...r,depthBuffer:!1})),this.ei=0,this.mEye=p0(`uniform sampler2D t, last, zz; uniform float time, k; void main(){ float s = 0., w = 0.; vec3 hue = vec3(.0001); for (int y = 0; y < 9; y++) for (int x = 0; x < 9; x++) { vec2 u = (vec2(x, y) + .5 + .4*vec2(sin(time*7. + float(x*3 + y)), cos(time*5. + float(y*5 + x))))/9.; vec3 cc = texture(t, u).rgb; float c = dot(cc, vec3(.3,.55,.15)); if (!(c < 1e4)) c = 0.; float q = exp(-dot(u - .5, u - .5)*3.); s += log(clamp(c, .004, 3.) + .002)*q; w += q; if (c > .002 && c < 1e4) hue += cc/(c + .02)*min(c, .6)*q; } float e = s/w, l = texture(last, vec2(.5)).r; if (!(abs(l) < 50.) || l == 0.) l = e; vec4 was = texture(last, vec2(.5)); vec2 tint = clamp(hue.rb/max(hue.g, 1e-4), .2, 5.); float f = min(texture(zz, vec2(.5)).g, min(texture(zz, vec2(.47, .46)).g, texture(zz, vec2(.53, .46)).g)); if (!(f > .05)) f = 20.; f = 1./clamp(f, .3, 60.); bool fresh = !(was.g > .1) || !(was.a > .001); o = vec4(mix(l, e, e > l ? min(1., k*5.) : k), fresh ? tint : mix(was.gb, tint, k*.8), fresh ? f : mix(was.a, f, min(1., k*3.2))); }`,{t:{value:null},zz:{value:this.ao.texture},last:{value:null},time:V.time,k:{value:.03}}),this.mDown=p0(`uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 q){ vec3 c = texture(t, v + q*px).rgb; if (!(dot(c, vec3(1.)) < 1e5)) c = vec3(0.); c = clamp(c, vec3(0.), vec3(14.)); if (first > .5) { float l = max(c.r, max(c.g, c.b)); c *= max(0., l - .85)/max(l, 1e-4)/(1. + l*.06); } return c; } void main(){ vec3 c = s(vec2(0.))*.125 + (s(vec2(-2,-2)) + s(vec2(2,-2)) + s(vec2(-2,2)) + s(vec2(2,2)))*.03125 + (s(vec2(-2,0)) + s(vec2(2,0)) + s(vec2(0,-2)) + s(vec2(0,2)))*.0625 + (s(vec2(-1,-1)) + s(vec2(1,-1)) + s(vec2(-1,1)) + s(vec2(1,1)))*.125; o = vec4(c, 1.); }`,{t:{value:null},px:{value:new er},first:{value:0}}),this.mUp=p0(`uniform sampler2D t, b; uniform vec2 px; uniform float k; void main(){ vec3 c = vec3(0.); c += texture(t, v + vec2(-1,-1)*px).rgb + texture(t, v + vec2(1,-1)*px).rgb + texture(t, v + vec2(-1,1)*px).rgb + texture(t, v + vec2(1,1)*px).rgb; c += 2.*(texture(t, v + vec2(0,-1)*px).rgb + texture(t, v + vec2(0,1)*px).rgb + texture(t, v + vec2(-1,0)*px).rgb + texture(t, v + vec2(1,0)*px).rgb); c += 4.*texture(t, v).rgb; o = vec4(texture(b, v).rgb + c/16.*k, 1.); }`,{t:{value:null},b:{value:null},px:{value:new er},k:{value:.85}}),this.mFinal=p0(`uniform sampler2D t, bloom, ao, eyeT, zz; uniform float focus; uniform float useAO, fxaa, aoLow; uniform vec2 apx; uniform float time, exposure, fade, aspect, drops; uniform vec2 px;
      const mat3 AI = mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859), AO = mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405), R2 = mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956), S = mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);
      vec3 agx(vec3 c){ c = AI*(R2*c); c = clamp((log2(max(c, 1e-10)) + 12.47393)/(4.026069 + 12.47393), 0., 1.); vec3 a = c*c, b = a*a; c = 15.5*b*a - 40.14*b*c + 31.96*b - 6.868*a*c + .4298*a + .1191*c - .00232; float l = dot(c, vec3(.2126,.7152,.0722)); c = max(vec3(0.), l + 1.24*(pow(max(c, 0.), vec3(1.30))*1.07 - l)); c = AO*c; c = pow(max(c, 0.), vec3(2.2)); return clamp(S*c, 0., 1.); }
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)))*43758.5453); }
      vec3 lens(vec2 p, float t){ vec2 o = vec2(0.); float m = 0.; for (int k = 0; k < 2; k++) { float s = k == 0 ? 5.5 : 11.; vec2 g = p*s + float(k)*13.1, id = floor(g), f = fract(g) - .5; float n = h(id + 1.3), life = fract(t*.045*(1. + n) + n*7.), on = step(.80, h(id + 8.1 + floor(t*.045*(1. + n) + n*7.)))*smoothstep(0., .02, life)*smoothstep(1., .55, life); vec2 c = (vec2(h(id + 2.), h(id + 4.)) - .5)*.5; vec2 e = f - c; float r = .09 + .10*n, l = length(e*vec2(1., .88)); float a = on*smoothstep(r, r*.72, l); o += e/r*a; m = max(m, a); } return vec3(o, m); }
      float lm(vec3 c){ float l = dot(c, vec3(.3,.55,.15)); return sqrt(l/(l + .35)); } vec3 tk(vec2 u){ vec3 c = texture(t, u).rgb; return c/(1. + max(c.r, max(c.g, c.b))); }
      vec3 smoothEdge(vec2 u, vec3 m){ vec2 p = 1./vec2(textureSize(t, 0)); float a = lm(texture(t, u + vec2(-1., -1.)*p).rgb), b = lm(texture(t, u + vec2(1., -1.)*p).rgb), c = lm(texture(t, u + vec2(-1., 1.)*p).rgb), d = lm(texture(t, u + p).rgb), e = lm(m), lo = min(e, min(min(a, b), min(c, d))), hi = max(e, max(max(a, b), max(c, d))); if (hi - lo < max(.03, hi*.10)) return m; vec2 g = vec2((c + d) - (a + b), (a + c) - (b + d)); g = clamp(g/(min(abs(g.x), abs(g.y)) + max((a + b + c + d)*.03, .008)), -8., 8.)*p; vec3 s = .5*(tk(u - g/6.) + tk(u + g/6.)), w = s*.5 + .25*(tk(u - g*.5) + tk(u + g*.5)); vec3 x = w/max(1e-3, 1. - max(w.r, max(w.g, w.b))), y = s/max(1e-3, 1. - max(s.r, max(s.g, s.b))); float k = lm(x); return k < lo || k > hi ? y : x; }
      float soft(vec2 u, float f){ float z = max(texture(zz, u).g, .05); return clamp((abs(1./z - f) - .42)*.0052, 0., .0062); }
      /** What is far nearer or farther than what you look at goes gently out of focus, as it does for an eye. */
      vec3 bokeh(vec2 u, vec3 c, float f, float r){ vec3 s = c; float w = 1., z0 = texture(zz, u).g; for (int i = 0; i < 18; i++) { float a = float(i)*2.39996 + h(u*431.)*6.28, q = sqrt((float(i) + .5)/18.)*r; vec2 p = u + vec2(cos(a)/aspect, sin(a))*q; float k = texture(zz, p).g > z0*.93 ? smoothstep(0., q, soft(p, f) + .0004) : step(q, soft(p, f)); vec3 e = min(texture(t, p).rgb, vec3(24.)); s += e*k; w += k; } return s/w; }
      void main(){ vec2 q = v - .5; vec3 dr = drops > .01 ? lens(v*vec2(aspect, 1.), time)*drops : vec3(0.); vec2 v0 = v; v = v - dr.xy*.045*dr.z; float r2 = dot(q*vec2(aspect, 1.), q*vec2(aspect, 1.)); vec2 ca = q*r2*.0032; vec3 c = vec3(texture(t, v + ca).r, texture(t, v).g, texture(t, v - ca).b); if (fxaa > .5) c = smoothEdge(v, texture(t, v).rgb); vec4 eyes = texture(eyeT, vec2(.5)); if (focus > .5 && useAO > .5) { float r = soft(v, eyes.a); for (int i = 0; i < 4; i++) { float a = float(i)*1.5708 + .6; vec2 p = v + vec2(cos(a)/aspect, sin(a))*.0042; if (texture(zz, p).g < texture(zz, v).g*.93) r = max(r, soft(p, eyes.a)*.8); } if (r > .0004) c = bokeh(v, c, eyes.a, r); } if (!(dot(c, vec3(1.)) < 1e5)) c = vec3(0.); if (useAO > .5) { float k = texture(ao, v - .5/vec2(textureSize(ao, 0))).r; c *= mix(max(pow(k, 1.35), aoLow), 1., smoothstep(.7, 2.6, dot(c, vec3(.3,.55,.15)))); } c += texture(bloom, v).rgb*.115; float ad = clamp(exp((-2.62 - texture(eyeT, vec2(.5)).r)*.34), .66, 1.55); c *= ad*(1. + dr.z*.25); if (eyes.g > .1) { vec2 g = clamp(pow(vec2(1.42, .60)/eyes.gb, vec2(.55)), vec2(.70, 1.), vec2(1., 1.34)); vec3 k = vec3(g.x, 1., g.y); k /= dot(k, vec3(.3,.55,.15)); c *= k; } c *= exposure*(1. - .30*smoothstep(.16, .95, r2)); c = agx(c); { float mx = max(c.r, max(c.g, c.b)), sat = (mx - min(c.r, min(c.g, c.b)))/max(mx, 1e-3), l = dot(c, vec3(.2126,.7152,.0722)); c = mix(c, vec3(l), .10*smoothstep(.6, 1., sat)); } c = mix(c*12.92, 1.055*pow(max(c, vec3(.0031308)), vec3(1./2.4)) - .055, step(.0031308, c)); c += (h(v*917. + fract(time)) - .5)*.022; o = vec4(c*fade, 1.); }`,{t:{value:null},zz:{value:this.ao.texture},focus:{value:1},bloom:{value:null},time:V.time,exposure:{value:2.25},aoLow:{value:0},fade:{value:1},aspect:{value:1.6},drops:{value:0},ao:{value:this.aoB.texture},eyeT:{value:null},useAO:{value:1},fxaa:{value:0},apx:{value:new er},px:{value:new er}}),this.mc=new tt,this.mc.matrixAutoUpdate=!1,this.mc.matrixWorldAutoUpdate=!1,this.flipX=new ae().makeScale(-1,1,1),this.flipY=new ae().makeScale(1,-1,1)}materials(){return[this.mAO,this.mBlur,this.mEye,this.mDown,this.mUp,this.mFinal]}samples(e){this.main.samples!==e&&(this.main.samples=e,this.main.dispose())}size(e,t){this.w=e,this.h=t,this.main.setSize(e,t),this.ao.setSize(Math.max(2,e>>1),Math.max(2,t>>1)),this.aoB.setSize(Math.max(2,e>>1),Math.max(2,t>>1)),this.mFinal.uniforms.apx.value.set(2/e,2/t);let n=this.q.mirror;this.mirror.setSize(Math.max(8,Math.round(e*n)),Math.max(8,Math.round(t*n))),this.down.forEach((n,r)=>n.setSize(Math.max(2,e>>r+1),Math.max(2,t>>r+1))),this.up.forEach((n,r)=>n.setSize(Math.max(2,e>>r+1),Math.max(2,t>>r+1))),V.res.value.set(e,t),this.mFinal.uniforms.aspect.value=e/t}blit(e,t){this.tri.material=e,this.r.setRenderTarget(t),this.r.render(this.fsq,this.cam)}render(e,t,n,r,i=[],a=()=>{}){let o=this.r;if(V.mirrorOn.value=0,r){let r=this.mc;r.projectionMatrix.copy(t.projectionMatrix),r.projectionMatrixInverse.copy(t.projectionMatrixInverse),r.matrixWorldInverse.copy(t.matrixWorldInverse).multiply(this.flipY).premultiply(this.flipX),r.matrixWorld.copy(r.matrixWorldInverse).invert();let s=n.map(e=>e.visible);n.forEach(e=>{e.visible=!1}),i.forEach(e=>{e.visible=!1}),V.mirror.value=this.none;let c=V.eye.value.y;V.eye.value.y=-c,V.clipY.value=.16;let l=V.res.value.y;V.res.value.set(this.mirror.width,this.mirror.height),a(this.mirror.height,!0),o.setRenderTarget(this.mirror),o.clear(),o.render(e,r),V.eye.value.y=c,V.clipY.value=-99,V.res.value.set(this.w,l),n.forEach((e,t)=>{e.visible=s[t]}),i.forEach(e=>{e.visible=!0}),V.mirror.value=this.mirror.texture,V.mirrorOn.value=1}if(a(this.h,!1),o.setRenderTarget(this.main),o.clear(),o.render(e,t),this.after?.(t),this.mFinal.uniforms.useAO.value){let e=this.mAO.uniforms,n=Math.tan(t.fov*Math.PI/360);e.z.value=this.main.depthTexture,e.px.value.set(1/this.w,1/this.h),e.pj.value.set(n*t.aspect,n,t.near,t.far),this.blit(this.mAO,this.ao),this.mBlur.uniforms.t.value=this.ao.texture,this.blit(this.mBlur,this.aoB)}let s=this.main.texture,c=this.w,l=this.h,u=this.mDown.uniforms;this.down.forEach((e,t)=>{u.t.value=s,u.px.value.set(1/c,1/l),u.first.value=+!t,this.blit(this.mDown,e),s=e.texture,c=e.width,l=e.height});let d=this.mUp.uniforms,f=this.down[5];for(let e=4;e>=0;e--)d.t.value=f.texture,d.b.value=this.down[e].texture,d.px.value.set(1/f.width,1/f.height),this.blit(this.mUp,this.up[e]),f=this.up[e];{let e=this.mEye.uniforms,t=this.eyeRT[this.ei],n=this.eyeRT[1-this.ei];e.t.value=this.main.texture,e.last.value=t.texture,this.blit(this.mEye,n),this.ei=1-this.ei,this.mFinal.uniforms.eyeT.value=n.texture}let p=this.mFinal.uniforms;p.t.value=this.main.texture,p.bloom.value=this.up[0].texture,this.blit(this.mFinal,null)}},h0=class{constructor(e){this.group=new lt,this.kind=`clear`;{let e=new tn(700,32,20);this.sky=new N(e,B(`${ci} uniform mat4 projectionMatrix, viewMatrix; in vec3 position; out vec3 d; void main(){ d = position; gl_Position = projectionMatrix*viewMatrix*vec4(position + eye, 1.); gl_Position.z = gl_Position.w*.99999; }`,`${ci} ${ui} in vec3 d; void main(){ vec3 v = normalize(d); float h = max(v.y, 0.); vec3 c = mix(vec3(.105,.076,.070), vec3(.044,.040,.052), smoothstep(0., .16, h)); c = mix(c, vec3(.010,.0125,.024), smoothstep(.10, .62, h)); vec2 p = v.xz/(h + .16)*1.4 + time*.004; float cl = smoothstep(.46, .80, fbm(p))*smoothstep(.02, .2, h); c += vec3(.050,.040,.042)*cl*(1. + rain*1.3 + snow*2.); c += flash*(.018 + .26*pow(max(dot(v, flashDir), 0.), 14.))*(1. + cl*2.2); outColor = vec4(c, 1.); }`,{},{side:1,depthWrite:!1})),this.sky.frustumCulled=!1,this.sky.renderOrder=2.6,this.group.add(this.sky)}}set(e){this.kind=e}update(e,t){let n=(t,n,r=.55)=>{t.value+=(n-t.value)*Math.min(1,e*r)};n(V.rain,+(this.kind===`rain`)),n(V.snow,+(this.kind===`snow`),.22),n(V.wet,this.kind===`snow`?.7:1,.2);let r=this.kind===`snow`&&V.snow.value>.4;V.cover.value=Math.max(0,Math.min(1,V.cover.value+(r?e/32:-e/(this.kind===`rain`?14:40))))}},g0=class{start(){if(this.c)return;let e=this.c=new(window.AudioContext||window.webkitAudioContext);this.out=e.createGain(),this.out.gain.value=0,this.out.gain.linearRampToValueAtTime(.8,e.currentTime+2.5);let t=e.createDynamicsCompressor();this.out.connect(t),t.connect(e.destination),this.music=e.createGain(),this.music.gain.value=this.m?0:.8;let n=e.createDynamicsCompressor();Object.entries({threshold:-2,knee:0,ratio:20,attack:.002,release:.12}).forEach(([e,t])=>{n[e].value=t}),this.music.connect(n),n.connect(e.destination);let r=(this.noise=e.createBuffer(1,e.sampleRate*4,e.sampleRate)).getChannelData(0),i=0;for(let e=0;e<r.length;e++){let t=Math.random()*2-1;i=(i+.02*t)/1.02,r[e]=t*.35+i*2.2}this.city=this.loop(420,.5,.16,`lowpass`),this.air=this.loop(1500,.7,.018,`bandpass`),this.rain=this.loop(5200,.4,0,`bandpass`),this.rail=this.loop(170,.8,0,`lowpass`),this.murmur=[];for(let e=0;e<9;e++)this.voice(e);this.step=0,this.next=e.currentTime+1,this.beat=0}loop(e,t,n,r){let i=this.c,a=i.createBufferSource(),o=i.createBiquadFilter(),s=i.createGain();return a.buffer=this.noise,a.loop=!0,a.playbackRate.value=.8+Math.random()*.4,o.type=r,o.frequency.value=e,o.Q.value=t,s.gain.value=n,a.connect(o).connect(s).connect(this.out),a.start(0,Math.random()*3),s.gain}voice(e){let t=this.c,n=t.createBufferSource(),r=t.createBiquadFilter(),i=t.createBiquadFilter(),a=t.createGain(),o=t.createStereoPanner();n.buffer=this.noise,n.loop=!0,r.type=i.type=`bandpass`,r.Q.value=5,i.Q.value=7,a.gain.value=0,o.pan.value=Math.random()*1.8-.9,n.connect(r).connect(a),n.connect(i).connect(a),a.connect(o).connect(this.out),n.start(0,Math.random()*3),this.murmur.push({f1:r,f2:i,a,t:Math.random()*2,base:320+Math.random()*380})}tone(e,t,n,r,i=`sine`,a){let o=this.c,s=o.createOscillator(),c=o.createGain();s.type=i,s.frequency.setValueAtTime(e,t),a&&s.frequency.exponentialRampToValueAtTime(a,t+n),c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(r,t+.008),c.gain.exponentialRampToValueAtTime(1e-4,t+n),s.connect(c).connect(this.out),s.start(t),s.stop(t+n+.05)}hit(e,t,n,r,i=`bandpass`,a=this.c.currentTime){let o=this.c,s=o.createBufferSource(),c=o.createBiquadFilter(),l=o.createGain();s.buffer=this.noise,c.type=i,c.frequency.value=e,c.Q.value=t,l.gain.setValueAtTime(r,a),l.gain.exponentialRampToValueAtTime(1e-4,a+n),s.connect(c).connect(l).connect(this.out),s.start(a,Math.random()*3,n+.1)}page(){this.c&&(this.hit(4200,.7,.16,.1,`bandpass`),this.hit(2300,.8,.1,.06,`bandpass`,this.c.currentTime+.05))}foot(e){this.c&&(this.hit(e?900:640,1.2,.09,.16),this.hit(2600,.8,.05,.035))}click(){this.c&&(this.tone(880,this.c.currentTime,.09,.08,`triangle`),this.tone(1320,this.c.currentTime+.07,.14,.07,`triangle`))}clunk(){if(this.c){let e=this.c.currentTime;this.hit(180,1,.25,.8,`lowpass`,e+.25),this.hit(520,3,.12,.4,`bandpass`,e+.45),this.tone(1200,e,.1,.05,`square`)}}shutter(){this.c&&(this.hit(3200,1,.05,.4),this.hit(2100,1,.08,.35,`bandpass`,this.c.currentTime+.09))}hiss(){if(this.c){let e=this.c.currentTime;this.tone(900+Math.random()*500,e,1.5,.012,`sine`,2600),this.hit(3e3,2,1.2,.02,`bandpass`,e)}}boom(e=1){if(this.c){let t=this.c.currentTime;this.tone(74,t,.9,.5*e,`sine`,32),this.hit(260,.6,.16,1.1*e,`lowpass`,t),this.hit(90,.7,1.8,1.7*e,`lowpass`,t+.03);for(let e=0;e<9;e++)this.hit(4200,2,.07,.07,`bandpass`,t+.4+Math.random()*.9)}}bell(){if(this.c){let e=this.c.currentTime;[98,147,233,311,466].forEach((t,n)=>this.tone(t,e,6-n*.8,.22/(n+1)))}}update(e,t){if(!this.c)return;let n=t.song?.on??0,r=1-.5*n,i=this.c.currentTime,a=(e,t,n=.4)=>e.setTargetAtTime(t,i,n),o=Math.min(1,t.people/34),s=Math.min(1,Math.max(0,t.y-5)/40),c=t.inside?.32:1;a(this.city,(.17+.05*s)*r*c),a(this.rain,t.rain*.05*(1-s*.5)*c),a(this.rail,t.train*.5,.15),a(this.air,.014+.03*s);for(let t of this.murmur)if((t.t-=e)<0){t.t=.09+Math.random()*.16;let e=Math.random()<.72;t.f1.frequency.setTargetAtTime(t.base*(.75+Math.random()*.7),i,.03),t.f2.frequency.setTargetAtTime(t.base*(2.6+Math.random()*1.8),i,.03),t.a.gain.setTargetAtTime(e?(.02+.1*o)*r*(1-s*.8)*(.4+Math.random()*.6):.002,i,.035),e||(t.t+=Math.random()*.8)}if(t.walk&&!(s>.7)&&n>.5){let e=Math.floor(t.song.beat/2);if(e!==this.chk){this.chk=e;let n=440*2**((t.song.tonic+24-69)/12),r=.02*(1-s)*Math.max(.15,1-t.mid/60);e&1?this.tone(n*.7492,i,.2,r,`sine`,n*.667):(this.tone(n,i,.09,r,`sine`,n*1.12),this.tone(n,i+.13,.1,r,`sine`,n*1.12))}}else if(t.walk&&!(s>.7)&&(this.ch=(this.ch??0)-e,this.ch<0)){this.ch=1.05;let e=this.alt=!this.alt,n=.035*(1-s)*Math.max(.15,1-t.mid/60);e?(this.tone(2300,i,.09,n,`sine`,2750),this.tone(2300,i+.13,.1,n,`sine`,2700)):this.tone(1900,i,.22,n,`sine`,1500)}if(i>this.next-.1){let e=[0,4,7,9,7,4,2,null,0,2,4,7,11,9,7,null,9,7,4,2,4,7,4,null,2,4,2,-1,0,null,null,null][this.beat%32],r=.05*Math.max(0,1-t.tree/26)*Math.max(0,1-n*1.5)*!t.song?.bed;if(e!==null&&r>.002){let t=523.25*2**(e/12);this.tone(t,this.next,1.1,r,`sine`),this.tone(t*3.01,this.next,.3,r*.25,`sine`),this.beat%4==0&&this.tone(t/2,this.next,1.5,r*.5,`triangle`)}this.beat++,this.next+=.42}}get muted(){return this.m}set muted(e){this.m=e,this.out&&(this.out.gain.setTargetAtTime(e?0:.8,this.c.currentTime,.1),this.music.gain.setTargetAtTime(e?0:.8,this.c.currentTime,.1))}},{U:_0}=li,ev=new F(0,-1,0),tv=new F(1,1,1),K=Math.random,nv=e=>e[Math.floor(K()*e.length)],rv=ae,iv=F,av=e=>(e=Math.min(1,Math.max(0,e)))*e*(3-2*e),ov=(e,t,n)=>e+(t-e)*n,sv=[-24.9,48.6],cv=[-33.45,48.6],lv=(e,t,n)=>[e[0]-t,e[1]+n],uv=e=>lv(sv,2.62,1.98+.66*e),dv=.15,fv=.901,pv=[2,5],mv=[{k:`shoyu`,jp:`醤油らーめん`,n:`Shoyu`,d:`Clear soy broth, chicken and dried fish`,y:850},{k:`miso`,jp:`味噌らーめん`,n:`Miso`,d:`Rich and a little sweet, for cold nights`,y:900},{k:`tonkotsu`,jp:`豚骨らーめん`,n:`Tonkotsu`,d:`Pork bones, simmered eighteen hours`,y:950},{k:`shio`,jp:`塩らーめん`,n:`Shio`,d:`Light salt broth, clean and golden`,y:850}],hv=[[`ほっとココア`,`Hot cocoa`],[`コーンスープ`,`Corn soup`],[`ブラック珈琲`,`Black coffee`],[`ロイヤルミルクティー`,`Royal milk tea`],[`ホットレモン`,`Hot lemon`],[`おしるこ`,`Sweet red-bean soup`],[`ゆずはちみつ`,`Yuzu honey tea`],[`あったか緑茶`,`Green tea`]],gv=[`a tiny cat asleep in a ramen bowl`,`a cat riding a taxi`,`a cat holding a clear umbrella`,`a golden lucky cat. Very rare!`,`a cat dressed as a Christmas tree`,`a cat reading manga upside down`],_v={1:[`Gingitsune`,`銀狐. Every stool is taken, and someone is telling a very long story.`],2:[`Minatoya`,`みなと屋. The tuna came in this morning. By midnight there will be none left.`],10:[`Soramame`,`そらまめ. One cup of coffee, two hours, no hurry.`],11:[`Oonami`,`大波. The chef sets down one piece at a time and says nothing at all.`],13:[`Chidori`,`千鳥. Buckwheat noodles, cold tray, hot broth. People slurp politely.`],14:[`Aozora`,`あおぞら. The evening English class is learning the word “snowflake”.`],15:[`Marufuku`,`まる福. You can hear the cutlets crackle from out here.`],16:[`Suzune`,`鈴音. The fortune teller looks up and nods, as if she expected you.`],23:[`Kazemachi`,`風街. Old coats with other people’s winters still in the pockets.`],24:[`Denkodo`,`電光堂. Four hundred old cameras, and one owner who can fix them all.`],30:[`Koharu`,`小春. Sweet bean, green tea, and a very serious queue for parfaits.`],32:[`Hokutoya`,`北斗屋. A guitar in the window. Somebody will be back for it.`],33:[`Tsubame`,`つばめ. A poster for a beach. It is two degrees outside.`]},ey=class{constructor(e,t){this.held={value:new rv},this.meshes=(e.kits[t]??[]).map(e=>{let t=new D;t.index=e.g.index,t.attributes={...e.g.attributes},t.setAttribute(`iPos`,new C(new Float32Array(4),4)),t.setAttribute(`iMix`,new C(new Float32Array([1,0,0,0]),4)),t.instanceCount=1;let n=new N(t,B(`precision highp float; uniform mat4 held;
`+si({inst:!0,baked:!1,extra:`p = (held*vec4(p, 1.)).xyz; nn = normalize(mat3(held)*nn);`}),e.group===`shop`?rr:oi,{boxMin:{value:e.g.userData.lo},boxSize:{value:e.g.userData.sz},held:this.held},{side:2}));return n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.visible=!1,n})}set visible(e){for(let t of this.meshes)t.visible=e}put(e){this.held.value.copy(e),this.visible=!0}},ty={vs:`${ci} ${ai} uniform mat4 projectionMatrix, viewMatrix; in vec3 position; in vec4 iA, iB; out vec2 q; flat out float s; out vec4 c; void main(){ float T = 1.9 + iB.y*1.5, t = fract(time/T + iB.x); q = position.xy; float big = iB.z; vec3 p = iA.xyz + vec3(sin(iB.x*40. + t*3.1)*.10*t + (fract(iB.x*7.3) - .5)*.9, t*(1.5 + iB.y*.9), cos(iB.x*31. + t*2.6)*.10*t + (fract(iB.x*3.7) - .5)*.9)*big; float d = distance(p, eye), r = big*(.16 + t*.52); vec4 v = viewMatrix*vec4(p, 1.); v.xy += q*r; vec3 L = probe(p, vec3(0., 1., 0.))*.55 + probe(p, normalize(p - eye))*.65 + vec3(.02); float a = smoothstep(0., .14, t)*pow(1. - t, 1.5)*.30*iA.w*smoothstep(.10, .38, d); s = iB.x*17. + time*.13; c = vec4(L*a, a*.55); gl_Position = projectionMatrix*v; if (iA.w < .01 || clipY > 0.) gl_Position = vec4(2.); }`,fs:`precision highp float; in vec2 q; flat in float s; in vec4 c; out vec4 o; float h(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(h(i), h(i + vec2(1,0)), f.x), mix(h(i + vec2(0,1)), h(i + vec2(1,1)), f.x), f.y); } void main(){ float r = max(0., 1. - dot(q, q)), k = n(q*1.7 + s)*.65 + n(q*4.1 - s*1.3)*.35; o = c*r*r*smoothstep(.22, .78, k)*1.6; }`},ny=class{constructor({world:e,scene:t,people:n,crowd:r,sound:a,me:o,ui:s}){Object.assign(this,{world:e,people:n,crowd:r,sound:a,me:o,ui:s}),this.group=new lt,t.add(this.group),this.prop=t=>{let n=new ey(e,`kit_`+t in e.kits?`kit_`+t:t);return this.group.add(...n.meshes),n};let c=n.chars,l=e=>c.map((t,n)=>e.test(t.p.name)?n:-1).filter(e=>e>=0),u=c.map((e,t)=>e.p.gender===`m`?t:-1).filter(e=>e>=0),d=c.map((e,t)=>t),f=l(/^Business_Male/),p=e=>({c:nv(d),clip:`idle`,from:`idle`,ft:0,mix:0,x:0,y:dv,z:0,yaw:0,t:K(),v:0,size:.95+K()*.06,coat:K()<.55?Math.floor(K()*10):-1,hat:K()<.12?Math.floor(K()*8):-1,scarf:K()<.2?Math.floor(K()*8):-1,hold:!1,open:0,tall:K(),sec:6,...e}),m=(e,t)=>(e.y=t-c[e.c].seat*e.size,e);this.guests=[];for(let e of[0,1,3,4,6]){let[t,n]=uv(e);this.guests.push(m(p({clip:`eat`,x:t,z:n,yaw:-Math.PI/2,sec:4.6+K()*1.6,eats:!0,coat:K()<.4?Math.floor(K()*10):-1,hat:-1}),.715))}let[h,g]=lv(sv,4.98,1.4),[_,v]=lv(sv,4.9,3.75);this.chefs=[p({c:nv(u),clip:`cook`,x:h,z:g,yaw:-Math.PI/2,coat:6,scarf:-1,hat:1,sec:5.4}),p({c:nv(f.length?f:u),clip:`cook`,x:_,z:v,yaw:-Math.PI/2,coat:6,scarf:-1,hat:1,sec:4.4})];let[y,b]=lv(cv,5.66,1.3);this.clerk=p({clip:`idle`,x:y,z:b,yaw:Math.PI/2,coat:-1,hat:-1}),this.spotsR=[[.8,2,`L`,1],[.8,3.2,`L`,1],[.8,4.7,`L`,1],[.8,5.9,`L`,1],[2.18,3.9,`L`,-1],[2.18,5.2,`L`,-1],[5.12,3.2,`R`,-1],[5.12,4.5,`R`,-1],[5.12,5.8,`R`,-1],[3.72,4.1,`R`,1],[3.72,5.4,`R`,1],[2.75,1.08,`T`,0]].map(([e,t,n,r])=>({x:e,y:t,s:n,yaw:r*Math.PI/2,a:null})),this.readers=Array.from({length:6},(e,t)=>{let n=this.spotsR[[0,2,4,6,8,11][t]],[r,i]=lv(cv,n.x,n.y),a=p({clip:`read`,x:r,z:i,yaw:n.yaw,sec:7+K()*3,spot:n,rest:6+K()*26,book:t%4,path:null,coat:Math.floor(K()*10)});return n.a=a,a}),this.diners=e.shops.chairs.filter((e,t)=>t*.6180339%1<.62).map(([e,t,n,r])=>m(p({clip:K()<.62?`eat`:K()<.5?`sit`:`sit_phone`,x:e,z:n,yaw:r,sec:4.6+K()*2.6,coat:K()<.35?Math.floor(K()*10):-1,hat:-1}),t+.1)),e.shops.staff.forEach(([t,n,r,i],a)=>{if(a*.7548776%1>.74)return;let o=e.shops.staff.findIndex(e=>e[3]===i&&Math.abs(e[0]-t)<6&&Math.sign(e[1]-45.4)===Math.sign(n-45.4))===a;this.diners.push(p({clip:o?`idle`:nv([`look`,`idle`,`phone`,`talk`,`look`]),x:t,z:n,yaw:o?(n>45.4?Math.PI:0)+(K()-.5)*.6:r,y:.1,sec:7+K()*4,coat:o?-1:Math.floor(K()*10),hat:o?-1:K()<.2?Math.floor(K()*8):-1}))});for(let e of[...this.guests,...this.diners])e.sits=!0;{let e=d.filter(e=>c[e].p.name!==`Female_Adult_15`);for(let t of[...this.guests,...this.diners])if(/^(eat|sit)/.test(t.clip)){let n=t.y+c[t.c].seat*t.size;e.bag?.length||(e.bag=e.slice().sort(()=>K()-.5)),t.c=e.bag.pop(),t.coat=-1,t.y=n-c[t.c].seat*t.size}}this.list=[...this.guests,...this.chefs,this.clerk,...this.readers],this.solid=[this.clerk,...this.readers];for(let e of[...this.solid,...this.chefs])e.deck=e.indoors=!0,e.br=NaN;this.sticks=this.guests.map(()=>this.prop(`sticks`)),this.lifts=this.guests.map(()=>this.prop(`lift`)),this.books=this.readers.map(e=>this.prop(`book_`+e.book)),this.mine={parts:Object.fromEntries([`noodles`,`top_c`,`top_e`,`top_n`,`top_m`,`top_x`,`sticks`,`lift`].map(e=>[e,this.prop(e)])),bowl:Object.fromEntries(mv.map(e=>[e.k,this.prop(`bowl_`+e.k)])),soup:Object.fromEntries(mv.map(e=>[e.k,this.prop(`soup_`+e.k)]))},this.cans=hv.map((e,t)=>this.prop(`can_`+t)),this.ticket=null,this.can=null;{let e=[[...lv(sv,5.86,.98),1.14,.34,.8],[...lv(sv,5.82,1.78),1.5,.4,1],[...lv(sv,5.82,2.38),1.58,.46,1],[...lv(sv,5.86,2.96),1.38,.3,.8],...[0,1,3,4,6].map(e=>[...lv(sv,3.17,1.98+.66*e),.9710000000000001,.13,.75]),[0,0,0,.13,0],[0,0,0,.07,0]],t=e.length*14,n=new Float32Array(t*4),r=new Float32Array(t*4);e.forEach(([e,t,i,a,o],s)=>{for(let c=0;c<14;c++){let l=(s*14+c)*4;n.set([e,i,t,o],l),r.set([K(),K(),a,0],l)}});let i=new D;i.setAttribute(`position`,new P(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),i.setIndex([0,1,2,0,2,3]),this.sa=new C(n,4).setUsage(A),i.setAttribute(`iA`,this.sa),i.setAttribute(`iB`,new C(r,4)),i.instanceCount=t,this.steamN=14,this.steamM=e.length-2;let a=this.steam=new N(i,B(ty.vs,ty.fs,{},{transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205}));a.frustumCulled=!1,a.matrixAutoUpdate=!1,a.renderOrder=8,this.group.add(a)}this.places(),this.m=new rv,this.q=new ct,this.e=new i,this.cafe=new pr(this,p,m),this.list.push(...this.cafe.list),this.spots.push(...this.cafe.spots),this.mart=new ti(this,p),this.list.push(...this.mart.list),this.spots.push(...this.mart.spots),this.solid.push(...this.mart.solid),this.rokka=new cr(this,p,m),this.list.push(...this.rokka.list),this.spots.push(...this.rokka.spots)}puff(e,t,n,r,i){let a=this.sa.array,o=(this.steamM+e)*this.steamN*4;if(a[o+3]!==i||a[o]!==t||a[o+1]!==n||a[o+2]!==r){for(let e=0;e<this.steamN;e++)a.set([t,n,r,i],o+e*4);this.sa.needsUpdate=!0}}places(){let{ui:e}=this,t=this.spots=[],n=(e,n,r,i,a,o)=>t.push([...lv(e,n,r),i,a,o]);n(sv,.75,1.05,.95,()=>this.ticket?`Change your meal ticket`:`Buy a meal ticket`,()=>e.menu(t=>{this.ticket=t,this.sound.clunk(),e.toast(`${mv.find(e=>e.k===t).n} ramen. Take a free stool at the counter.`,6)}));for(let e of pv)n(sv,2.1,1.98+.66*e,.85,()=>this.ticket?`Sit down and hand over your ticket`:`Sit at the counter`,()=>this.sit(e));let r=(t,r,i,a=.9)=>n(cv,t,r,a,`Read “${[`Night of the Nekomata`,`Straight to Ramen`,`Last Train Dash`][i]}”`,()=>e.read(i));r(2,1.95,0,1),r(3.8,1.95,1,.9),r(1.5,4.6,2,1),r(4.4,4.6,0,1),n(cv,3.4,6.5,.95,`Stroke the shop cat`,()=>{this.purr(),e.toast(nv([`Purrrr. She does not open her eyes.`,`One ear moves. That means yes.`,`She is very warm. You could stay here a while.`,`ゴロゴロ… She stretches one paw and goes back to sleep.`]),5)}),n(cv,4.55,1.35,.8,`Say hello to the clerk`,()=>{this.greet=2.2,this.clerk.f&&Object.assign(this.clerk.f,{say:2.6,see:3.5,warm:Math.max(.6,this.clerk.f.warm)}),e.toast(nv([`いらっしゃいませ！ Read as long as you like.`,`New today: “Night of the Nekomata”, volume one.`,`The cat is called Mata. She works nights.`]),6),this.sound.click()}),n(cv,3.7,-.75,1.15,`Try the capsule machine`,()=>{let t=this.sound;if(t.clunk(),t.c)for(let e=0;e<6;e++)t.hit(1500+e*120,4,.04,.12,`bandpass`,t.c.currentTime+e*.07);setTimeout(()=>e.toast(`Pop! Inside: ${nv(gv)}`,6),900)});for(let[n,r,i]of this.world.shops.units)_v[i]&&t.push([n,r,1.7,`Look in at ${_v[i][0]}`,()=>{this.sound.click(),e.toast(_v[i][1],6)}]);for(let[e,,n,r]of this.world.data.instances.kit_bins??[])t.push([e+Math.sin(r)*.8,n+Math.cos(r)*.8,1.6,()=>this.cafe.hand?`Throw the cup in the bin`:this.can&&this.can.t>1?`Throw the can in the bin`:this.mart.hand&&!this.mart.hand.empty&&this.mart.hand.left<=0?`Throw the ${this.mart.word(this.mart.hand)} in the bin`:null,()=>this.bin()]);for(let n of[`kit_vend0`,`kit_vend1`,`kit_vend2`])for(let[r,,i,a]of this.world.data.instances[n]??[])t.push([r+Math.sin(a)*.9,i+Math.cos(a)*.9,1.15,`Choose a hot drink`,()=>e.drinks(e=>this.buy(e))])}buy(e){this.sound.clunk(),this.ui.toast(`Clunk. ${hv[e][1]}, hot enough to warm both hands.`,5),setTimeout(()=>{if(this.drop(),this.cafe.drop(),this.can={i:e,sips:5,t:0,sip:0},this.sound.c){let e=this.sound;e.hit(5200,1.2,.16,.22,`highpass`,e.c.currentTime+.75),e.tone(2100,e.c.currentTime+.72,.05,.05,`square`)}},900)}drop(){this.cans.forEach(e=>{e.visible=!1}),this.can=null,this.mart?.stow(),this.puff(1,0,0,0,0)}sit(e){let{me:t}=this,[n,r]=uv(e);if(this.drop(),this.cafe.drop(),t.sit={k:e,t:0,x:n,z:r,bites:0,bite:0,gone:0,soup:this.ticket,served:0,drink:0},t.v.set(0,0),t.yaw=Math.PI/2,t.pitch=-.44,this.ticket=null,t.sit.soup?this.ui.toast(`はい、一丁！ Your ramen is on its way.`,5):this.ui.toast(`No ticket yet. The machine by the door sells them. W, A, S or D to stand up.`,6),t.sit.soup){let e=this.chefs[1];e.busy=3.4}}stand(){let{me:e}=this,t=e.sit;if(t){if(t.cafe)return this.cafe.stand();if(t.sky)return this.rokka.stand();this.hide(),e.sit=null,e.x=t.x+.62,e.z=t.z,e.yaw=Math.PI/2,e.pitch=0}}hide(){for(let e of[this.mine.parts,this.mine.bowl,this.mine.soup])for(let t in e)e[t].visible=!1;this.puff(0,0,0,0,0)}act(){let e=this.me.sit;if(e?.sky||this.me.scope||this.me.esc?.lift)return this.rokka.act();if(e?.cafe||!e&&this.cafe.hand)return this.cafe.act();if(e)return e.soup?e.served<1||e.bite>0||e.drink>0?null:e.bites<8?{n:e.bites?`Another mouthful`:`Eat. いただきます`,do:()=>{e.bite=.001}}:e.done?{n:`Stand up. ごちそうさま`,do:()=>{this.sound.click(),this.stand(),this.ui.toast(`まいど！ The cook bows. Mind your head on the way out.`,5)}}:{n:`Drink the soup`,do:()=>{e.drink=.001}}:{n:`Stand up`,do:()=>this.stand()};let t=this.can;return t&&t.t>1?t.sip>0||t.out?null:{n:t.sips>1?`Take a sip of ${hv[t.i][1].toLowerCase()}`:`Finish the last sip`,do:()=>{t.sip=.001}}:e||t?null:this.mart.act()}away(){let e=this.can;return this.cafe.hand?this.cafe.away():e&&e.t>1&&!e.sip&&!e.out?{n:`Put the can away`,do:()=>{e.out=.001,this.sound.click()}}:e||this.me.scope||this.me.sit&&!this.me.sit.sky?null:this.mart.away()}bin(e){let t=this.can;if(this.cafe.hand)this.cafe.drop();else if(t)this.cans.forEach(e=>{e.visible=!1}),this.can=null;else if(!this.mart.bin())return;this.puff(1,0,0,0,0),this.sound.clunk(),this.ui.toast(e?`Bottles left, paper right. Yoru Mart thanks you.`:`A real street bin. You do not see many of those in Tokyo.`,5)}slurp(e=1){let t=this.sound;if(!t.c)return;let n=t.c.currentTime;for(let r=0;r<9;r++)t.hit(700+r*170+K()*260,3.2,.085,.16*e,`bandpass`,n+r*.055)}purr(){let e=this.sound;if(!e.c)return;let t=e.c.currentTime;for(let n=0;n<46;n++)e.hit(n%23<12?95:130,1.5,.05,.55,`lowpass`,t+n*.052);e.tone(620,t+.1,.28,.035,`triangle`,480)}where(){let{me:e}=this;return(this.cafe.where()??this.mart.where()??this.rokka.where())||(e.deck||e.z<48.65||e.z>56.2?null:e.x>-31.3&&e.x<-24.8?`ramen`:e.x>-39.5&&e.x<-33.4?`manga`:null)}pose(e,t,n){let{me:r}=this,i=r.sit;if(i.cafe)return this.cafe.pose(e,t,n);if(i.sky)return this.rokka.pose(e,t,n);if(i.t+=t,i.t>1&&[`KeyW`,`KeyA`,`KeyS`,`KeyD`].some(e=>n.has(e)))return this.stand(),!1;let a=r.yaw-Math.PI/2;r.yaw=Math.PI/2+Math.max(-1.7,Math.min(1.7,Math.atan2(Math.sin(a),Math.cos(a)))),r.pitch=Math.max(-1.05,Math.min(.9,r.pitch));let o=i.bite>0?Math.sin(Math.min(1,i.bite)*Math.PI):0;return e.position.set(i.x-.1-o*.09,1.365-o*.045,i.z),e.rotation.set(r.pitch,r.yaw,0),r.x=i.x,r.z=i.z,r.y=dv,!0}update(e,t,n){let{me:r}=this,i=t.position,a=Math.hypot(i.x+32,i.z-50)<60,o=_0.time.value;this.cafe.update(e,t,n),this.mart.update(e,t,n),this.rokka.update(e,t),this.steam.visible=a||this.cafe.near||this.mart.near||this.rokka.near<40;let s=this.people.chars;this.greet=Math.max(0,(this.greet??0)-e);for(let t of[...this.guests,...this.diners,...this.chefs])t.t+=e/t.sec;this.clerk.t+=e/6;{let t=this.where()===`manga`?Math.atan2(r.x-this.clerk.x,r.z-this.clerk.z):Math.PI/2,n=Math.atan2(Math.sin(t-this.clerk.yaw),Math.cos(t-this.clerk.yaw));this.clerk.yaw+=Math.max(-e*1.2,Math.min(e*1.2,n))}let c=this.chefs[1];if(c.busy>0){c.busy-=e;let t=c.busy>.1&&c.busy<1.7?Math.PI/2:-Math.PI/2,n=Math.atan2(Math.sin(t-c.yaw),Math.cos(t-c.yaw));c.yaw+=Math.max(-e*4,Math.min(e*4,n))}else Math.abs(c.yaw+Math.PI/2)>.02&&(c.yaw+=(-Math.PI/2-c.yaw)*Math.min(1,e*3));this.walkers(e);let l=(e,t,n,r=0)=>{let i=Math.cos(t.yaw),a=Math.sin(t.yaw),o=t.size;return e.makeRotationY(t.yaw).scale(new iv(o,o,o)).setPosition(t.x+(i*n[0]+a*n[2])*o,t.y+n[1]*o+r,t.z+(i*n[2]-a*n[0])*o)},u=this.m;this.guests.forEach((e,t)=>{let n=s[e.c].p.track.eat,r=(e.t%1+1)%1,i=r*n.length,o=Math.floor(i),c=a&&n[o],d=n[(o+1)%n.length];if(!c){this.sticks[t].visible=this.lifts[t].visible=!1;return}let f=t=>new iv().setFromMatrixPosition(l(u,e,[0,1,2].map(e=>ov(c[t+e],d[t+e],i-o)))),p=f(0),m=f(3);this.sticks[t].put(u.compose(p,this.q.setFromUnitVectors(ev,m.clone().sub(p).normalize()),tv)),r>.19&&r<.6?this.lifts[t].put(u.makeScale(1,Math.max(.05,r>.43?1-av((r-.43)/.16)*.93:av((r-.19)/.07)),1).setPosition(m.x,m.y+.006,m.z)):this.lifts[t].visible=!1}),this.readers.forEach((e,t)=>{let n=s[e.c].p.track.read;!a||e.clip!==`read`||e.mix>.5?this.books[t].visible=!1:this.books[t].put(l(u,e,n[Math.floor((e.t%1+1)%1*n.length)]))}),this.meal(e,t),this.drink(e,t,n);let d=this.where();if(d!==this.was){if(d===`ramen`&&(this.ui.toast(`いらっしゃい！ Welcome to Tsukito.`,4),this.chefs[1].busy=1.8,this.chefs[1].f&&Object.assign(this.chefs[1].f,{say:1.5,see:1.8})),d===`manga`){let e=this.sound;if(e.c){let t=e.c.currentTime;[784,659,880,659].forEach((n,r)=>e.tone(n,t+r*.17,.5,.05,`sine`))}this.ui.toast(`いらっしゃいませ。 Books are for reading. So is the bench.`,5),this.clerk.f&&Object.assign(this.clerk.f,{say:1.6,see:2.4,warm:Math.max(.6,this.clerk.f.warm)})}this.was=d}{let t=this.sound;if(t.c){this.fry??=t.loop(3800,.5,0,`bandpass`),this.boil??=t.loop(260,1.4,0,`lowpass`);let n=Math.hypot(i.x+30.6,i.z-50.4),r=d===`ramen`?1:Math.max(0,1-n/13)*.4;if(this.fry.setTargetAtTime(r*.013*(1+.4*Math.sin(o*.7)),t.c.currentTime,.3),this.boil.setTargetAtTime(r*.1,t.c.currentTime,.3),r>.3&&(this.nextS=(this.nextS??2)-e)<0){if(this.nextS=1.6+K()*3.4,K()<.6)this.slurp(.16+K()*.12);else{let e=t.c.currentTime;t.tone(2400+K()*900,e,.1,.012*r,`triangle`)}}}}}walkers(e){for(let t of this.readers){if(t.mix>0&&(t.mix=Math.max(0,t.mix-e*3.2)),!t.path){t.t+=e/t.sec,t.v=0,t.px=t.x,t.pz=t.z;let n=Math.atan2(Math.sin(t.spot.yaw-t.yaw),Math.cos(t.spot.yaw-t.yaw));if(t.yaw+=Math.max(-e*2.4,Math.min(e*2.4,n)),Math.abs(n)<.1&&t.clip!==`read`&&(this.crowd.play(t,`read`),t.t=K()*.5),(t.rest-=e)>0)continue;let r=this.spotsR.filter(e=>!e.a&&Math.hypot(lv(cv,e.x,e.y)[0]-this.me.x,lv(cv,e.x,e.y)[1]-this.me.z)>1.1);if(!r.length||this.readers.some(e=>e.path)){t.rest=3;continue}let i=nv(r),a={L:1.5,R:4.42},o=t.spot,s=[];o.s!==`T`&&s.push([a[o.s],o.y]),o.s!==i.s&&(s.push([o.s===`T`?a[i.s===`T`?`L`:i.s]:a[o.s],2.84]),o.s===`T`?s.splice(0,s.length,[1.5,1.08],...i.s===`R`?[[1.5,2.84],[4.42,2.84]]:[]):i.s===`T`?s.push([1.5,2.84],[1.5,1.08]):s.push([a[i.s],2.84])),i.s!==`T`&&s.push([a[i.s],i.y]),s.push([i.x,i.y]),t.path=s.map(([e,t])=>lv(cv,e,t)),o.a=null,i.a=t,t.spot=i,t.v=0;continue}let[n,r]=t.path[0],i=n-t.x,a=r-t.z,o=Math.hypot(i,a);if(o<.1){t.path.shift(),t.path.length||(t.path=null,t.rest=14+K()*30,this.crowd.play(t,`idle`));continue}let s=Math.atan2(Math.sin(Math.atan2(i,a)-t.yaw),Math.cos(Math.atan2(i,a)-t.yaw));t.yaw+=Math.max(-e*3,Math.min(e*3,s));let c=Math.hypot(t.x+i/o*.5-this.me.x,t.z+a/o*.5-this.me.z)<.55;if(t.v+=((Math.abs(s)>.5||c?0:.82)-t.v)*Math.min(1,e*5),t.v>.06){let n=Math.min(o,t.v*e);t.x+=i/o*n,t.z+=a/o*n,this.crowd.stride(t,t.v,this.people.chars[t.c])}else t.clip!==`idle`&&this.crowd.play(t,`idle`)}let t=this.readers.filter(e=>e.path);if(t.length){this.crowd.steps.call({a:t},e,this.people.chars);for(let e of t)e.y=dv}}meal(e,t){let n=this.me.sit,r=this.mine.parts;if(!n?.soup||n.t<3.6)return;if(n.served=Math.min(1,n.served+e/1.1),n.served>=1&&!n.told){n.told=1;let e=this.sound;e.c&&(e.hit(420,2,.1,.35),e.tone(1500,e.c.currentTime,.08,.03,`triangle`)),this.ui.toast(`お待ちどうさま！ Here you go, careful, it is hot.`,5)}let[i,a]=lv(sv,3.6,0),o=av(n.served),s=ov(i,sv[0]-3.13,o),c=ov(1.18,fv,av(n.served*1.15-.1))+Math.sin(o*Math.PI)*.05,l=n.z,u=s,d=c,f=0;if(n.drink>0){let r=n.drink;n.drink+=e/4.2;let i=av(Math.min(1,n.drink/.22))*(1-av((n.drink-.74)/.26));u=ov(s,t.position.x-.185,i),d=ov(c,t.position.y-.165,i),f=i*(.34+av((n.drink-.25)/.45)*.62),r<.3&&n.drink>=.3&&this.slurp(.8),r<.5&&n.drink>=.5&&this.slurp(.6),n.gone=Math.max(n.gone,av((n.drink-.28)/.4)),n.drink>=1&&(n.drink=0,n.done=1,n.gone=1,this.ui.toast(`ぷはぁ。 Not a drop left.`,5))}let p=new rv().makeRotationZ(+-f).multiply(new rv().makeRotationY(Math.PI/2)).setPosition(u,d,l),m=(e,t=[1,1,1],n=[0,0,0])=>e.put(p.clone().multiply(new rv().makeTranslation(...n)).multiply(new rv().makeScale(...t)));m(this.mine.bowl[n.soup]);let h=-.01*n.bites/8-n.gone*.034;n.gone<.97?m(this.mine.soup[n.soup],[1-n.gone*.5,1,1-n.gone*.5],[0,h,0]):this.mine.soup[n.soup].visible=!1;let g=n.bites+ +(n.bite>.3),_=1-g/8;_>.02?m(r.noodles,[.55+_*.45,.6+.4*_,.55+_*.45],[0,h+(1-_)*.018,0]):r.noodles.visible=!1;let v={top_n:1,top_e:3,top_c:5,top_m:6,top_x:9};for(let e in v)g<v[e]&&n.gone<.5?m(r[e],void 0,[0,h,0]):r[e].visible=!1;this.puff(0,u,d+.07,l,n.served>.9&&n.gone<.6?f>.2?.3:.9-n.bites*.05:0);let y=new iv(s+.075,c+.115,l-.155),b=n.bite;n.bite>0&&(n.bite+=e/2.7,b<.56&&n.bite>=.56&&this.slurp(1),n.bite>=1&&(n.bite=0,n.bites++,n.bites===8&&this.ui.toast(`Only the soup is left.`,4)));let x=n.bite,S=t.position,C=new iv(S.x-.175,S.y-.15,S.z-.012),w=new iv(s+.008,c+.07,l-.01),T=y.clone();x>0&&(x<.2?T.lerp(w,av(x/.2)):x<.32?T.copy(w).add(new iv(Math.sin(x*90)*.004,0,0)):x<.52?T.copy(w).lerp(C,av((x-.32)/.2)):x<.74?T.copy(C):T.copy(C).lerp(y,av((x-.74)/.26)));let E=n.bites>=8&&!x,D=x?new iv(-.42,-.8,.42):new iv(-.3,-.92,.22);if(D.normalize(),E||f>.02||n.done?(this.q.setFromUnitVectors(ev,new iv(-.12,-.02,.99).normalize()),r.sticks.put(new rv().compose(new iv(sv[0]-2.98-.02,.909,l-.03),this.q,new iv(1,1,1)))):(this.q.setFromUnitVectors(ev,D),r.sticks.put(new rv().compose(T.clone().addScaledVector(D,-.158),this.q,new iv(1,1,1)))),x>.28&&x<.74){let e=x<.34?av((x-.28)/.06):x>.54?1-av((x-.54)/.19)*.93:1;r.lift.put(new rv().makeScale(1.15,Math.max(.05,e*1.15),1.15).setPosition(T.x,T.y+.006,T.z))}else r.lift.visible=!1}drink(e,t,n){let r=this.can;if(!r)return;if(r.t+=e,this.me.fly||this.me.ride||n||this.me.sit){this.cans[r.i].visible=!1,this.puff(1,0,0,0,0);return}let i=0;if(r.sip>0){let t=r.sip;if(r.sip+=e/2.3,i=av(r.sip/.28)*(1-av((r.sip-.68)/.32)),t<.36&&r.sip>=.36&&this.slurp(.5),r.sip>=1&&(r.sip=0,--r.sips<=0)){this.drop(),this.ui.toast(`Empty, and your hands are warm. Into the bin it goes.`,4),this.sound.clunk();return}}if(r.out>0&&(r.out+=e/.5)>=1){this.drop(),this.sound.clunk(),this.ui.toast(`Into your coat pocket. Still a little warm.`,4);return}let a=av(Math.min(1,r.t/.8))*(1-av(r.out??0)),o=Math.sin(this.me.bob*Math.PI*2)*.004,s=t.aspect<1?.062:.125,c=new rv().makeTranslation(ov(s,.004,i),ov(-.42,-.158,a)+o+i*.058,-.3+i*.115).multiply(new rv().makeRotationFromEuler(this.e.set(.16+i*.95,1.35+r.i,-.1*(1-i)))).multiply(new rv().makeTranslation(0,-.035,0)),l=t.matrixWorld.clone().multiply(c);this.cans[r.i].put(l);let u=new iv(0,.11,0).applyMatrix4(l);this.puff(1,u.x,u.y,u.z,i>.3?0:.55)}},ry=`precision highp float; in vec3 position; out vec2 v; void main(){ v = position.xy*.5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,iy=`precision highp float; precision highp samplerCube; in vec2 v; out vec4 o; uniform samplerCube t; uniform float rough, size;
float vdc(uint b){ b = (b << 16u) | (b >> 16u); b = ((b & 0x55555555u) << 1u) | ((b & 0xAAAAAAAAu) >> 1u); b = ((b & 0x33333333u) << 2u) | ((b & 0xCCCCCCCCu) >> 2u); b = ((b & 0x0F0F0F0Fu) << 4u) | ((b & 0xF0F0F0F0u) >> 4u); b = ((b & 0x00FF00FFu) << 8u) | ((b & 0xFF00FF00u) >> 8u); return float(b)*2.3283064365386963e-10; }
void main(){ float ph = (v.x - .5)*6.2831853, th = v.y*3.14159265; vec3 N = vec3(cos(ph)*sin(th), cos(th), sin(ph)*sin(th)); vec3 up = abs(N.y) < .98 ? vec3(0., 1., 0.) : vec3(1., 0., 0.), X = normalize(cross(up, N)), Y = cross(N, X); vec3 s = vec3(0.); float w = 0., a = max(rough*rough, .0016); const int K = 56;
  for (int i = 0; i < K; i++) { vec2 e = vec2((float(i) + .5)/float(K), vdc(uint(i))); float c = sqrt((1. - e.x)/(1. + (a*a - 1.)*e.x)), sn = sqrt(1. - c*c), f = 6.2831853*e.y; vec3 H = X*cos(f)*sn + Y*sin(f)*sn + N*c, L = 2.*dot(N, H)*H - N; float nl = dot(N, L); if (nl <= 0.) continue; float d = (c*c*(a*a - 1.) + 1.), D = a*a/(3.14159*d*d), om = 1./(float(K)*D*.25 + 1e-5), px = 12.566/(6.*size*size); s += min(textureLod(t, L, clamp(.5*log2(om/px) + .6, 0., 7.)).rgb, vec3(10.))*nl; w += nl; } o = vec4(s/max(w, 1e-4), 1.); }`,ay=6,oy=class{constructor(e,{size:n=512,width:r=1024}={}){this.r=e,this.size=n,this.cube=new pi(n,{type:x,generateMipmaps:!1,minFilter:te,magFilter:y}),this.cam=new nt(.12,900,this.cube),this.cam.coordinateSystem=e.coordinateSystem,this.cam.updateCoordinateSystem();let i=()=>{let e=new ne(r,r/2,ay,{type:x,depthBuffer:!1,minFilter:y,magFilter:y});return e.texture.wrapS=v,e};this.t=[i(),i()],this.now=0,this.step=-1,this.fade=1,this.age=0,this.at=[new F,new F];let a=new en;a.setAttribute(`position`,new P(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.m=new j({glslVersion:t,vertexShader:ry,fragmentShader:iy,uniforms:{t:{value:this.cube.texture},rough:{value:0},size:{value:n}},depthTest:!1,depthWrite:!1});let o=new N(a,this.m);o.frustumCulled=!1,this.s=new et,this.s.add(o),this.o=new k,this.publish()}pace({far:e,age:t,rest:n}){this.far=e,this.old=t,this.rest=n}resize(e){this.size=e,this.cube.setSize(e,e);for(let t of this.t)t.setSize(e*2,e,ay);this.m.uniforms.size.value=e,this.step=-1}publish(){V.envA.value=this.t[this.now].texture,V.envB.value=this.t[1-this.now].texture,V.envPA.value.copy(this.at[this.now]),V.envPB.value.copy(this.at[1-this.now])}face(e,t,n){let r=this.at[1-this.now],i=this.r,a=V.eye.value.clone(),o=V.res.value.clone(),s=V.mirrorOn.value;n.before(r),this.cam.position.copy(r),this.cam.updateMatrixWorld(!0),V.eye.value.copy(r),V.res.value.set(this.size,this.size),V.mirrorOn.value=0,this.cube.texture.generateMipmaps=t===5,i.setRenderTarget(this.cube,t),i.clear(),i.render(e,this.cam.children[t]),i.setRenderTarget(null),V.eye.value.copy(a),V.res.value.copy(o),V.mirrorOn.value=s,n.after()}layer(e,t=0,n=1){let r=this.t[1-this.now],i=r.width/n;this.m.uniforms.rough.value=Math.max(.03,(e/5)**1.5),r.scissorTest=n>1,r.scissor.set(i*t,0,i,r.height),this.r.setRenderTarget(r,e),this.r.render(this.s,this.o),r.scissorTest=!1,this.r.setRenderTarget(null)}swap(){this.now=1-this.now,this.fade=0,this.age=0,this.publish()}all(e,t,n){this.at[1-this.now].copy(t);for(let t=0;t<6;t++)this.face(e,t,n);for(let e=0;e<ay;e++)this.layer(e);this.swap(),this.fade=1,V.envMix.value=0}update(e,t,n,r){if(this.age+=e,this.fade<1)this.fade=Math.min(1,this.fade+e/.45),V.envMix.value=1-this.fade;else if(V.envMix.value=0,this.step<0){let e=this.at[this.now].distanceTo(n);(e>(this.far??2.2)||this.age>(this.old??9))&&(this.at[1-this.now].copy(n),this.step=0,e>25&&(this.all(t,n,r),this.step=-1))}else(this.tick=(this.tick??0)+1)%(this.rest??1)||(this.step<6?this.face(t,this.step,r):this.layer(this.step-6>>1,this.step-6&1,2),++this.step===18&&(this.step=-1,this.swap()))}},sy=2600,cy=class{constructor(e){this.group=new lt;let t=new D;t.setAttribute(`position`,new P(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),t.setIndex([0,2,1,0,3,2]);let n=()=>new C(new Float32Array(sy*4),4).setUsage(A);this.a=n(),this.b=n(),t.setAttribute(`iA`,this.a),t.setAttribute(`iB`,this.b),this.g=t,this.m=new N(t,B(`${ci} uniform mat4 projectionMatrix, viewMatrix; in vec3 position; in vec4 iA, iB; out vec2 q; flat out vec2 k; void main(){ q = position.xy; k = vec2(iB.z, iB.w); float back = iB.w < .5 ? iB.x*.5 : iB.w < 1.5 ? .10 : iB.x*.5; vec3 p = vec3(position.x*iB.y, 0., position.y*iB.x - back); if (iB.w > .5 && iB.w < 1.5) p.x *= .62 + .75*position.y; float c = cos(iA.w), s = sin(iA.w); vec3 w = vec3(c*p.x + s*p.z, .006, c*p.z - s*p.x) + iA.xyz; gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.); gl_Position.z -= .16*.012; }`,`precision highp float; in vec2 q; flat in vec2 k; out vec4 o; void main(){ float a; if (k.y < .5) { vec2 p = vec2(q.x, q.y*2. - 1.); a = pow(max(0., 1. - dot(p, p)), 1.4); } else if (k.y < 1.5) { a = smoothstep(1., .35, abs(q.x))*smoothstep(0., .04, q.y)*pow(max(0., 1. - q.y), .9)*(.75 + .25*smoothstep(.3, .0, q.y)); } else { vec2 p = abs(vec2(q.x, q.y*2. - 1.)); a = smoothstep(1., .74, p.x)*smoothstep(1., .90, p.y); } o = vec4(0., 0., 0., clamp(a*k.x, 0., .92)); }`,{},{transparent:!0,depthWrite:!1,blending:5,blendSrc:200,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201})),this.m.frustumCulled=!1,this.m.renderOrder=2.5,this.m.matrixAutoUpdate=!1,this.group.add(this.m);let r=[];for(let[t,,n,i]of e.data.instances.kit_lamp_road)r.push([t+Math.sin(i)*2.4,n+Math.cos(i)*2.4,9,1]);for(let[t,,n]of e.data.instances.kit_lamp_classic)r.push([t,n,4.9,.42]);this.L=r,this.cell=new Map;let i=new D;i.setAttribute(`position`,new P(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),i.setIndex([0,1,2,0,2,3]),this.c=new C(new Float32Array(240),4).setUsage(A),i.setAttribute(`iC`,this.c),i.instanceCount=0,this.h=i,this.M=60,this.breath=new N(i,B(`${ci} ${ai} uniform mat4 projectionMatrix, viewMatrix; in vec3 position; in vec4 iC; out vec2 q; out vec3 l; out float a; void main(){ q = position.xy; float t = iC.w; vec4 v = viewMatrix*vec4(iC.xyz, 1.); v.xy += position.xy*(.03 + .15*sqrt(t)); l = probe(iC.xyz, vec3(0., 1., 0.)) + probe(iC.xyz, normalize(eye - iC.xyz)); a = smoothstep(0., .12, t)*pow(1. - t, 1.6)*.17*smoothstep(.25, .8, -v.z); gl_Position = projectionMatrix*v; }`,`precision highp float; in vec2 q; in vec3 l; in float a; out vec4 o; void main(){ float d = max(0., 1. - dot(q, q)); float k = d*d*a; o = vec4(l*.55*k, k); }`,{},{transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205})),this.breath.frustumCulled=!1,this.breath.renderOrder=7,this.breath.matrixAutoUpdate=!1,this.group.add(this.breath)}near(e,t){let n=Math.floor(e/3)*1e3+Math.floor(t/3),r=this.cell.get(n);if(!r){let i=(Math.floor(e/3)+.5)*3,a=(Math.floor(t/3)+.5)*3;r=this.L.map(e=>[e,e[3]*e[2]/((e[0]-i)**2+(e[1]-a)**2+e[2]**2)**1.5]).sort((e,t)=>t[1]-e[1]).slice(0,3);let o=r.reduce((e,t)=>e+t[1],.004);r=r.map(([e,t])=>[e,t/o]),this.cell.set(n,r)}return r}update(e,t,n,r,i){let a=0,o=0,s=this.a.array,c=this.b.array,l=(e,t,n,r,i,o,l,u)=>{if(a>=sy||l<.03)return;let d=a++*4;s[d]=e,s[d+1]=t,s[d+2]=n,s[d+3]=r,c[d]=i,c[d+1]=o,c[d+2]=l,c[d+3]=u},u=(e,t,n,i)=>{for(let a of r)if(a.normal.x*e+a.normal.y*t+a.normal.z*n+a.constant<-i)return!1;return!0};for(let t of e){let e=Math.hypot(t.x-n.x,t.y-n.y,t.z-n.z);if(e>60||!u(t.x,t.y,t.z,3))continue;let r=Math.min(1,(60-e)/15);if(l(t.x,t.y,t.z,t.yaw,.8,.33,.62*r,0),e<34&&!t.deck)for(let[e,n]of this.near(t.x,t.z)){let i=t.x-e[0],a=t.z-e[1],o=Math.min(5.5,1.72*Math.hypot(i,a)/(e[2]-1.72));o>.3&&l(t.x,t.y,t.z,Math.atan2(i,a),o,.26,n*.62*r,1)}if(e<13&&o<this.M){t.br??=Math.random()*3;let e=(i+t.br)%3.1/1.5;if(e<1){let n=Math.sin(t.yaw),r=Math.cos(t.yaw),i=.11+.3*Math.sqrt(e),a=o++;this.c.setXYZW(a,t.x+n*i,t.y+t.size*1.53+e*.13,t.z+r*i,e)}}}for(let e of t.lanes)for(let t of e.cars)Math.hypot(t.x-n.x,t.z-n.z)<130&&u(t.x,0,t.z,7)&&l(t.x,0,t.z,t.yaw,t.L+.35,t.L>8?1.42:1.08,.86,2);this.g.instanceCount=a,this.h.instanceCount=o;for(let[e,t]of[[this.a,a],[this.b,a],[this.c,o]])e.clearUpdateRanges(),e.addUpdateRange(0,t*4),e.needsUpdate=!0}},ly=15e3,uy=9,q=Math.random,dy=7.2,fy=class e{constructor(){this.group=new lt;let e=new D,t=[],n=[];for(let e=0;e<=uy;e++)t.push(e/uy,-1,0,e/uy,1,0);for(let e=0;e<uy;e++){let t=e*2;n.push(t,t+1,t+2,t+1,t+3,t+2)}e.setAttribute(`position`,new P(new Float32Array(t),3)),e.setIndex(n),this.at={};for(let t of[`aO`,`aV`,`aC`,`aD`])this.at[t]=new C(new Float32Array(ly*4),4).setUsage(A),e.setAttribute(t,this.at[t]);this.at.aO.array.fill(-1e6),this.i=0,this.m=new N(e,B(`${ci} uniform mat4 projectionMatrix, viewMatrix; in vec3 position; in vec4 aO, aV, aC, aD; out vec3 c; out float s;
      vec3 at(float a, float k){ float e = (1. - exp(-k*a))/k; return aO.xyz + aV.xyz*e + vec3(1.6*(a - e), -${dy.toFixed(1)}*(a - e)/k, 0.); }
      float h(float n){ return fract(sin(n*12.9898)*43758.5453); }
      void main(){ float age = time - aO.w, life = aV.w, kind = aD.w; if (age < 0. || age > life) { gl_Position = vec4(2., 2., 2., 1.); c = vec3(0.); s = 0.; return; } float k = aD.y, tail = aD.x, u = age/life, a = max(0., age - position.x*tail*min(1., age*2.5 + .15)), id = float(gl_InstanceID); vec3 p = at(a, k), q = at(max(0., a - .03), k); vec4 cp = projectionMatrix*viewMatrix*vec4(p, 1.), cq = projectionMatrix*viewMatrix*vec4(q, 1.); vec2 d = (cp.xy/cp.w - cq.xy/cq.w)*res; float l = length(d); d = l > 1e-3 ? d/l : vec2(0., 1.); float px = max(1.25, aD.z*res.y/cp.w*(1. - .72*position.x)); s = position.y; cp.xy += vec2(-d.y, d.x)*position.y*px/res*2.*cp.w; gl_Position = cp;
        float f = kind < .5 ? pow(1. - u, 1.25) : kind < 1.5 ? smoothstep(1., .55, u) : kind < 2.5 ? pow(1. - u, .7) : 1. - u*.4; float tw = h(id + floor(time*26.)*.37); if (kind > .5 && kind < 1.5) f *= mix(1., step(.55, tw)*2.4, smoothstep(.45, .8, u)); if (kind > 2.5) f *= .75 + .5*tw;
        vec3 c1 = aC.rgb*(.82 + .36*h(id*1.7)), hot = vec3(1., .93, .80); vec3 col = mix(hot, c1, smoothstep(.02, .16, u)); if (kind > 1.5 && kind < 2.5) col = mix(vec3(1., .72, .34), vec3(1., .38, .10), smoothstep(.3, 1., u)); float near = clamp(cp.w/170., .30, 1.); c = col*f*aC.w*pow(1. - position.x, 1.7)*(1.5 - .5*u)*mix(.28, 1., smoothstep(.0, .75, age))*near; }`,`precision highp float; in vec3 c; in float s; out vec4 o; void main(){ float k = max(0., 1. - s*s); o = vec4(min(c, vec3(22.))*k*k, 0.); }`,{},{transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:201})),this.m.frustumCulled=!1,this.m.renderOrder=8,this.m.matrixAutoUpdate=!1,this.group.add(this.m);let r=new D;r.setAttribute(`position`,new P(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),r.setIndex([0,1,2,0,2,3]),this.sm={};for(let e of[`aO`,`aC`])this.sm[e]=new C(new Float32Array(680),4).setUsage(A),r.setAttribute(e,this.sm[e]);this.sm.aO.array.fill(-1e6),this.M=170,this.j=0,this.puff=new N(r,B(`${ci} uniform mat4 projectionMatrix, viewMatrix; in vec3 position; in vec4 aO, aC; out vec2 q; out vec3 c; out float a, id; void main(){ float t = time - aO.w; q = position.xy; id = float(gl_InstanceID); bool fl = aC.w < 0.; float L = fl ? .55 : 13.; if (t < 0. || t > L) { gl_Position = vec4(2.); return; } float u = t/L; vec4 v = viewMatrix*vec4(aO.xyz + vec3(1.6*t + gust.z*t*.6, -.35*t, gust.w*t*.6), 1.); v.xy += position.xy*(fl ? 62. : abs(aC.w)*(.55 + .9*sqrt(u))); if (fl) { a = 0.; c = aC.rgb*pow(1. - u, 2.5)*.22; } else { a = .15*smoothstep(0., .05, u)*pow(1. - u, 1.6); c = (vec3(.040, .034, .037) + aC.rgb*(exp(-t*1.5)*.60) + flash*1.1)*a; } gl_Position = projectionMatrix*v; }`,`precision highp float; in vec2 q; in vec3 c; in float a, id; out vec4 o; float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7)))*43758.5453); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(h(i), h(i + vec2(1,0)), f.x), mix(h(i + vec2(0,1)), h(i + vec2(1,1)), f.x), f.y); } void main(){ float r = dot(q, q); if (r > 1.) discard; float k = (1. - r)*(1. - r); if (a > 0.) k *= .25 + 1.5*smoothstep(.3, .8, n(q*2.6 + id*7.) *.65 + n(q*6. + id*3.)*.35); o = vec4(c*k, a*k); }`,{},{transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205})),this.puff.frustumCulled=!1,this.puff.renderOrder=7.5,this.puff.matrixAutoUpdate=!1,this.group.add(this.puff),this.group.visible=!1,this.q=[],this.end=-1,this.lit=[]}star(e,t,n,r,i,a,o,s,c,l,u,d,f,p){let m=this.i=(this.i+1)%ly;this.at.aO.setXYZW(m,t,n,r,e),this.at.aV.setXYZW(m,i,a,o,s),this.at.aC.setXYZW(m,c.r,c.g,c.b,l),this.at.aD.setXYZW(m,u,d,f,p),this.dirty=!0,this.end=Math.max(this.end,e+s)}smoke(e,t,n,r,i,a){let o=this.j=(this.j+1)%this.M;this.sm.aO.setXYZW(o,t,n,r,e),this.sm.aC.setXYZW(o,i.r,i.g,i.b,a),this.sd=!0,this.end=Math.max(this.end,e+13)}static dir(e,t){let n=1-2*(e+.5)/t,r=Math.sqrt(1-n*n),i=e*2.39996+q()*.22;return[Math.cos(i)*r,n+(q()-.5)*.05,Math.sin(i)*r]}colour(e,t=.95,n=.55){return new dn().setHSL((e%1+1)%1,t,n)}burst(t,n,r,i,a=1,o){o??=[`peony`,`peony`,`chrys`,`chrys`,`willow`,`ring`,`palm`,`many`,`double`][Math.floor(q()*9)];let s=[0,.03,.09,.13,.33,.48,.58,.78,.9][Math.floor(q()*9)],c=this.colour(s),l=this.colour(s+.33+q()*.3),u=new dn(`#ffb24a`),d=(o,s,c,l,u,d,f,p,m)=>{for(let h=0;h<o;h++){let g=e.dir(h,o),_=s*a*(.96+q()*.08);this.star(t,n,r,i,g[0]*_,g[1]*_,g[2]*_,c*(.86+q()*.26),l,u,d,f,p*a,m)}},f=c;if(o===`peony`)d(190,62,2.5,c,5.5,.16,1.75,.3,0),d(70,30,2.1,l,5.5,.12,1.75,.26,0);else if(o===`double`)d(170,66,2.6,c,5.2,.24,1.75,.28,0),d(110,44,2.4,l,5.2,.16,1.75,.26,0),d(40,20,2,new dn(`#ffffff`),5,.1,1.75,.26,1);else if(o===`chrys`)d(210,64,3.1,c,4.6,.95,1.6,.25,1);else if(o===`willow`)d(170,50,5.4,u,3.6,1.9,1.15,.22,2),f=u;else if(o===`palm`){for(let e=0;e<26;e++){let o=e*.2417*6.283,s=.35+q()*.5,c=58*a;for(let e=0;e<3;e++)this.star(t+e*.03,n,r,i,Math.cos(o)*Math.cos(s)*c+q()*2,Math.sin(s)*c+q()*2,Math.sin(o)*Math.cos(s)*c+q()*2,3.9,u,4.2,1.5,1.35,.42*a,2)}d(40,20,1.8,c,5,.1,1.8,.26,0),f=u}else if(o===`ring`){let e=q()*6.28,o=.5+q()*.8;for(let s=0;s<90;s++){let l=s/90*6.283,u=Math.cos(l),d=Math.sin(l),f=60*a;this.star(t,n,r,i,(u*Math.cos(e)-d*Math.sin(o)*Math.sin(e))*f,d*Math.cos(o)*f,(u*Math.sin(e)+d*Math.sin(o)*Math.cos(e))*f,2.5,c,5.5,.16,1.75,.3*a,0)}d(80,34,2.2,l,5,.14,1.75,.26,1)}else{d(46,58,1,u,3,.4,1.6,.22,0);for(let o=0;o<15;o++){let c=e.dir(o,15),l=(1-Math.exp(-1.6))/1.6*54*a,u=n+c[0]*l,d=r+c[1]*l-2.5,f=i+c[2]*l,p=t+1+q()*.5,m=this.colour(s+q()*.5);for(let t=0;t<26;t++){let n=e.dir(t,26);this.star(p,u,d,f,n[0]*19*a,n[1]*19*a,n[2]*19*a,1.25,m,5.2,.14,1.9,.24*a,1)}}}if(o===`chrys`||o===`willow`||o===`palm`||o===`double`){let s={chrys:64,willow:50,palm:56,double:66}[o]*a,c={chrys:1.6,willow:1.15,palm:1.35,double:1.75}[o],l=o===`willow`?3.6:1.9,u=new dn(o===`willow`||o===`palm`?`#ff9a3a`:`#ffe2b0`);for(let o=0;o<240;o++){let o=e.dir(Math.floor(q()*210),210),d=.25+q()*l,f=(1-Math.exp(-c*d))/c,p=s*(.9+q()*.12);this.star(t+d,n+o[0]*p*f+1.6*(d-f),r+o[1]*p*f-dy*(d-f)/c,i+o[2]*p*f,(q()-.5)*5,-1.5+(q()-.5)*4,(q()-.5)*5,.35+q()*.75,u,3.4,.05,2.2,.15*a,1)}}this.smoke(t,n,r,i,f,-1);for(let e=0;e<9;e++)this.smoke(t+.1+q()*.5,n+(q()-.5)*46*a,r+(q()-.5)*38*a,i+(q()-.5)*46*a,f,(11+q()*9)*a);this.lit.push({t,c:f,S:a,x:n,y:r,z:i})}open(e,t,n,r){let i=[[-52,-128,23,21,190],[44,-150,17,15,150],[92,-120,14,17,118],[-118,-135,15,15,132],[150,-70,16,13,96],[165,70,15,17,124],[105,120,17,15,92],[60,190,20,15,138],[-60,180,15,18,108],[-130,110,18,16,126],[-185,-60,17,17,112],[-190,50,15,15,90],[205,-60,15,20,140],[80,-215,20,15,170],[-90,-215,18,18,145],[-30,-235,15,12,120],[38,-30,20,13,56],[49,27,9,9,48],[33,60,16,15,52],[-35,30,17,13,40],[85,-32,28,15,40],[-56,-77,42,18,36],[26,-90,8,30,40],[-26,-130,8,36,40]],a=0;for(let[o,s]of[[0,0],[26,0],[-26,0],[0,-20],[0,22]]){let c=t+o*(r-e.z)/Math.hypot(t-e.x,r-e.z),l=r-o*(t-e.x)/Math.hypot(t-e.x,r-e.z),u=n+s,d=!1;for(let[t,n,r,a,o]of i){let i=0,s=1;for(let[o,u,d,f]of[[e.x,c-e.x,t,r],[e.z,l-e.z,n,a]]){let e=(d-f-o)/(u||1e-6),t=(d+f-o)/(u||1e-6);i=Math.max(i,Math.min(e,t)),s=Math.min(s,Math.max(e,t))}if(i<s&&e.y+(u-e.y)*i<o){d=!0;break}}d||a++}return a}cue(e,t,n,r,i){this.group.visible=!0;for(let a=0;a<r.n;a++)this.spread=r.n>1?.55:1.1,this.launch(e,t+(r.n>1?((a+.5)/r.n-.5)*-1.15:0),r.S*(.95+q()*.1),r.type,n,i,r.t);this.spread=void 0}launch(e,t,n,r,i,a,o){let s=[0,0,0,-1];for(let e=0;e<40;e++){let e=t+(q()-.5)*Math.min(1.25,this.spread??1.25),n=150+q()*90,r=i.y+n*(.42+q()*.52),a=i.x-Math.sin(e)*n,o=i.z-Math.cos(e)*n,c=this.open(i,a,r,o)+q()*.9-Math.abs(e-t)*.8;c>s[3]&&(s=[a,r,o,c])}let[c,l,u]=s,d=a===void 0?1.7+q()*.3:Math.max(.3,a);for(let t=0;t<7;t++)this.star(e+t*.012,c-5+q()*.5,22,u+q()*.5,5/d*.75,(l-22)/d*1.62,0,d,new dn(`#ffc06a`),2.4,.5,.62,.26,3);this.q.push({t:e+d,x:c,y:l,z:u,S:n,type:r,song:o}),o===void 0&&this.hiss?.()}start(e,t){this.show={t0:e,yaw:t,next:e,n:0},this.group.visible=!0}update(e,t,n,r){let i=this.show;if(i){let r=e-i.t0;if(r<45){if(e>i.next){let a=r>34,o=a?2+Math.floor(q()*2):q()<.3?2:1;for(let r=0;r<o;r++)this.launch(e+q()*.25,t,a?1.25+q()*.5:.95+q()*.5,a&&q()<.45?`willow`:void 0,n);i.next=e+(a?.5:1.5-r*.016)*(.7+q()*.6)}}else this.show=null}this.q=this.q.filter(t=>{let i=t.song!==void 0&&r!==void 0;if(i?r<t.song:e<t.t)return!0;this.burst(i?e-(r-t.song):t.t,t.x,t.y,t.z,t.S,t.type);let a=Math.hypot(t.x-n.x,t.y-n.y,t.z-n.z);return setTimeout(()=>this.boom?.(t.S),a/343*1e3),!1});let a=this.fd??=new F;a.set(0,0,0);let o=0,s=0,c=0;if(this.lit=this.lit.filter(t=>{let r=e-t.t;if(r>2.6)return!1;let i=Math.exp(-r*1.7)*.11*t.S;return o+=t.c.r*i,s+=t.c.g*i,c+=t.c.b*i,a.x+=(t.x-n.x)*i,a.y+=(t.y-n.y)*i,a.z+=(t.z-n.z)*i,!0}),V.flash.value.set(o,s,c).multiplyScalar(1.05),a.lengthSq()>1e-6&&V.flashDir.value.copy(a.normalize()),this.dirty){for(let e in this.at)this.at[e].needsUpdate=!0;this.dirty=!1}if(this.sd){for(let e in this.sm)this.sm[e].needsUpdate=!0;this.sd=!1}this.group.visible&&!this.show&&!this.q.length&&e>this.end&&(this.group.visible=!1)}},py={transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205},my=Math.random,hy=`${ci} ${ai} uniform mat4 projectionMatrix, viewMatrix; float h1(float n){ return fract(sin(n*12.9898)*43758.5453); }
float gy(vec2 p){ vec2 a = abs(p); float d = a.x < 21. && a.y < 20. ? 10. - distance(a, vec2(21., 20.)) : min(a.x - 11., a.y - 10.); return .13*clamp(d/.12 + .5, 0., 1.); }
vec3 lit(vec3 p){ p.y = max(p.y, .4); return probe(p, vec3(0., 1., 0.)); } vec3 back(vec3 p){ p.y = max(p.y, .4); return probe(p, normalize(p - eye)); }`,gy=[-1,0,0,1,0,0,1,1,0,-1,1,0],_y=class{constructor(e,t){this.group=new lt;let n=e.drops/5200,r=(e,t=4)=>{let n=new Float32Array(e*t);for(let e=0;e<n.length;e++)n[e]=my();return new C(n,t)},i=(e,t,n,i,a=py,o=gy,s={})=>{let c=new D;c.setAttribute(`position`,new P(new Float32Array(o),3)),c.setIndex([0,1,2,0,2,3]),c.setAttribute(`h`,r(e));for(let e in s)c.setAttribute(e,s[e]);c.instanceCount=e;let l=new N(c,B(t,n,{},a));return l.frustumCulled=!1,l.matrixAutoUpdate=!1,l.renderOrder=i,this.group.add(l),l},a=(e,t)=>`${hy} in vec3 position; in vec4 h; out vec2 q; out vec4 c; void main(){ vec3 box = vec3(${e}); float sz = h.w*h.w, sp = mix(6.2, 9.4, sz); vec3 vel = vec3(gust.z*(1.25 - .35*sz), -sp, gust.w*(1.25 - .35*sz)); vec3 p = vec3(h.x*box.x + gust.x, h.y*box.y - time*sp, h.z*box.z + gust.y); p = mod(p - eye, box) - box*.5 + eye; vec3 dir = normalize(vel), to = p - eye, side = normalize(cross(dir, to)); float d = length(to), len = sp/45.*${t?`1.`:`1.5`}, px = 1.05*d*2.*.6/res.y, w = max(mix(.0009, .0021, sz), px); vec3 v = p + side*position.x*w - dir*position.y*len; q = vec2(position.x, position.y); vec3 L = back(p)*1.45 + lit(p)*.45 + vec3(.02); float thin = min(1., mix(.0009, .0021, sz)/px*1.6); c = vec4(L*(.55 + .6*sz)*thin*rain, .10*thin*rain)*smoothstep(.8, 1.9, d)*smoothstep(${t?`6.5, 4.8`:`24., 15.`}, d)${t?``:`*smoothstep(4., 6.5, d)`}; gl_Position = projectionMatrix*viewMatrix*vec4(v, 1.); if (p.y < gy(p.xz) || openSky(p) < .5) gl_Position = vec4(2.); }`,o=`precision highp float; in vec2 q; in vec4 c; out vec4 o; void main(){ float x = 1. - q.x*q.x, e = smoothstep(0., .18, q.y)*smoothstep(1., .55, q.y); float core = pow(max(0., x), 1.5); o = c*core*e; }`;this.rain=[i(Math.round(5200*n),a(`13., 9., 13.`,!0),o,9),i(Math.round(9e3*n),a(`40., 17., 40.`,!1),o,9)];{let e=Math.round(1500*n),t=new D,i=[];for(let e=0;e<7;e++)i.push(e,0,0);t.setAttribute(`position`,new P(new Float32Array(i),3)),t.setAttribute(`h`,r(e)),t.instanceCount=e;let a=new cn(t,B(`${hy} in vec3 position; in vec4 h; out vec4 c; void main(){ float T = .30 + h.w*.22, t = time/T + h.x*9., cyc = floor(t), a = fract(t)*T, s = h1(cyc + h.y*91.7), r = h1(cyc*1.7 + h.z*53.1), id = position.x; vec2 box = vec2(11., 11.); vec2 g = vec2(s, r)*box; g = mod(g - eye.xz, box) - box*.5 + eye.xz; vec3 b = vec3(g.x, gy(g) + .004, g.y); float ang = id*.8976 + s*6.28, up = .75 + h1(id + cyc)*.9, out_ = .22 + .30*h1(id*3.1 + cyc); vec3 p = b + vec3(cos(ang)*out_*a, up*a - 4.9*a*a, sin(ang)*out_*a); float d = distance(p, eye), fade = 1. - a/T; vec3 L = back(p)*.8 + lit(p)*.6; float px = .0062*res.y/d; c = vec4(L*2.3 + .02, .45)*fade*rain*min(1., px/1.5)*smoothstep(8.5, 5., d)*smoothstep(.4, 1., d); gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); gl_PointSize = clamp(px, 1.5, 7.); if (p.y < b.y || openSky(b + vec3(0., 1., 0.)) < .5 || eye.y > 12.) gl_Position = vec4(2.); }`,`precision highp float; in vec4 c; out vec4 o; void main(){ float r = length(gl_PointCoord - .5)*2.; o = c*smoothstep(1., .3, r); }`,{},py));a.frustumCulled=!1,a.matrixAutoUpdate=!1,a.renderOrder=8,this.group.add(a),this.rain.push(a)}this.rain.push(i(Math.round(70*n),`${hy} in vec3 position; in vec4 h; out vec2 q; out vec4 c; flat out vec2 up; void main(){ vec2 box = vec2(34.); vec2 g = h.xz*box + gust.xy*.35; g = mod(g - eye.xz, box) - box*.5 + eye.xz; vec3 p = vec3(g.x, gy(g) + .24, g.y); q = vec2(position.x, position.y*2. - 1.); float d = distance(p, eye); vec4 v = viewMatrix*vec4(p, 1.); v.xy += q*vec2(2.6 + h.w*2., .42); up = vec2(.24, .42*viewMatrix[1][1]); c = vec4(lit(p)*.9 + back(p)*.5, 1.)*.050*rain*smoothstep(2., 6., d)*smoothstep(17., 11., d); gl_Position = projectionMatrix*v; if (openSky(p) < .5) gl_Position = vec4(2.); }`,`precision highp float; in vec2 q; in vec4 c; flat in vec2 up; out vec4 o; void main(){ float r = max(0., 1. - dot(q, q)); o = c*r*r*smoothstep(.01, .26, up.x + q.y*up.y); }`,7.2));let s=(e,t)=>`${hy} in vec3 position; in vec4 h; out vec2 q; out vec4 c; flat out vec3 s; void main(){ vec3 box = vec3(${e}); float sz = h.w, sp = .75 + sz*.65; float ph = h.x*40., t = time; vec3 p = vec3(h.x*box.x + gust.x*(.8 + .3*h.y), h.y*box.y - t*sp, h.z*box.z + gust.y*(.8 + .3*h.x)); p.x += sin(t*(.6 + h.z*.7) + ph)*.34 + sin(t*1.9 + ph*2.3)*.09; p.z += cos(t*(.5 + h.x*.8) + ph*1.7)*.34 + cos(t*2.3 + ph)*.08; p = mod(p - eye, box) - box*.5 + eye; float d = distance(p, eye), r = mix(.0068, .0165, sz*sz), blur = ${t?`smoothstep(1.7, .35, d)`:`0.`}, px = .75*d*1.2/res.y, w = max(r*(1. + blur*1.5), px); float a = t*(1.2 + h.y*2.) + ph; q = position.xy*vec2(1., 2.) - vec2(0., 1.); vec2 e = mat2(cos(a), -sin(a), sin(a), cos(a))*(q*vec2(1., mix(.55, 1., abs(sin(a*.7))))); vec4 v = viewMatrix*vec4(p, 1.); v.xy += e*w; vec3 L = lit(p)*1.9 + back(p)*2.1 + vec3(.06,.062,.07); float cv = min(1., 1.5*r/px); c = vec4(L*.95, .85)*snow*cv*mix(1., .30, blur)*smoothstep(.45, 1.1, d)*smoothstep(${t?`9., 6.5`:`30., 18.`}, d)${t?``:`*smoothstep(5.5, 8., d)`}; s = vec3(ph, blur, px/r); gl_Position = projectionMatrix*v; if (p.y < gy(p.xz) || openSky(p) < .5) gl_Position = vec4(2.); }`,c=`precision highp float; in vec2 q; in vec4 c; flat in vec3 s; out vec4 o; float h(float n){ return fract(sin(n*12.9898)*43758.5453); } void main(){ float a = 0.; for (int i = 0; i < 4; i++) { float f = float(i); vec2 p = (vec2(h(s.x + f), h(s.x + f + 9.)) - .5)*.95; float r = .34 + .26*h(s.x + f*3.1); a += smoothstep(r, r*.25, length(q - p)); } a = min(1., a); a = mix(a, smoothstep(1., .75, length(q)), max(s.y, smoothstep(.45, 1., s.z))); o = c*a; }`;this.snow=[i(Math.round(6800*n),s(`14., 9., 14.`,!0),c,9),i(Math.round(15e3*n),s(`44., 19., 44.`,!1),c,9)];{let e=t.length,n=new C(new Float32Array(t.flatMap(([e,t,n,r])=>[e,n,t,r])),4);this.glow=i(e,`${hy} in vec3 position; in vec4 h, lamp; out vec2 q; out vec3 c; void main(){ q = vec2(position.x, position.y*2. - 1.); vec3 p = lamp.xyz; float d = distance(p, eye), r = mix(1.1, 3.4, max(rain, snow))*(.7 + .5*lamp.w); vec4 v = viewMatrix*vec4(p, 1.); v.z += .35; v.xy += q*r; c = (lamp.w > .7 ? vec3(1., .88, .70) : vec3(1., .72, .44))*(.030 + .085*rain + .10*snow)*smoothstep(1.5, 6., d)*exp(-d*.012); gl_Position = projectionMatrix*v; }`,`precision highp float; in vec2 q; in vec3 c; out vec4 o; void main(){ float r = length(q); float g = max(0., 1. - r); o = vec4(c*(g*g*g*1.6 + pow(g, 9.)*5.), 0.); }`,8.5,{transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:201},gy,{lamp:n})}{let e=[[-27,1.9,48],[-46,2.2,42.6],[-66,1.8,48],[-88,2.1,42.7],[-9.2,.05,34],[6.4,.05,-33],[36,.05,-6.6],[-16.8,2.4,78],[17.4,2.3,92],[-64,2.2,16.6]],t=new C(new Float32Array(e.flatMap(e=>Array.from({length:16},()=>[...e,0]).flat())),4);this.steam=i(e.length*16,`${hy} in vec3 position; in vec4 h, lamp; out vec2 q; out vec4 c; flat out float s; flat out vec2 up; void main(){ float T = 4.2 + h.w*2., t = fract(time/T + h.x); q = vec2(position.x, position.y*2. - 1.); vec3 p = lamp.xyz + vec3((h.y - .5)*.5, t*(2.4 + h.z*1.2), (h.z - .5)*.5) + vec3(gust.z, 0., gust.w)*t*t*1.6; float d = distance(p, eye), r = .18 + t*.95; vec4 v = viewMatrix*vec4(p, 1.); v.xy += q*r; up = vec2(p.y, r*viewMatrix[1][1]); vec3 L = lit(p)*.7 + back(p)*.6; float a = smoothstep(0., .12, t)*pow(1. - t, 1.7)*.17*smoothstep(.6, 2., d)*smoothstep(60., 40., d); c = vec4(L*.75, 1.)*a; s = h.y*50. + time*.25; gl_Position = projectionMatrix*v; }`,`precision highp float; in vec2 q; in vec4 c; flat in float s; flat in vec2 up; out vec4 o; float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7)))*43758.5453); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(h(i), h(i + vec2(1,0)), f.x), mix(h(i + vec2(0,1)), h(i + vec2(1,1)), f.x), f.y); } void main(){ float r = max(0., 1. - dot(q, q)); float k = r*r*smoothstep(.18, .75, n(q*1.9 + s)*.6 + n(q*4.3 - s)*.4); o = c*k*smoothstep(.0, .35, up.x + q.y*up.y); }`,7.4,py,gy,{lamp:t})}this.leaves=i(Math.round(110*n),`${hy} in vec3 position; in vec4 h; out vec2 q; out vec3 c; void main(){ vec3 box = vec3(34., 8.5, 34.); float t = time, ph = h.x*30.; vec3 p = vec3(h.x*box.x + gust.x*.9, h.y*box.y - t*(.55 + h.w*.35), h.z*box.z + gust.y*.9); p.x += sin(t*1.3 + ph)*.5; p.z += cos(t*1.1 + ph*2.)*.5; p = mod(p - eye, box) - box*.5 + eye; float a = t*2.1 + ph, b = sin(t*2.7 + ph)*1.2; q = vec2(position.x, position.y*2. - 1.); vec3 u = vec3(cos(a)*cos(b), sin(b), sin(a)*cos(b)), w = normalize(cross(u, vec3(sin(a), .3, cos(a)))); vec3 v = p + (u*q.x*.6 + w*q.y)*.034; vec3 al = mix(vec3(.42, .13, .025), vec3(.55, .27, .05), h.w); c = al*(lit(p)*.8 + back(p)*.7); gl_Position = projectionMatrix*viewMatrix*vec4(v, 1.); vec2 g = abs(p.xz); bool street = min(g.x, g.y) < 21.; if (p.y < .02 || !street || max(g.x, g.y) < 30. || snow > .4) gl_Position = vec4(2.); }`,`precision highp float; in vec2 q; in vec3 c; out vec4 o; void main(){ float w = .62*sqrt(max(0., 1. - q.y*q.y))*(1. - .35*q.y); if (abs(q.x) > w) discard; o = vec4(c*(1. - .35*smoothstep(.07, .0, abs(q.x))), 1.); }`,0,{side:2}),this.w=[0,0],this.g=0}amount(e){for(let t of[...this.rain,...this.snow]){let n=t.geometry;n.userData.all??=n.instanceCount,n.instanceCount=Math.ceil(n.userData.all*e)}}update(e,t){let n=.55+.45*Math.sin(t*.11)+.35*Math.sin(t*.37+1),r=.7+.5*Math.sin(t*.05),i=(.35+1*Math.max(0,n))*(1+.8*V.rain.value),a=Math.cos(r)*i,o=Math.sin(r)*i;this.w[0]=(this.w[0]+a*e)%9792,this.w[1]=(this.w[1]+o*e)%9792,V.gust.value.set(this.w[0],this.w[1],a,o);let s=V.rain.value>.02,c=V.snow.value>.02;this.rain.forEach(e=>{e.visible=s}),this.snow.forEach(e=>{e.visible=c})}},J=e=>document.querySelector(e),e2=matchMedia(`(pointer: coarse)`).matches&&!matchMedia(`(any-pointer: fine)`).matches,t2=new URLSearchParams(location.search),n2=matchMedia(`(prefers-reduced-motion: reduce)`).matches,r2=(()=>{try{return+(sessionStorage.getItem(`shibuya-lost`)??0)}catch{return 0}})(),i2=(e,t,n)=>{try{return n===void 0?e().getItem(t):(e().setItem(t,n),!0)}catch{return n===void 0&&null}},a2=i2(()=>localStorage,`shibuya-drawing`),o2=t2.get(`gpu`)===`1`||a2===`new`,s2=!!navigator.gpu&&t2.get(`gpu`)!==`0`&&!i2(()=>sessionStorage,`shibuya-new-failed`)&&(o2||!e2&&a2!==`classic`&&!!navigator.userAgentData&&!navigator.userAgentData.mobile&&navigator.userAgentData.brands.some(e=>e.brand===`Chromium`)),c2=!1,l2=e=>{if(!c2){if(c2=!0,console.warn(`Back to the classic drawing:`,e),i3&&i2(()=>sessionStorage,`shibuya-back`,JSON.stringify([$.x,$.z,$.yaw,$.pitch,$.deck])),i2(()=>sessionStorage,`shibuya-new-failed`,`1`))location.reload();else{let e=new URL(location.href);e.searchParams.set(`gpu`,`0`),location.replace(e)}}},u2=J(`#view`),Y=(s2?await ni(()=>import(`./renderer-DRDLrzyf.js`).then(async e=>{let t=await e.device(o2);return t&&new e.GPURenderer({canvas:u2,device:t,failed:l2})}),__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url).catch(e=>(console.error(e),null)):null)??(()=>{try{return new nm({canvas:u2,antialias:!1,alpha:!1,powerPreference:`high-performance`,stencil:!1})}catch(e){throw J(`#enter-text`).textContent=`This browser can’t draw 3D`,J(`#how`).textContent=`Turn on graphics acceleration in the browser’s settings, then restart it. Or try another browser.`,e}})(),d2=function(e){try{let t=e.getExtension(`WEBGL_debug_renderer_info`);return/swiftshader|llvmpipe|softpipe|basic render|software/i.test(String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER)))}catch{return!1}}(Y.getContext()),f2=e2,p2=new cm(f2,t2.get(`g`),r2?.75:1),m2={half:f2||r2>1,msaa:p2.q.msaa,mirror:p2.q.mirror,people:+(t2.get(`people`)??(f2?260:Y.isGPU?1600:760)),density:f2?.6:1,drops:f2?1800:5200};Y.autoClear=!1,Y.isGPU&&(Y.clipY=V.clipY),Y.toneMapping=0,Y.outputColorSpace=r,Y.info.autoReset=!1,Y.setClearColor(0,1);var h2=new et;h2.matrixWorldAutoUpdate=!1;var X=new tt(62,1,.08,1200);X.rotation.order=`YXZ`;var g2=new m0(Y,m2),_2=new g0,Z=new l1(_2),Q,e4,t4,n4,r4,i4,a4,o4,s4,c4,l4,u4,d4=null,f4=null,p4=null,m4=null,h4=null,g4=null,_4=null,e3=!Y.isGPU,t3=new i1,$={x:-11.9,z:11.6,y:0,yaw:-.8,pitch:.16,up:0,deck:!1,fly:null,ride:null,bob:0,v:new er},n3=new Set,r3=!1,i3=!1,a3=!1,o3=0,s3=45,c3=()=>{o3++,J(`#bar`).style.width=`${Math.min(100,o3/s3*100)}%`},l3=[],u3=[],d3={before(e){e4.show(e,l3,Math.min(12,p2.q.near),o4.size/2*p2.q.shape),u3.length=0;for(let e of[Q.group,t4.group,n4.group,s4.group,u4.group,l4.group,...e4.mirrorHide,...n4.extra])e.visible&&(e.visible=!1,u3.push(e))},after(){for(let e of u3)e.visible=!0}};async function f3(){Y.debug.checkShaderErrors=!1,Y.setRenderTarget(g2.main);let e=[Y.compileAsync(h2,X),...g2.materials().map(e=>{let t=new et;return t.add(new N(g2.tri.geometry,e)),Y.compileAsync(t,g2.cam)}),Y.compileAsync(o4.s,o4.o)];Y.setRenderTarget(null),await Promise.race([Promise.all(e),new Promise(e=>setTimeout(e,45e3))]);{let e=new Map;h2.traverse(t=>{let n=t.geometry,r=n?.attributes.position;r&&!n.boundingSphere&&(e.has(r)?n.boundingSphere=e.get(r):(n.computeBoundingSphere(),e.set(r,n.boundingSphere)))})}let t=new Set,n=[],r=e=>{e?.isTexture&&!e.isRenderTargetTexture&&e.image&&!t.has(e)&&(t.add(e),n.push(e))};for(let e in V)r(V[e].value);for(let e in i4.tex)r(i4.tex[e]);h2.traverse(e=>{for(let t in e.material?.uniforms??{})r(e.material.uniforms[t].value)});let i=performance.now();for(let e of n)Y.initTexture(e),performance.now()-i>30&&(await new Promise(e=>setTimeout(e)),i=performance.now())}function p3(e=!0){let t=p2.q,n=t.people;V.dots.value=t.dots,V.fine.value=t.fine,m2.msaa=t.msaa,m2.mirror=t.mirror||.02,g2.samples(t.msaa),g2.mFinal.uniforms.useAO.value=t.ao,g2.mFinal.uniforms.fxaa.value=+!t.msaa,u4.amount(t.air),e4.front=0,r4.a=r4.all.filter((e,t)=>e.deck||t*.6180339%1<n),o4.pace(t),e&&o4.size!==t.env&&(o4.resize(t.env),o4.all(h2,X.position,d3)),h3()}var m3=62;function h3(){let e=innerWidth,t=innerHeight,n=p2.ratio(e,t,devicePixelRatio);Y.setPixelRatio(1),Y.setSize(Math.round(e*n),Math.round(t*n),!1),g2.size(Math.round(e*n),Math.round(t*n)),X.aspect=e/t,X.fov=m3=e<t?74:62,X.updateProjectionMatrix(),c4.spread=2*Math.atan(Math.tan(X.fov*Math.PI/360)*X.aspect)*.62}addEventListener(`resize`,()=>e4&&h3()),u2.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),r3=!0;try{let e=+(sessionStorage.getItem(`shibuya-lost`)??0)+1;if(sessionStorage.setItem(`shibuya-lost`,e),e>3){J(`#title`).hidden=!1,J(`#title`).classList.remove(`gone`),J(`#enter-text`).textContent=`Graphics stopped. Tap to reload`,J(`#enter`).disabled=!1,J(`#enter`).onclick=()=>location.reload();return}i3&&sessionStorage.setItem(`shibuya-back`,JSON.stringify([$.x,$.z,$.yaw,$.pitch,$.deck]))}catch{}setTimeout(()=>location.reload(),600)}),addEventListener(`keydown`,e=>{!e.target.matches?.(`input`)&&i3&&(document.querySelector(`dialog[open]`)||(n3.add(e.code),/Arrow|Space/.test(e.code)&&e.preventDefault(),e.repeat||(e.code===`KeyQ`&&i8(J(`#tools`).hidden),e.code===`KeyE`&&nb?.do(),e.code===`KeyC`&&!e.metaKey&&!e.ctrlKey&&rb?.do(),n8.find(t=>t.key===e.code)?.do())))}),addEventListener(`keyup`,e=>n3.delete(e.code)),addEventListener(`blur`,()=>n3.clear());var g3=null,_3=()=>document.pointerLockElement===u2,e6=e=>Math.max(-160,Math.min(160,e)),t6=(e,t)=>{let n=.0024*(e2?1.7:1)*X.fov/62;$.yaw-=e*n,$.pitch=Math.max(-1.35,Math.min(1.35,$.pitch-t*n))},n6=()=>!!document.querySelector(`dialog[open]`)||!J(`#tools`).hidden,r6=()=>{if(!(e2||!i3||_3()||n6()))try{u2.requestPointerLock()?.catch?.(()=>{})}catch{}},i6=()=>{document.pointerLockElement&&document.exitPointerLock()},a6=document.documentElement,o6=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),s6=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),c6=()=>{if(o6&&!s6())try{(a6.requestFullscreen?a6.requestFullscreen({navigationUI:`hide`}):a6.webkitRequestFullscreen())?.catch?.(()=>{})}catch{}},l6=()=>{try{(document.exitFullscreen??document.webkitExitFullscreen).call(document)?.catch?.(()=>{})}catch{}};for(let e of[`fullscreenchange`,`webkitfullscreenchange`])document.addEventListener(e,()=>{n3.clear(),i3&&r8()});u2.addEventListener(`pointerdown`,e=>{if(i3&&(i8(!1),!_3())){g3={id:e.pointerId,x:e.clientX,y:e.clientY};try{u2.setPointerCapture(e.pointerId)}catch{}r6()}}),u2.addEventListener(`pointermove`,e=>{i3&&(_3()?t6(e6(e.movementX),e6(e.movementY)):g3?.id===e.pointerId&&(t6(e.clientX-g3.x,e.clientY-g3.y),g3.x=e.clientX,g3.y=e.clientY))});var u6=e=>{g3?.id===e.pointerId&&(g3=null)};u2.addEventListener(`pointerup`,u6),u2.addEventListener(`pointercancel`,u6),document.addEventListener(`pointerlockchange`,()=>{g3=null,_3()?n6()&&i6():n3.clear()}),u2.addEventListener(`wheel`,e=>{$.fly&&($.fly.want=Math.max(16,Math.min(74,$.fly.want+e.deltaY*.03)))},{passive:!0}),J(`#d-go`).addEventListener(`keydown`,e=>{let t=[...J(`#places`).children],n=t.indexOf(document.activeElement),r=e.key===`0`?10:e.key===`-`?11:e.key===`=`?12:+e.key;r>=1&&r<=t.length?(e.preventDefault(),t[r-1].click()):/^Arrow(Down|Up)$/.test(e.key)&&(e.preventDefault(),t[(n+(e.key===`ArrowDown`?1:t.length-(n<0?0:1)))%t.length].focus())});var d6,f6=(e,t=4)=>{let n=J(`#toast`);n.textContent=e,n.hidden=!1,clearTimeout(d6),d6=setTimeout(()=>{n.hidden=!0},t*1e3)},p6=e=>{n3.clear(),i6(),J(e).showModal()};document.querySelectorAll(`[data-close]`).forEach(e=>e.addEventListener(`click`,()=>e.closest(`dialog`).close())),document.querySelectorAll(`dialog`).forEach(e=>e.addEventListener(`close`,()=>{u2.focus({preventScroll:!0}),r6()}));var m6=[[`The crossing`,-11.9,11.6,-.8,.17],[`Station square`,-33.5,-17.2,-1.42,.12],[`Christmas tree`,17.6,17.4,-2.26,.2],[`Hibari Yokocho alley`,-20.4,45.4,Math.PI/2,.06],[`Namiki-zaka avenue`,13.9,74,.1,.1],[`Under the tracks`,-16.2,-40.5,Math.PI+.5,.06],[`Rooftop lookout`,-20.7,19.7,-.785,-.36],[`Tsukito ramen shop`,-26.2,46,2.75,.02],[`Nekomata manga shop`,-34.7,46,2.9,.02],[`Koguma Coffee`,...lr(5.3,1.1),Math.PI*1.75,.1],[`Yoru Mart`,-17.7,16.7,Math.PI*.75,.05],[`Rokka Tower sky deck`,38,23.4,-Math.PI*.6,.12]],h6=()=>$.deck||$.floor;function g6(e){let[,t,n,r,i]=m6[e];eb(),Object.assign($,{x:t,z:n,yaw:r,pitch:i,deck:e===6}),_6(),$.v.set(0,0),g2.mFinal.uniforms.fade.value=0}function _6(){let e=e4.ways;if(!e.free($.x,$.z,.28,h6()))for(let t=.3;t<9;t+=.3)for(let n=0;n<6.28;n+=.4){let r=$.x+Math.cos(n)*t,i=$.z+Math.sin(n)*t;if(e.free(r,i,.28,h6())){$.x=r,$.z=i;return}}}function eb(){if($.sit&&Q.stand(),Q.cafe.down(),Q.rokka.down(),$.ride){let e=$.ride.c;$.ride.l.sign,e.hold=1.5;let[t,n]=$.ride.l.axis===`z`?[e.x>0?14.4:-14.4,e.z]:[e.x,e.z>0?13.4:-13.4];$.x=Math.max(-108,Math.min(108,t)),$.z=Math.max(-108,Math.min(108,n)),$.ride=null,$.deck=!1,_6()}$.fly&&=($.x=$.fly.home[0],$.z=$.fly.home[1],$.yaw=$.fly.home[2],$.pitch=.1,null)}var tb=[[`大吉`,`Great luck`,`Everything you were waiting for has already left the station and is on its way to you.`],[`吉`,`Good luck`,`The light is about to change. Be ready to walk.`],[`中吉`,`Middling luck`,`Take the smaller street tonight. The best bowl of noodles is never on the corner.`],[`小吉`,`A little luck`,`Someone will hold a door. Hold the next one.`],[`末吉`,`Luck, later`,`Not today, but soon. Buy a warm drink while you wait.`]],nb=null,rb=null,ib=[];function ab(){ib.push(...Q.spots),ib.push([-30.5,-21.5,2.6,`Rub the bronze cat for luck`,()=>{_2.click();let[e,t,n]=tb[Math.floor(Math.random()*tb.length)];J(`#luck-k`).textContent=e,J(`#luck-t`).textContent=t,J(`#luck-p`).textContent=n,p6(`#d-luck`)}],[25.5,24.2,7,`Hang a wish on the tree`,fb],[-47,-35,4.6,`Ask the officer for directions`,()=>p6(`#d-go`)],[-24.5,-26,4.2,`Take the subway`,()=>p6(`#d-go`)],[24,41,4.2,`Take the subway`,()=>p6(`#d-go`)],[-14.6,58,4,`Take the subway`,()=>p6(`#d-go`)],[-28.42,16.9,1.45,`Take the lift to the roof`,()=>g6(6)])}var ob=(e,t)=>{let n=document.createElement(`button`);return n.type=`button`,n.innerHTML=e,n.onclick=t,n},sb=null,cb=null,lb=0,ub=e=>{lb=Math.max(0,Math.min(cb.pages-1,e)),J(`#page`).src=ar(`./shop/book${cb.i}_${lb}.webp`),J(`#page`).alt=lb?`${cb.title}, page ${lb}`:`Cover of ${cb.title}`,J(`#page-n`).textContent=lb?`${lb} / ${cb.pages-1}`:cb.jp.slice(0,6),J(`#back`).disabled=!lb,J(`#next`).disabled=lb===cb.pages-1,lb<cb.pages-1&&(new Image().src=ar(`./shop/book${cb.i}_${lb+1}.webp`)),_2.page?.()},db={toast:(...e)=>f6(...e),touch:e2,scope(e){J(`#scope`).hidden=!e},goods(e,t,n,r,i){J(`#mart-t`).textContent=e,J(`#goods`).replaceChildren(...t.map(e=>ob(`<img src="${ar(`./shop/yoru_${e.k}.webp`)}" alt=""><span lang="ja">${e.jp}${i?``:`  ¥${e.y}`}</span><small>${e.n}. ${i&&e.part?`Already started`:e.d}</small>`,()=>{J(`#d-mart`).close(),n(e.k,e.i)})));let a=J(`#plain`);a.hidden=!r,a.textContent=r??``,a.onclick=()=>{J(`#d-mart`).close(),n()},p6(`#d-mart`)},menu(e){J(`#ramens`).replaceChildren(...mv.map(t=>ob(`<img src="${ar(`./shop/${t.k}.webp`)}" alt=""><span lang="ja">${t.jp}  ¥${t.y}</span><small>${t.n}. ${t.d}</small>`,()=>{J(`#d-ramen`).close(),e(t.k)}))),p6(`#d-ramen`)},cafe(e){J(`#brews`).replaceChildren(...ur.map(t=>ob(`<img src="${ar(`./shop/koguma_${t.k}.webp`)}" alt=""><span lang="ja">${t.jp}  ¥${t.y}</span><small>${t.n}. ${t.d}</small>`,()=>{J(`#d-cafe`).close(),e(t.k)}))),p6(`#d-cafe`)},drinks(e){let t=e4.shops.rects;J(`#cans`).replaceChildren(...hv.map(([n,r],i)=>{let[a,o,s,c]=t[`can_${i}`],l=84/c,u=ob(`<i></i>${r}`,()=>{J(`#d-can`).close(),e(i)});u.title=n,s*l*.333;let d=46/(s*.5);return Object.assign(u.firstChild.style,{backgroundImage:`linear-gradient(90deg, rgba(0,0,0,.55), rgba(255,255,255,.28) 30%, transparent 55%, rgba(0,0,0,.6)), url(`+ar(`./tex/shops.webp`)+`)`,backgroundSize:`100% 100%, ${d}px ${l}px`,backgroundPosition:`0 0, ${-a*d}px ${-o*l}px`}),u})),p6(`#d-can`)},async read(e){if(!(sb??=await fetch(ar(`./shop/books.json`)).then(e=>e.json()).catch(()=>null)))return f6(`That one is stuck on the shelf. Try again.`);cb={...sb[e],i:e},ub(0),p6(`#d-read`)}};J(`#next`).onclick=()=>ub(lb+1),J(`#back`).onclick=()=>ub(lb-1),J(`#page`).onclick=()=>lb<cb.pages-1?ub(lb+1):J(`#d-read`).close(),J(`#d-read`).addEventListener(`keydown`,e=>{let t={ArrowRight:1,ArrowLeft:-1}[e.key];t&&(e.preventDefault(),ub(lb+t))});function fb(){let e=JSON.parse(localStorage.getItem(`shibuya-wishes`)??`[]`);J(`#wishes`).replaceChildren(...e.slice(-6).reverse().map(e=>Object.assign(document.createElement(`li`),{textContent:e}))),p6(`#d-wish`)}J(`#d-wish`).addEventListener(`close`,()=>{let e=J(`#wish`).value.trim();if(J(`#d-wish`).returnValue===`ok`&&e){try{let t=JSON.parse(localStorage.getItem(`shibuya-wishes`)??`[]`);t.push(e),localStorage.setItem(`shibuya-wishes`,JSON.stringify(t.slice(-40)))}catch{}J(`#wish`).value=``,_2.click(),f6(`Your wish is on the tree.`)}J(`#d-wish`).returnValue=``}),J(`#d-msg`).addEventListener(`close`,()=>{let e=J(`#msg`).value.trim();J(`#d-msg`).returnValue===`ok`&&e&&(i4.say(e,J(`#from`).value.trim()),_2.click(),f6(`Look up. It’s on every screen.`),$.fly||$.ride||$.deck||g6(0)),J(`#d-msg`).returnValue=``});var pb=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`;Z.onstart=e=>{i4.name(e),r8(),f6(e.jp?`♪ ${e.jp}  ${e.title}`:`♪ ${e.title}`,6),hb()},Z.onstop=(e,t)=>{if(r8(),hb(),mb&&(!t||e?.key===`stars`)){let e=mb;mb=0,setTimeout(()=>{a4.kind===`snow`&&e&&(a4.set(`clear`),r8())},t?2e4:4e3)}};var mb=0;function hb(){let e=J(`#songs`),t=(t,n,r,i,a)=>{let o=document.createElement(`button`);o.type=`button`,o.className=i?`on`:``;let s=document.createElement(`span`),c=document.createElement(`small`),l=document.createElement(`kbd`);s.textContent=t,c.textContent=n,s.append(c),l.textContent=r,o.append(s,l),o.onclick=a,i&&o.setAttribute(`aria-current`,`true`),e.append(o)};e.replaceChildren();for(let e of Z.songs)if(!e.fireOnly){let n=!!Z.song&&(Z.song===e||Z.song===e.show);t(e.jp,`${e.title}. ${e.mood}`,n?`♪`:pb(e.dur),n,()=>{_2.muted&&(_2.muted=!1,r8()),f6(`Tuning the speakers…`,8),Z.play(e).catch(()=>f6(`That song didn’t load. Try again.`)),J(`#d-song`).close()})}if(Z.song?.own&&t(Z.song.title,`Your song. ${Math.round(Z.song.bpm)} beats a minute`,`♪`,!0,()=>J(`#d-song`).close()),t(`Play your own song`,`From your computer or phone. The city finds the beat.`,`+`,!1,()=>J(`#own`).click()),(Z.beds?.length??0)<2)t(`Background piano`,`Soft and always on, under the city sounds.`,Z.bedOn?`on`:`off`,!1,()=>{Z.bedOn=!Z.bedOn,hb()});else for(let e of Z.beds){let n=Z.bedOn&&Z.under===e;t(e.jp,`${e.name}. Soft background, on loop`,n?`on`:`off`,n,()=>{Z.bedOn=!n,n||(_2.muted&&(_2.muted=!1,r8()),Z.song&&Z.stop(),Z.under!==e&&Z.lay(e).catch(()=>f6(`That one didn’t load. Try again.`)),i2(()=>localStorage,`shibuya-piano`,e.file)),hb()})}Z.song&&t(`Stop the music`,``,``,!1,()=>{Z.stop(),J(`#d-song`).close()})}function gb(e=Z.songs[0]){if(e=e?.show??e,f6(`Look up.`),!e)return c4.start(V.time.value,$.yaw);c4.show=null,c4.q=[],Z.play(e).catch(()=>c4.start(V.time.value,$.yaw))}async function _b(e){if(e){J(`#d-song`).open&&J(`#d-song`).close(),_2.muted&&(_2.muted=!1,r8()),f6(`Opening your song…`,20);try{let t=await Z.own(e,e=>f6(e,20));t&&f6(`♪ ${t.title}. ${Math.round(t.bpm)} beats a minute, and the city has it.`,6)}catch(e){f6(e.message,6)}}}J(`#own`).addEventListener(`change`,e=>{_b(e.target.files[0]),e.target.value=``}),addEventListener(`dragover`,e=>{i3&&e.dataTransfer?.types?.includes(`Files`)&&e.preventDefault()}),addEventListener(`drop`,e=>{let t=[...e.dataTransfer?.files??[]].find(e=>e.type.startsWith(`audio/`));i3&&t&&(e.preventDefault(),_b(t))});var e8=[`clear`,`rain`,`snow`],t8={clear:`Clear sky`,rain:`Rain`,snow:`Snow`},n8=[{key:`KeyM`,n:`Message on the screens`,do:()=>p6(`#d-msg`)},{key:`KeyT`,n:`Ride a taxi`,do:function(){if($.ride){eb();return}eb(),$.deck&&($.deck=!1,Object.assign($,{x:-15,z:24}));let e=n4.nearestTaxi($.x,$.z);if(!e)return f6(`No free taxis right now.`);$.ride={c:e.c,l:e.l,yaw:0},$.yaw=0,$.pitch=.05,_2.click(),f6(`Sit back. Look around as you go, E to get out.`,5)}},{key:`KeyF`,n:`Fly over the crossing`,do:function(){$.fly?eb():(($.ride||$.sit||$.scope||$.floor||$.esc)&&eb(),$.fly={home:[$.deck?-15:$.x,$.deck?24:$.z,$.yaw],a:Math.atan2($.z,$.x),r:46,h:5,want:40,t:0,lx:$.yaw,lp:$.pitch},$.deck=!1,f6(e2?`Drag to circle the crossing. Tap the button to land.`:`A and D circle, W and S change height, E to land.`,5))}},{key:`KeyR`,n:`Weather`,do:function(){let e=e8[(e8.indexOf(a4.kind)+1)%3];a4.set(e),r8(),f6({clear:`The sky is clearing.`,rain:`Rain. Umbrellas out.`,snow:`It’s starting to snow.`}[e])},id:`wx`},{key:`KeyL`,n:`Songs`,do:function(){hb(),p6(`#d-song`)},id:`song`},{key:`KeyG`,n:`Go somewhere`,do:()=>p6(`#d-go`)},{key:`KeyP`,n:`Take a photo`,do:function(){a3=!0}},{key:`KeyK`,n:`Fireworks`,do:function(){if(Z.songs.length<2)return gb();J(`#shows`).replaceChildren(...Z.songs.map(e=>{let t=document.createElement(`button`),n=document.createElement(`span`),r=document.createElement(`small`),i=document.createElement(`kbd`);return t.type=`button`,n.textContent=e.jp,r.textContent=e.title,i.textContent=pb(Math.round((e.show??e).dur)),Z.fetch(e.show??e).catch(()=>{}),n.append(r),t.append(n,i),t.onclick=()=>{_2.muted&&(_2.muted=!1,r8()),J(`#d-fire`).close(),u2.focus({preventScroll:!0}),r6(),gb(e)},t})),p6(`#d-fire`)}},{key:`KeyH`,n:`Graphics`,do:()=>{f6(`Graphics: ${p2.next()}`),p3(),r8()},id:`gfx`},...navigator.gpu&&!e2?[{key:`KeyV`,n:Y.isGPU?`Switch to classic lighting`:`Switch to the new lighting`,do:()=>{i2(()=>localStorage,`shibuya-drawing`,Y.isGPU?`classic`:`new`);try{sessionStorage.removeItem(`shibuya-new-failed`),sessionStorage.setItem(`shibuya-back`,JSON.stringify([$.x,$.z,$.yaw,$.pitch,$.deck]))}catch{}let e=new URL(location.href);e.searchParams.delete(`gpu`),c2=!0,location.href===e.href?location.reload():location.replace(e)}}]:[],...o6?[{key:`KeyX`,n:`Full screen`,do:()=>{if(s6())return l6();r6(),c6()},id:`full`}]:[],{key:`KeyB`,n:`Your shopping bag`,do:()=>Q.mart.unpack(),id:`bag`},{key:`KeyN`,n:`Sound`,do:()=>{_2.muted=!_2.muted,r8()},id:`snd`}];for(let e of n8){let t=document.createElement(`button`);t.innerHTML=`<span></span>${e2?``:`<kbd>${e.key.slice(3)}</kbd>`}`,t.firstChild.textContent=e.n,t.onclick=()=>{i8(!1),e.do(),n6()||(u2.focus({preventScroll:!0}),r6())},e.b=t,J(`#tools`).append(t)}var r8=()=>{for(let e of n8)e.id===`wx`?e.b.firstChild.textContent=`Weather: ${t8[a4.kind].toLowerCase()}`:e.id===`snd`?e.b.firstChild.textContent=_2.muted?`Sound: off`:`Sound: on`:e.id===`full`?e.b.firstChild.textContent=s6()?`Leave full screen`:`Full screen`:e.id===`gfx`?e.b.firstChild.textContent=`Graphics: ${p2.mode}`:e.id===`song`&&(e.b.firstChild.textContent=Z.song?`Songs: ${Z.song.title.slice(0,24)}`:`Songs`)},i8=e=>{e&&(i6(),n8.find(e=>e.id===`bag`).b.hidden=!Q.mart?.bag.length),J(`#tools`).hidden=!e,J(`#more`).setAttribute(`aria-expanded`,e)};J(`#more`).onclick=()=>i8(J(`#tools`).hidden),m6.forEach(([e],t)=>{let n=document.createElement(`button`);n.type=`button`,n.innerHTML=`<span></span>${e2?``:`<kbd>${`1234567890-=`[t]??``}</kbd>`}`,n.firstChild.textContent=e,n.onclick=()=>{_2.click(),g6(t),J(`#d-go`).close(),u2.focus({preventScroll:!0}),r6()},J(`#places`).append(n)}),J(`#prompt`).onclick=()=>{nb?.do(),u2.focus({preventScroll:!0})},J(`#away`).onclick=()=>{rb?.do(),u2.focus({preventScroll:!0})},J(`#enter`).onclick=()=>{i3=!0,r6(),c6(),t3.k=6,t3.t=0,_2.start(),ab(),Z.load().then(()=>Z.songs[0]&&Z.fetch(Z.songs[0])).catch(()=>{}),Z.underscore(i2(()=>localStorage,`shibuya-piano`)).catch(()=>{}),i3=!0,J(`#title`).classList.add(`gone`),setTimeout(()=>{J(`#title`).hidden=!0},900),J(`#hud`).hidden=!1,r8(),u2.focus({preventScroll:!0}),g2.mFinal.uniforms.fade.value=.2,Object.assign($,{x:m6[0][1],z:m6[0][2],yaw:m6[0][3],pitch:m6[0][4]}),_6();try{let e=JSON.parse(sessionStorage.getItem(`shibuya-back`));e&&(sessionStorage.removeItem(`shibuya-back`),[$.x,$.z,$.yaw,$.pitch,$.deck]=e,_6())}catch{}};var a8=e=>e.z>48.5&&e.z<56.5&&e.x>-39.6&&e.x<-24.7&&e.y<3.4||e.z<-44&&e.z>-57&&e.y<7.4||e.x>-43.7&&e.x<-38.3&&Math.abs(e.z)<41&&e.y<10||e.y>5.2&&e.y<41&&e.x-e.z>54.52&&e.x>18.5&&e.x<57&&e.z>-42&&e.z<-17.5||!/^(null|sky)$/.test(Q.where())||$.floor===`sky`&&Math.hypot(e.x-49,e.z-27)<3.7?0:1,o8=new F,s8=Array.from({length:6},()=>new un),c8=new T,l8=new ae,u8={a:performance.now(),t:0,getDelta(){let e=performance.now(),t=(e-this.a)/1e3;return this.a=e,this.t+=Math.min(t,.05),t},get elapsedTime(){return this.t}},d8=0,f8=-1,p8=s0().y;function m8(){let e=e4.ways,t=(t,n)=>{e.free(t,n,.2,h6())&&($.x=t,$.z=n)};for(let e of $.deck?r4.a:$.floor===`sky`?Q.rokka.stands.filter(e=>e.level===`sky`):$.floor?Q.cafe.loop.filter(e=>e.level===`cafe`):r4.a.concat(Q.solid,Q.cafe.loop.filter(e=>e.level===`street`),Q.mart.loop,Q.rokka.stands.filter(e=>e.level===`lobby`))){if(!!e.deck!=!!$.deck&&!e.indoors)continue;let n=$.x-e.x,r=$.z-e.z,i=Math.hypot(n,r),a=e.near??.6;i<a&&i>1e-4&&t($.x+n/i*(a-i),$.z+r/i*(a-i))}if(!h6())for(let e of n4.lanes)for(let n of e.cars){let e=$.x-n.x,r=$.z-n.z;if(e*e+r*r>49)continue;let i=Math.sin(n.yaw),a=Math.cos(n.yaw),o=e*i+r*a,s=e*a-r*i,c=n.L/2+.32,l=(n.L>8?1.24:.96)+.3;if(Math.abs(o)>c||Math.abs(s)>l)continue;let u=c-Math.abs(o),d=l-Math.abs(s),f=u<d?o+Math.sign(o||1)*u:o,p=u<d?s:s+Math.sign(s||1)*d;t(n.x+i*f+a*p,n.z+a*f-i*p)}}function h8(e){let t=(n3.has(`KeyW`)||n3.has(`ArrowUp`)?1:0)-(n3.has(`KeyS`)||n3.has(`ArrowDown`)?1:0),n=+!!n3.has(`KeyD`)-!!n3.has(`KeyA`);n3.has(`ArrowLeft`)&&($.yaw+=e*1.7),n3.has(`ArrowRight`)&&($.yaw-=e*1.7);let r=n3.has(`ShiftLeft`)||n3.has(`ShiftRight`),i=r?4.6:2.1,a=Math.max(1,Math.hypot(t,n)),o=Math.sin($.yaw),s=Math.cos($.yaw),c=(-o*t+s*n)/a*i,l=(-s*t-o*n)/a*i,u=1-Math.exp(-e*9);$.v.x+=(c-$.v.x)*u,$.v.y+=(l-$.v.y)*u;let d=e4.ways,f=$.x+$.v.x*e,p=$.z+$.v.y*e;d.free(f,p,.24,h6())?($.x=f,$.z=p):d.free(f,$.z,.24,h6())?$.x=f:d.free($.x,p,.24,h6())?$.z=p:d.free($.x,$.z,.1,h6())||_6(),m8();let m=Math.hypot($.v.x,$.v.y),h=Math.floor($.bob);$.bob+=m*e/(r?1.05:.74),Math.floor($.bob)!==h&&_2.foot(r);let g=$.deck?24.6:$.floor===`sky`?gr:$.floor?Q.cafe.FLOOR:Q.rokka.was===`rokka`?sr:Q.mart.was?fr:ir($.x,$.z);$.y+=(g-$.y)*Math.min(1,e*12),Math.abs(g-$.y)>2&&($.y=g),X.position.set($.x,$.y+1.62+(n2?0:Math.sin($.bob*Math.PI*2)*.018*Math.min(1,m)),$.z),X.rotation.set($.pitch,$.yaw,0)}function g8(e,t){{let e=$.scope?$.scope.fov:m3;Math.abs(X.fov-e)>.001&&(X.fov=e,X.updateProjectionMatrix())}if(!($.sit&&Q.pose(X,e,n3))){if(!i3){let e=n2?2.36:2.36+Math.sin(t*.05)*.28;X.position.set(Math.cos(e)*27,31+Math.sin(t*.06)*2,Math.sin(e)*27),X.lookAt(5,5.5,-5.5)}else if($.ride){let{c:e}=$.ride,t=Math.sin(e.yaw),n=Math.cos(e.yaw),r=.35,i=.13;X.position.set(e.x+n*r+t*i,1.13,e.z-t*r+n*i),X.rotation.set($.pitch,e.yaw+Math.PI+$.yaw,0),$.x=e.x,$.z=e.z,$.y=0}else if($.fly){let t=$.fly;t.t=Math.min(1,t.t+e/3.2);let n=t.t*t.t*(3-2*t.t);t.a+=$.yaw-t.lx+(n2||g3?0:e*.035)+(+!!n3.has(`KeyA`)-!!n3.has(`KeyD`))*e*.5,t.lx=$.yaw,t.want=Math.max(16,Math.min(74,t.want+(+!!n3.has(`KeyW`)-!!n3.has(`KeyS`))*e*16+($.pitch-t.lp)*40)),t.lp=$.pitch,t.h+=(t.want-t.h)*Math.min(1,e*1.6);let r=30+t.h*.32,i=Math.cos(t.a)*r,a=Math.sin(t.a)*r;X.position.set(t.home[0]+(i-t.home[0])*n,1.7+(t.h-1.7)*n,t.home[1]+(a-t.home[1])*n);let o=new F(0,3.5,0);X.lookAt(o)}else if(!($.scope&&Q.rokka.spy(X,e,n3))){if($.esc)return($.esc.lift?Q.rokka:Q.cafe).ride(X,e,n3);h8(e)}}}function _8(e){if((d8-=e)>0)return;d8=.2;let t=s0();J(`#clock`).innerHTML=`${String(t.h).padStart(2,`0`)}:${String(t.min).padStart(2,`0`)}<small>Tokyo time, ${t.d} ${[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`][t.m-1]}</small>`;let n=J(`#signal`);n.className=t3.walk?`walk`:t3.flashing?`flash`:``,n.lastChild.textContent=t3.walk?`Walk any way you like`:t3.flashing?`Hurry, it’s changing`:`Next walk light in ${Math.ceil(t3.untilWalk)} s`;let r=Q.where();n.hidden=!!r&&r!==`sky`;let i=r&&!$.ride&&!$.fly?{ramen:[`Tsukito ramen`,`ラーメン 月兎`],manga:[`Nekomata manga`,`まんが ねこまた`],cafe:[`Koguma Coffee`,`こぐま珈琲`],mart:[`Yoru Mart`,`ヨルマート`],rokka:[`Rokka Tower`,`六花タワー`],sky:[`Rokka Sky, 45 m up`,`六花スカイ`],lift:[`${Math.round($.y)} m up`,`展望エレベーター`]}[r]:$.ride?[`In a taxi`,`タクシー`]:$.fly?[`Above the crossing`,`空から`]:$.deck?[`Kazami rooftop`,`風見ビル 屋上`]:$.x<-18&&$.z>41&&$.z<49?[`Hibari Yokocho`,`ひばり横丁`]:$.z<-41.5&&$.z>-60?[`Under the tracks`,`ガード下`]:$.x<-18&&$.z<-17?[`Station square`,`駅前広場`]:$.x>17&&$.z>17?[`Rokka square`,`六花広場`]:Math.abs($.x)<22&&Math.abs($.z)<28?[`Scramble crossing`,`スクランブル交差点`]:Math.abs($.x)<19?$.z>0?[`Namiki-zaka`,`並木坂`]:[`Kita-dori`,`北通り`]:[`Ekimae-dori`,`駅前通り`];if(i[0]!==_8.p&&(_8.p=i[0],J(`#place`).innerHTML=`${i[0]}<small lang="ja">${i[1]}</small>`),nb=null,$.ride)nb={n:`Get out here`,do:eb};else if($.fly)nb={n:`Land`,do:eb};else if($.deck)nb={n:`Take the lift down`,do:()=>{g6(0)}};else if($.sit||$.scope||$.esc?.lift)nb=Q.act();else{let e=1e9;for(let[t,n,r,i,a,o]of ib){if(o!==($.floor||void 0)||$.esc)continue;let s=Math.hypot($.x-t,$.z-n);if(s<r&&s<e){let t=typeof i==`function`?i():i;t&&(e=s,nb={n:t,do:a})}}nb??=Q.act()}let a=J(`#prompt`);a.hidden=!nb,nb&&a.textContent!==nb.n&&(a.textContent=nb.n),rb=$.ride||$.fly?null:Q.away();let o=J(`#away`);o.hidden=!rb||nb?.n===rb.n,rb&&o.textContent!==rb.n&&(o.textContent=rb.n)}var ex=e=>e/2/Math.tan(X.fov*Math.PI/360)*p2.q.shape;function tx(e,t){Y.info.reset(),V.time.value=t%3600,t3.update(e),n4.update(e,t3,i3&&!$.ride&&!$.fly&&!$.deck&&!$.floor&&!$.esc?$:null,r4.a),$.ghost=!!($.ride||$.fly||$.sit||$.floor||$.esc||!i3),r4.rain=V.rain.value>.3?2:+(V.snow.value>.5),r4.update(e,t3,$,t4.chars),g8(e,t),X.updateMatrixWorld(!0),V.eye.value.copy(X.position),c8.setFromProjectionMatrix(l8.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse)),c8.planes.forEach((e,t)=>s8[t].copy(e)),Q.update(e,X,n6());{let t=g2.mFinal.uniforms.aoLow;t.value+=((Q.mart.was?.62:0)-t.value)*Math.min(1,e*4)}p4?.update(X.position,r4.a,n4,$);let n=n4.riders(X.position,t);lg(e,t,[r4.a,n,Q.list,Q.diners],X.position,i3&&!$.fly),t4.draw([r4.a,n,Q.list,Q.diners],X.position,s8,p2.q.lod,ex(g2.h)),l4.update(r4.a,t4.chars,X.position,s8),n4.draw(X.position,s8,ex(g2.h)),o4.update(e,h2,X.position,d3),e4.sort(X.position),e4.show(X.position,s8,p2.q.near,ex(g2.h)),s4.update(r4.a.concat(Q.solid,Q.chefs,Q.cafe.staff,Q.cafe.loop,Q.mart.list,Q.rokka.list,[]),n4,X.position,s8,t),Z.update(e,{d:Math.hypot(X.position.x,X.position.z),alley:$.x<-19&&$.z>40&&$.z<57&&!$.deck||/cafe|mart/.test(Q.where()),under:X.position.z<-44&&X.position.z>-57&&X.position.y<7,ride:!!$.ride,deck:!!$.deck||$.floor===`sky`,high:Math.min(1,Math.max(0,X.position.y-3)/74)}),V.music.value.set(Z.beat,Z.per,Z.energy,Z.on);for(let e of Z.due(1.9))e.k===`fire`?c4.cue(V.time.value,$.ride||$.fly?Math.atan2(-X.getWorldDirection(o8).x,-o8.z):$.yaw,X.position,e,e.t-Z.time):e.k===`snow`&&a4.kind===`clear`&&(a4.set(`snow`),mb=1,r8());i4.update(e,Z),d4?.update(e,V.time.value,V.music.value),a4.update(e,r4.a),u4.update(e,V.time.value),f4?.update(e,X.position,r4.a,n4,$),h4?.update(e,X.position,r4.a,n4,$),g2.mFinal.uniforms.drops.value+=((f2||$.ride?0:Math.min(1,V.rain.value)*(.25+1.6*Math.max(0,$.pitch))*a8(X.position))-g2.mFinal.uniforms.drops.value)*Math.min(1,e*1.5),c4.update(V.time.value,i3&&!$.ride&&!$.fly?$.yaw:Math.atan2(-X.getWorldDirection(o8).x,-o8.z),X.position,Z.src?Z.time:void 0),(c0()<1||s0().y!==p8)&&(p8=s0().y,c4.start(V.time.value,$.yaw),f8=0,f6(`あけましておめでとう。 Happy New Year from Shibuya.`,12)),f8>=0&&f8<8&&(f8+=e/6)%1<e/6&&_2.bell(),m4?.update(X,n4,V),g4?.update(e,V,X.position,$.yaw);let r=g2.mFinal.uniforms.fade;r.value+=(1-r.value)*Math.min(1,e*3),g2.render(h2,X,e4.mirrorHide,p2.q.mirror>0&&X.position.y<34,e4.ground,(e,t)=>{e4.pick(X.position,ex(e)),t4.side(t),n4.side(t)}),a3&&(a3=!1,nx()),i3&&_8(e);let i=0;for(let e of r4.a)Math.abs(e.x-X.position.x)+Math.abs(e.z-X.position.z)<13&&i++;let a=n4.trainX<260?Math.max(0,1-Math.hypot((n4.trainDir??1)*(n4.trainX-50)-X.position.x,-50-X.position.z)/105):0;_2.update(e,{inside:Q.where(),people:i,y:X.position.y,rain:V.rain.value,train:a,walk:t3.walk||t3.flashing,mid:Math.hypot(X.position.x,X.position.z),tree:Math.hypot(X.position.x-25.5,X.position.z-24.2),song:{bed:Z.bed&&Z.bedOn?1:0,on:Z.on,beat:Z.beat,tonic:Z.tonic??74}})}function nx(){_2.shutter();let e=document.createElement(`canvas`),t=Y.domElement;e.width=t.width,e.height=t.height;let n=e.getContext(`2d`);n.drawImage(t,0,0);let r=Math.round(e.height*.028);n.font=`700 ${r}px "Hiragino Sans",system-ui`,n.fillStyle=`rgba(255,255,255,.92)`,n.shadowColor=`#000`,n.shadowBlur=r*.6;let i=s0();n.fillText(`渋谷  ${i.y}.${i.m}.${i.d}`,r*1.4,e.height-r*1.4),e.toBlob(e=>{let t=URL.createObjectURL(e);J(`#shot`).src=t,J(`#save`).href=t,p6(`#d-shot`)},`image/jpeg`,.93)}if(Y.setAnimationLoop(()=>{let e=Math.min(.05,u8.getDelta());!r3&&i4&&r4&&e3&&!t2.has(`hold`)&&(tx(e,u8.elapsedTime),i3&&!document.hidden&&p2.struggling(performance.now())&&f6(e2?`Running slowly? Lighter graphics are in Things to do.`:`Running slowly? Press H for lighter graphics.`,9))}),Y.isGPU){let e=setInterval(()=>{window.__shibuya?clearInterval(e):nr()>9e4&&(clearInterval(e),l2(`it took too long to get ready`))},3e3)}(async function(){o4=new oy(Y,{size:p2.q.env,width:p2.q.env*2}),c4=new fy,h2.add(c4.group),c4.boom=e=>_2.boom(e*(Z.on>.5?.28:1)),c4.hiss=()=>_2.hiss(),a4=new h0(m2),h2.add(a4.group),e4=new ei;let e=new c_,t=new d0;await Promise.all([e4.load(c3,m2),e.load(c3,{max:m2.people,near:!f2})]),t4=e,i4=await t.load(e4,c3),n4=await new a1().load(e4,c3,{density:m2.density,chars:t4.chars}),n4.onTrain=()=>{},s4=new cy(e4),l4=new ah,u4=new _y(m2,s4.L),h2.add(e4.group,t4.group,i4.group,n4.group,s4.group,l4.group,u4.group),e4.mirrorHide.push(...u4.rain,...u4.snow,u4.leaves),r4=new r0(Math.round(+m2.people),e4.grid);for(let[e,t]of[[-23,21],[-26,20.5],[-24,26],[-29,20],[-21,28],[-31,26],[-22,34],[-27,31]]){let n=r4.make(.9);Object.assign(n,{role:`stand`,x:e,z:t,yaw:Math.atan2(-e,-t)+Math.random()-.5,clip:[`idle`,`phone`,`talk`,`look`][Math.floor(Math.random()*4)],deck:!0}),r4.a.push(n)}if(r4.all=r4.a,Q=new ny({world:e4,scene:h2,people:t4,crowd:r4,sound:_2,me:$,ui:db}),e4.mirrorHide.push(Q.group),Y.isGPU){let{Live:e}=await ni(async()=>{let{Live:e}=await import(`./live-bQgJN6kt.js`);return{Live:e}},__vite__mapDeps([9,2,1,3,4]),import.meta.url),{neon:t}=await ni(async()=>{let{neon:e}=await import(`./neon-DbNQl8Zy.js`);return{neon:e}},__vite__mapDeps([10,5,1]),import.meta.url),n=t(e4,V);d4=new e(Y,{screens:i4,world:e4,scene:h2,signs:n.lights}),d4.signs=n.signs;let{Movers:r}=await ni(async()=>{let{Movers:e}=await import(`./movers-Er8Ad7zy.js`);return{Movers:e}},__vite__mapDeps([11,3,4,1]),import.meta.url);p4=new r(Y);let{Haze:i}=await ni(async()=>{let{Haze:e}=await import(`./haze-T5hd9qVt.js`);return{Haze:e}},[],import.meta.url);m4=new i(Y,{live:d4,movers:p4,post:g2,lamps:s4.L});let{Water:a}=await ni(async()=>{let{Water:e}=await import(`./water-D8xxliKW.js`);return{Water:e}},__vite__mapDeps([12,6,7,4,1,2,3]),import.meta.url);h4=new a(Y,{air:u4,world:e4});let{Smoke:o}=await ni(async()=>{let{Smoke:e}=await import(`./smoke-D1raPbtc.js`);return{Smoke:e}},__vite__mapDeps([13,1]),import.meta.url);g4=new o(Y,{fire:c4,post:g2});let{Bounce:s}=await ni(async()=>{let{Bounce:e}=await import(`./bounce-DunDa7JK.js`);return{Bounce:e}},__vite__mapDeps([14,8,1]),import.meta.url);_4=new s(Y,{post:g2,U:V}),e3=!0,[`R`,`G`,`B`].forEach((e,t)=>{V[`live`+e].value=d4.grid[t].t});let{Snow:c}=await ni(async()=>{let{Snow:e}=await import(`./snow-DV-CXMKU.js`);return{Snow:e}},__vite__mapDeps([15,7,4,1,2,3]),import.meta.url);f4=new c(Y,{live:d4,air:u4,world:e4})}for(let e=0;e<160;e++)n4.update(.1,t3);p3(!1),await f3(),o4.all(h2,new F($.x,1.7,$.z),d3),J(`#enter`).disabled=!1,J(`#enter-text`).textContent=`Step into the crossing`,J(`#how`).textContent=d2?`Your browser isn’t using your graphics card, so this will be slow. Turn on graphics acceleration in its settings, then restart it.`:e2?`Drag to look around. Use Things to do to get about.`:`W A S D to walk, trackpad or mouse to look, E to use things, Shift to hurry, Esc to `+(o6?`leave full screen.`:`free the pointer.`),window.__shibuya={inside:Q,live:d4,flakes:f4,movers:p4,haze:m4,water:h4,smoke:g4,bounce:_4,env:o4,air:u4,umb:l4,shade:s4,fire:c4,people:t4,me:$,sig:t3,crowd:r4,traffic:n4,weather:a4,world:e4,post:g2,U:V,renderer:Y,scene:h2,camera:X,screens:i4,q:m2,frame:tx,sound:_2,music:Z,goto:g6,ownSong:_b,qual:p2,detail:p3}})().then(()=>{try{sessionStorage.removeItem(`shibuya-fresh`)}catch{}}).catch(e=>{if(console.error(e),!ii()){if(Y.isGPU)return l2(e.message);J(`#enter-text`).textContent=`Something didn’t load. Refresh to try again.`}});