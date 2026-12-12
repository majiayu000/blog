/*! Three.js
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{var vW="180";var fW=0,MQ=1,yW=2;var LQ=1,hW=2,M7=3,Y8=0,p6=1,L7=2,e7=0,c8=1,VQ=2,kQ=3,BQ=4,xW=5,X8=100,bW=101,gW=102,pW=103,lW=104,dW=200,uW=201,mW=202,cW=203,nW=204,sW=205,oW=206,iW=207,aW=208,rW=209,tW=210,eW=211,JH=212,QH=213,ZH=214,p1=0,l1=1,d1=2,n8=3,u1=4,m1=5,c1=6,n1=7,WH=0,HH=1,$H=2,y7=0,KH=1,YH=2,XH=3,UH=4,GH=5,EH=6,NH=7;var U8=301,L9=302,s1=303,o1=304,s8=306,qH=1000,DH=1001,OH=1002,G8=1003,FH=1004;var o8=1005;var V9=1006,i1=1007;var E8=1008;var J9=1009,RH=1010,MH=1011,i8=1012,_Q=1013,N8=1014,Q9=1015,a8=1016,CQ=1017,zQ=1018,q8=1020,LH=35902,VH=35899,kH=1021,BH=1022,V7=1023,a1=1026,r8=1027,_H=1028,PQ=1029,CH=1030,IQ=1031;var wQ=1033,r1=33776,t1=33777,e1=33778,JJ=33779,TQ=35840,AQ=35841,SQ=35842,jQ=35843,vQ=36196,fQ=37492,yQ=37496,hQ=37808,xQ=37809,bQ=37810,gQ=37811,pQ=37812,lQ=37813,dQ=37814,uQ=37815,mQ=37816,cQ=37817,nQ=37818,sQ=37819,oQ=37820,iQ=37821,aQ=36492,rQ=36494,tQ=36495,eQ=36283,JZ=36284,QZ=36285,ZZ=36286;var zH=3201;var PH=0,IH=1,k9="",wH="srgb",t8="srgb-linear",WZ="linear",D6="srgb";var TH=512,AH=513,SH=514,HZ=515,jH=516,vH=517,fH=518,yH=519;var QJ=35048;var $Z="300 es",KZ=2000;class Z9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let Z=this._listeners;if(Z[J]===void 0)Z[J]=[];if(Z[J].indexOf(Q)===-1)Z[J].push(Q)}hasEventListener(J,Q){let Z=this._listeners;if(Z===void 0)return!1;return Z[J]!==void 0&&Z[J].indexOf(Q)!==-1}removeEventListener(J,Q){let Z=this._listeners;if(Z===void 0)return;let W=Z[J];if(W!==void 0){let H=W.indexOf(Q);if(H!==-1)W.splice(H,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let Z=Q[J.type];if(Z!==void 0){J.target=this;let W=Z.slice(0);for(let H=0,$=W.length;H<$;H++)W[H].call(this,J);J.target=null}}}var v6=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cJ=Math.PI/180,g1=180/Math.PI;function e8(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,W=Math.random()*4294967295|0;return(v6[J&255]+v6[J>>8&255]+v6[J>>16&255]+v6[J>>24&255]+"-"+v6[Q&255]+v6[Q>>8&255]+"-"+v6[Q>>16&15|64]+v6[Q>>24&255]+"-"+v6[Z&63|128]+v6[Z>>8&255]+"-"+v6[Z>>16&255]+v6[Z>>24&255]+v6[W&255]+v6[W>>8&255]+v6[W>>16&255]+v6[W>>24&255]).toLowerCase()}function a0(J,Q,Z){return Math.max(Q,Math.min(Z,J))}function VK(J,Q){return(J%Q+Q)%Q}function nJ(J,Q,Z){return(1-Z)*J+Z*Q}function h8(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw Error("Invalid component type.")}}function m6(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw Error("Invalid component type.")}}class J6{constructor(J=0,Q=0){J6.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,Z=this.y,W=J.elements;return this.x=W[0]*Q+W[3]*Z+W[6],this.y=W[1]*Q+W[4]*Z+W[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=a0(this.x,J.x,Q.x),this.y=a0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=a0(this.x,J,Q),this.y=a0(this.y,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(a0(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(a0(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y;return Q*Q+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let Z=Math.cos(Q),W=Math.sin(Q),H=this.x-J.x,$=this.y-J.y;return this.x=H*Z-$*W+J.x,this.y=H*W+$*Z+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class k7{constructor(J=0,Q=0,Z=0,W=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=Z,this._w=W}static slerpFlat(J,Q,Z,W,H,$,K){let Y=Z[W+0],U=Z[W+1],X=Z[W+2],G=Z[W+3],N=H[$+0],E=H[$+1],q=H[$+2],L=H[$+3];if(K===0){J[Q+0]=Y,J[Q+1]=U,J[Q+2]=X,J[Q+3]=G;return}if(K===1){J[Q+0]=N,J[Q+1]=E,J[Q+2]=q,J[Q+3]=L;return}if(G!==L||Y!==N||U!==E||X!==q){let M=1-K,O=Y*N+U*E+X*q+G*L,D=O>=0?1:-1,z=1-O*O;if(z>Number.EPSILON){let P=Math.sqrt(z),A=Math.atan2(P,O*D);M=Math.sin(M*A)/P,K=Math.sin(K*A)/P}let _=K*D;if(Y=Y*M+N*_,U=U*M+E*_,X=X*M+q*_,G=G*M+L*_,M===1-K){let P=1/Math.sqrt(Y*Y+U*U+X*X+G*G);Y*=P,U*=P,X*=P,G*=P}}J[Q]=Y,J[Q+1]=U,J[Q+2]=X,J[Q+3]=G}static multiplyQuaternionsFlat(J,Q,Z,W,H,$){let K=Z[W],Y=Z[W+1],U=Z[W+2],X=Z[W+3],G=H[$],N=H[$+1],E=H[$+2],q=H[$+3];return J[Q]=K*q+X*G+Y*E-U*N,J[Q+1]=Y*q+X*N+U*G-K*E,J[Q+2]=U*q+X*E+K*N-Y*G,J[Q+3]=X*q-K*G-Y*N-U*E,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,Z,W){return this._x=J,this._y=Q,this._z=Z,this._w=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:Z,_y:W,_z:H,_order:$}=J,K=Math.cos,Y=Math.sin,U=K(Z/2),X=K(W/2),G=K(H/2),N=Y(Z/2),E=Y(W/2),q=Y(H/2);switch($){case"XYZ":this._x=N*X*G+U*E*q,this._y=U*E*G-N*X*q,this._z=U*X*q+N*E*G,this._w=U*X*G-N*E*q;break;case"YXZ":this._x=N*X*G+U*E*q,this._y=U*E*G-N*X*q,this._z=U*X*q-N*E*G,this._w=U*X*G+N*E*q;break;case"ZXY":this._x=N*X*G-U*E*q,this._y=U*E*G+N*X*q,this._z=U*X*q+N*E*G,this._w=U*X*G-N*E*q;break;case"ZYX":this._x=N*X*G-U*E*q,this._y=U*E*G+N*X*q,this._z=U*X*q-N*E*G,this._w=U*X*G+N*E*q;break;case"YZX":this._x=N*X*G+U*E*q,this._y=U*E*G+N*X*q,this._z=U*X*q-N*E*G,this._w=U*X*G-N*E*q;break;case"XZY":this._x=N*X*G-U*E*q,this._y=U*E*G-N*X*q,this._z=U*X*q+N*E*G,this._w=U*X*G+N*E*q;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+$)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let Z=Q/2,W=Math.sin(Z);return this._x=J.x*W,this._y=J.y*W,this._z=J.z*W,this._w=Math.cos(Z),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,Z=Q[0],W=Q[4],H=Q[8],$=Q[1],K=Q[5],Y=Q[9],U=Q[2],X=Q[6],G=Q[10],N=Z+K+G;if(N>0){let E=0.5/Math.sqrt(N+1);this._w=0.25/E,this._x=(X-Y)*E,this._y=(H-U)*E,this._z=($-W)*E}else if(Z>K&&Z>G){let E=2*Math.sqrt(1+Z-K-G);this._w=(X-Y)/E,this._x=0.25*E,this._y=(W+$)/E,this._z=(H+U)/E}else if(K>G){let E=2*Math.sqrt(1+K-Z-G);this._w=(H-U)/E,this._x=(W+$)/E,this._y=0.25*E,this._z=(Y+X)/E}else{let E=2*Math.sqrt(1+G-Z-K);this._w=($-W)/E,this._x=(H+U)/E,this._y=(Y+X)/E,this._z=0.25*E}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let Z=J.dot(Q)+1;if(Z<0.00000001)if(Z=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=Z;else this._x=0,this._y=-J.z,this._z=J.y,this._w=Z;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=Z;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(a0(this.dot(J),-1,1)))}rotateTowards(J,Q){let Z=this.angleTo(J);if(Z===0)return this;let W=Math.min(1,Q/Z);return this.slerp(J,W),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:Z,_y:W,_z:H,_w:$}=J,K=Q._x,Y=Q._y,U=Q._z,X=Q._w;return this._x=Z*X+$*K+W*U-H*Y,this._y=W*X+$*Y+H*K-Z*U,this._z=H*X+$*U+Z*Y-W*K,this._w=$*X-Z*K-W*Y-H*U,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let Z=this._x,W=this._y,H=this._z,$=this._w,K=$*J._w+Z*J._x+W*J._y+H*J._z;if(K<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,K=-K;else this.copy(J);if(K>=1)return this._w=$,this._x=Z,this._y=W,this._z=H,this;let Y=1-K*K;if(Y<=Number.EPSILON){let E=1-Q;return this._w=E*$+Q*this._w,this._x=E*Z+Q*this._x,this._y=E*W+Q*this._y,this._z=E*H+Q*this._z,this.normalize(),this}let U=Math.sqrt(Y),X=Math.atan2(U,K),G=Math.sin((1-Q)*X)/U,N=Math.sin(Q*X)/U;return this._w=$*G+this._w*N,this._x=Z*G+this._x*N,this._y=W*G+this._y*N,this._z=H*G+this._z*N,this._onChangeCallback(),this}slerpQuaternions(J,Q,Z){return this.copy(J).slerp(Q,Z)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),Z=Math.random(),W=Math.sqrt(1-Z),H=Math.sqrt(Z);return this.set(W*Math.sin(J),W*Math.cos(J),H*Math.sin(Q),H*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class p{constructor(J=0,Q=0,Z=0){p.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=Z}set(J,Q,Z){if(Z===void 0)Z=this.z;return this.x=J,this.y=Q,this.z=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(NW.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(NW.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,Z=this.y,W=this.z,H=J.elements;return this.x=H[0]*Q+H[3]*Z+H[6]*W,this.y=H[1]*Q+H[4]*Z+H[7]*W,this.z=H[2]*Q+H[5]*Z+H[8]*W,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,Z=this.y,W=this.z,H=J.elements,$=1/(H[3]*Q+H[7]*Z+H[11]*W+H[15]);return this.x=(H[0]*Q+H[4]*Z+H[8]*W+H[12])*$,this.y=(H[1]*Q+H[5]*Z+H[9]*W+H[13])*$,this.z=(H[2]*Q+H[6]*Z+H[10]*W+H[14])*$,this}applyQuaternion(J){let Q=this.x,Z=this.y,W=this.z,H=J.x,$=J.y,K=J.z,Y=J.w,U=2*($*W-K*Z),X=2*(K*Q-H*W),G=2*(H*Z-$*Q);return this.x=Q+Y*U+$*G-K*X,this.y=Z+Y*X+K*U-H*G,this.z=W+Y*G+H*X-$*U,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,Z=this.y,W=this.z,H=J.elements;return this.x=H[0]*Q+H[4]*Z+H[8]*W,this.y=H[1]*Q+H[5]*Z+H[9]*W,this.z=H[2]*Q+H[6]*Z+H[10]*W,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=a0(this.x,J.x,Q.x),this.y=a0(this.y,J.y,Q.y),this.z=a0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=a0(this.x,J,Q),this.y=a0(this.y,J,Q),this.z=a0(this.z,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(a0(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:Z,y:W,z:H}=J,$=Q.x,K=Q.y,Y=Q.z;return this.x=W*Y-H*K,this.y=H*$-Z*Y,this.z=Z*K-W*$,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let Z=J.dot(this)/Q;return this.copy(J).multiplyScalar(Z)}projectOnPlane(J){return sJ.copy(this).projectOnVector(J),this.sub(sJ)}reflect(J){return this.sub(sJ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(a0(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y,W=this.z-J.z;return Q*Q+Z*Z+W*W}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,Z){let W=Math.sin(Q)*J;return this.x=W*Math.sin(Z),this.y=Math.cos(Q)*J,this.z=W*Math.cos(Z),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,Z){return this.x=J*Math.sin(Q),this.y=Z,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),Z=this.setFromMatrixColumn(J,1).length(),W=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=Z,this.z=W,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,Z=Math.sqrt(1-Q*Q);return this.x=Z*Math.cos(J),this.y=Q,this.z=Z*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var sJ=new p,NW=new k7;class n0{constructor(J,Q,Z,W,H,$,K,Y,U){if(n0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,Z,W,H,$,K,Y,U)}set(J,Q,Z,W,H,$,K,Y,U){let X=this.elements;return X[0]=J,X[1]=W,X[2]=K,X[3]=Q,X[4]=H,X[5]=Y,X[6]=Z,X[7]=$,X[8]=U,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],this}extractBasis(J,Q,Z){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),Z.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,W=Q.elements,H=this.elements,$=Z[0],K=Z[3],Y=Z[6],U=Z[1],X=Z[4],G=Z[7],N=Z[2],E=Z[5],q=Z[8],L=W[0],M=W[3],O=W[6],D=W[1],z=W[4],_=W[7],P=W[2],A=W[5],T=W[8];return H[0]=$*L+K*D+Y*P,H[3]=$*M+K*z+Y*A,H[6]=$*O+K*_+Y*T,H[1]=U*L+X*D+G*P,H[4]=U*M+X*z+G*A,H[7]=U*O+X*_+G*T,H[2]=N*L+E*D+q*P,H[5]=N*M+E*z+q*A,H[8]=N*O+E*_+q*T,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[1],W=J[2],H=J[3],$=J[4],K=J[5],Y=J[6],U=J[7],X=J[8];return Q*$*X-Q*K*U-Z*H*X+Z*K*Y+W*H*U-W*$*Y}invert(){let J=this.elements,Q=J[0],Z=J[1],W=J[2],H=J[3],$=J[4],K=J[5],Y=J[6],U=J[7],X=J[8],G=X*$-K*U,N=K*Y-X*H,E=U*H-$*Y,q=Q*G+Z*N+W*E;if(q===0)return this.set(0,0,0,0,0,0,0,0,0);let L=1/q;return J[0]=G*L,J[1]=(W*U-X*Z)*L,J[2]=(K*Z-W*$)*L,J[3]=N*L,J[4]=(X*Q-W*Y)*L,J[5]=(W*H-K*Q)*L,J[6]=E*L,J[7]=(Z*Y-U*Q)*L,J[8]=($*Q-Z*H)*L,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,Z,W,H,$,K){let Y=Math.cos(H),U=Math.sin(H);return this.set(Z*Y,Z*U,-Z*(Y*$+U*K)+$+J,-W*U,W*Y,-W*(-U*$+Y*K)+K+Q,0,0,1),this}scale(J,Q){return this.premultiply(oJ.makeScale(J,Q)),this}rotate(J){return this.premultiply(oJ.makeRotation(-J)),this}translate(J,Q){return this.premultiply(oJ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,Z,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,Z=J.elements;for(let W=0;W<9;W++)if(Q[W]!==Z[W])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<9;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var oJ=new n0;function YZ(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function u8(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function hH(){let J=u8("canvas");return J.style.display="block",J}var qW={};function K8(J){if(J in qW)return;qW[J]=!0,console.warn(J)}function xH(J,Q,Z){return new Promise(function(W,H){function $(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:H();break;case J.TIMEOUT_EXPIRED:setTimeout($,Z);break;default:W()}}setTimeout($,Z)})}var DW=new n0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),OW=new n0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function kK(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(H,$,K){if(this.enabled===!1||$===K||!$||!K)return H;if(this.spaces[$].transfer==="srgb")H.r=f7(H.r),H.g=f7(H.g),H.b=f7(H.b);if(this.spaces[$].primaries!==this.spaces[K].primaries)H.applyMatrix3(this.spaces[$].toXYZ),H.applyMatrix3(this.spaces[K].fromXYZ);if(this.spaces[K].transfer==="srgb")H.r=$8(H.r),H.g=$8(H.g),H.b=$8(H.b);return H},workingToColorSpace:function(H,$){return this.convert(H,this.workingColorSpace,$)},colorSpaceToWorking:function(H,$){return this.convert(H,$,this.workingColorSpace)},getPrimaries:function(H){return this.spaces[H].primaries},getTransfer:function(H){if(H==="")return"linear";return this.spaces[H].transfer},getToneMappingMode:function(H){return this.spaces[H].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(H,$=this.workingColorSpace){return H.fromArray(this.spaces[$].luminanceCoefficients)},define:function(H){Object.assign(this.spaces,H)},_getMatrix:function(H,$,K){return H.copy(this.spaces[$].toXYZ).multiply(this.spaces[K].fromXYZ)},_getDrawingBufferColorSpace:function(H){return this.spaces[H].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(H=this.workingColorSpace){return this.spaces[H].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(H,$){return K8("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),J.workingToColorSpace(H,$)},toWorkingColorSpace:function(H,$){return K8("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),J.colorSpaceToWorking(H,$)}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],Z=[0.2126,0.7152,0.0722],W=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:W,transfer:"linear",toXYZ:DW,fromXYZ:OW,luminanceCoefficients:Z,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:W,transfer:"srgb",toXYZ:DW,fromXYZ:OW,luminanceCoefficients:Z,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var Q6=kK();function f7(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function $8(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var n9;class XZ{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let Z;if(J instanceof HTMLCanvasElement)Z=J;else{if(n9===void 0)n9=u8("canvas");n9.width=J.width,n9.height=J.height;let W=n9.getContext("2d");if(J instanceof ImageData)W.putImageData(J,0,0);else W.drawImage(J,0,0,J.width,J.height);Z=n9}return Z.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=u8("canvas");Q.width=J.width,Q.height=J.height;let Z=Q.getContext("2d");Z.drawImage(J,0,0,J.width,J.height);let W=Z.getImageData(0,0,J.width,J.height),H=W.data;for(let $=0;$<H.length;$++)H[$]=f7(H[$]/255)*255;return Z.putImageData(W,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let Z=0;Z<Q.length;Z++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[Z]=Math.floor(f7(Q[Z]/255)*255);else Q[Z]=f7(Q[Z]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var BK=0;class J1{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:BK++}),this.uuid=e8(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(Q instanceof VideoFrame)J.set(Q.displayHeight,Q.displayWidth,0);else if(Q!==null)J.set(Q.width,Q.height,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let Z={uuid:this.uuid,url:""},W=this.data;if(W!==null){let H;if(Array.isArray(W)){H=[];for(let $=0,K=W.length;$<K;$++)if(W[$].isDataTexture)H.push(iJ(W[$].image));else H.push(iJ(W[$]))}else H=iJ(W);Z.url=H}if(!Q)J.images[this.uuid]=Z;return Z}}function iJ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return XZ.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var _K=0,aJ=new p;class y6 extends Z9{constructor(J=y6.DEFAULT_IMAGE,Q=y6.DEFAULT_MAPPING,Z=1001,W=1001,H=1006,$=1008,K=1023,Y=1009,U=y6.DEFAULT_ANISOTROPY,X=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:_K++}),this.uuid=e8(),this.name="",this.source=new J1(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=Z,this.wrapT=W,this.magFilter=H,this.minFilter=$,this.anisotropy=U,this.format=K,this.internalFormat=null,this.type=Y,this.offset=new J6(0,0),this.repeat=new J6(1,1),this.center=new J6(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new n0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=X,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(aJ).x}get height(){return this.source.getSize(aJ).y}get depth(){return this.source.getSize(aJ).z}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let Z=J[Q];if(Z===void 0){console.warn(`THREE.Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){console.warn(`THREE.Texture.setValues(): property '${Q}' does not exist.`);continue}if(W&&Z&&(W.isVector2&&Z.isVector2))W.copy(Z);else if(W&&Z&&(W.isVector3&&Z.isVector3))W.copy(Z);else if(W&&Z&&(W.isMatrix3&&Z.isMatrix3))W.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let Z={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(!Q)J.textures[this.uuid]=Z;return Z}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}y6.DEFAULT_IMAGE=null;y6.DEFAULT_MAPPING=300;y6.DEFAULT_ANISOTROPY=1;class L6{constructor(J=0,Q=0,Z=0,W=1){L6.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=Z,this.w=W}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,Z,W){return this.x=J,this.y=Q,this.z=Z,this.w=W,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,Z=this.y,W=this.z,H=this.w,$=J.elements;return this.x=$[0]*Q+$[4]*Z+$[8]*W+$[12]*H,this.y=$[1]*Q+$[5]*Z+$[9]*W+$[13]*H,this.z=$[2]*Q+$[6]*Z+$[10]*W+$[14]*H,this.w=$[3]*Q+$[7]*Z+$[11]*W+$[15]*H,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,Z,W,H,$=0.01,K=0.1,Y=J.elements,U=Y[0],X=Y[4],G=Y[8],N=Y[1],E=Y[5],q=Y[9],L=Y[2],M=Y[6],O=Y[10];if(Math.abs(X-N)<0.01&&Math.abs(G-L)<0.01&&Math.abs(q-M)<0.01){if(Math.abs(X+N)<0.1&&Math.abs(G+L)<0.1&&Math.abs(q+M)<0.1&&Math.abs(U+E+O-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let z=(U+1)/2,_=(E+1)/2,P=(O+1)/2,A=(X+N)/4,T=(G+L)/4,w=(q+M)/4;if(z>_&&z>P)if(z<0.01)Z=0,W=0.707106781,H=0.707106781;else Z=Math.sqrt(z),W=A/Z,H=T/Z;else if(_>P)if(_<0.01)Z=0.707106781,W=0,H=0.707106781;else W=Math.sqrt(_),Z=A/W,H=w/W;else if(P<0.01)Z=0.707106781,W=0.707106781,H=0;else H=Math.sqrt(P),Z=T/H,W=w/H;return this.set(Z,W,H,Q),this}let D=Math.sqrt((M-q)*(M-q)+(G-L)*(G-L)+(N-X)*(N-X));if(Math.abs(D)<0.001)D=1;return this.x=(M-q)/D,this.y=(G-L)/D,this.z=(N-X)/D,this.w=Math.acos((U+E+O-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=a0(this.x,J.x,Q.x),this.y=a0(this.y,J.y,Q.y),this.z=a0(this.z,J.z,Q.z),this.w=a0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=a0(this.x,J,Q),this.y=a0(this.y,J,Q),this.z=a0(this.z,J,Q),this.w=a0(this.w,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(a0(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this.w=J.w+(Q.w-J.w)*Z,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class UZ extends Z9{constructor(J=1,Q=1,Z={}){super();Z=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},Z),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=Z.depth,this.scissor=new L6(0,0,J,Q),this.scissorTest=!1,this.viewport=new L6(0,0,J,Q);let W={width:J,height:Q,depth:Z.depth},H=new y6(W);this.textures=[];let $=Z.count;for(let K=0;K<$;K++)this.textures[K]=H.clone(),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;this._setTextureOptions(Z),this.depthBuffer=Z.depthBuffer,this.stencilBuffer=Z.stencilBuffer,this.resolveDepthBuffer=Z.resolveDepthBuffer,this.resolveStencilBuffer=Z.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=Z.depthTexture,this.samples=Z.samples,this.multiview=Z.multiview}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let Z=0;Z<this.textures.length;Z++)this.textures[Z].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,Z=1){if(this.width!==J||this.height!==Q||this.depth!==Z){this.width=J,this.height=Q,this.depth=Z;for(let W=0,H=this.textures.length;W<H;W++)this.textures[W].image.width=J,this.textures[W].image.height=Q,this.textures[W].image.depth=Z,this.textures[W].isArrayTexture=this.textures[W].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,Z=J.textures.length;Q<Z;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let W=Object.assign({},J.textures[Q].image);this.textures[Q].source=new J1(W)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class h7 extends UZ{constructor(J=1,Q=1,Z={}){super(J,Q,Z);this.isWebGLRenderTarget=!0}}class ZJ extends y6{constructor(J=null,Q=1,Z=1,W=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:Z,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class GZ extends y6{constructor(J=null,Q=1,Z=1,W=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:Z,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class x7{constructor(J=new p(1/0,1/0,1/0),Q=new p(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q+=3)this.expandByPoint(G7.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,Z=J.count;Q<Z;Q++)this.expandByPoint(G7.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let Z=G7.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(Z),this.max.copy(J).add(Z),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let Z=J.geometry;if(Z!==void 0){let H=Z.getAttribute("position");if(Q===!0&&H!==void 0&&J.isInstancedMesh!==!0)for(let $=0,K=H.count;$<K;$++){if(J.isMesh===!0)J.getVertexPosition($,G7);else G7.fromBufferAttribute(H,$);G7.applyMatrix4(J.matrixWorld),this.expandByPoint(G7)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();L1.copy(J.boundingBox)}else{if(Z.boundingBox===null)Z.computeBoundingBox();L1.copy(Z.boundingBox)}L1.applyMatrix4(J.matrixWorld),this.union(L1)}}let W=J.children;for(let H=0,$=W.length;H<$;H++)this.expandByObject(W[H],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,G7),G7.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,Z;if(J.normal.x>0)Q=J.normal.x*this.min.x,Z=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,Z=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,Z+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,Z+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,Z+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,Z+=J.normal.z*this.min.z;return Q<=-J.constant&&Z>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(x8),V1.subVectors(this.max,x8),s9.subVectors(J.a,x8),o9.subVectors(J.b,x8),i9.subVectors(J.c,x8),n7.subVectors(o9,s9),s7.subVectors(i9,o9),O9.subVectors(s9,i9);let Q=[0,-n7.z,n7.y,0,-s7.z,s7.y,0,-O9.z,O9.y,n7.z,0,-n7.x,s7.z,0,-s7.x,O9.z,0,-O9.x,-n7.y,n7.x,0,-s7.y,s7.x,0,-O9.y,O9.x,0];if(!rJ(Q,s9,o9,i9,V1))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!rJ(Q,s9,o9,i9,V1))return!1;return k1.crossVectors(n7,s7),Q=[k1.x,k1.y,k1.z],rJ(Q,s9,o9,i9,V1)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,G7).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(G7).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return w7[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),w7[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),w7[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),w7[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),w7[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),w7[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),w7[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),w7[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(w7),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var w7=[new p,new p,new p,new p,new p,new p,new p,new p],G7=new p,L1=new x7,s9=new p,o9=new p,i9=new p,n7=new p,s7=new p,O9=new p,x8=new p,V1=new p,k1=new p,F9=new p;function rJ(J,Q,Z,W,H){for(let $=0,K=J.length-3;$<=K;$+=3){F9.fromArray(J,$);let Y=H.x*Math.abs(F9.x)+H.y*Math.abs(F9.y)+H.z*Math.abs(F9.z),U=Q.dot(F9),X=Z.dot(F9),G=W.dot(F9);if(Math.max(-Math.max(U,X,G),Math.min(U,X,G))>Y)return!1}return!0}var CK=new x7,b8=new p,tJ=new p;class B9{constructor(J=new p,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let Z=this.center;if(Q!==void 0)Z.copy(Q);else CK.setFromPoints(J).getCenter(Z);let W=0;for(let H=0,$=J.length;H<$;H++)W=Math.max(W,Z.distanceToSquared(J[H]));return this.radius=Math.sqrt(W),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let Z=this.center.distanceToSquared(J);if(Q.copy(J),Z>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;b8.subVectors(J,this.center);let Q=b8.lengthSq();if(Q>this.radius*this.radius){let Z=Math.sqrt(Q),W=(Z-this.radius)*0.5;this.center.addScaledVector(b8,W/Z),this.radius+=W}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else tJ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(b8.copy(J.center).add(tJ)),this.expandByPoint(b8.copy(J.center).sub(tJ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var T7=new p,eJ=new p,B1=new p,o7=new p,JQ=new p,_1=new p,QQ=new p;class EZ{constructor(J=new p,Q=new p(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,T7)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let Z=Q.dot(this.direction);if(Z<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,Z)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=T7.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return T7.copy(this.origin).addScaledVector(this.direction,Q),T7.distanceToSquared(J)}distanceSqToSegment(J,Q,Z,W){eJ.copy(J).add(Q).multiplyScalar(0.5),B1.copy(Q).sub(J).normalize(),o7.copy(this.origin).sub(eJ);let H=J.distanceTo(Q)*0.5,$=-this.direction.dot(B1),K=o7.dot(this.direction),Y=-o7.dot(B1),U=o7.lengthSq(),X=Math.abs(1-$*$),G,N,E,q;if(X>0)if(G=$*Y-K,N=$*K-Y,q=H*X,G>=0)if(N>=-q)if(N<=q){let L=1/X;G*=L,N*=L,E=G*(G+$*N+2*K)+N*($*G+N+2*Y)+U}else N=H,G=Math.max(0,-($*N+K)),E=-G*G+N*(N+2*Y)+U;else N=-H,G=Math.max(0,-($*N+K)),E=-G*G+N*(N+2*Y)+U;else if(N<=-q)G=Math.max(0,-(-$*H+K)),N=G>0?-H:Math.min(Math.max(-H,-Y),H),E=-G*G+N*(N+2*Y)+U;else if(N<=q)G=0,N=Math.min(Math.max(-H,-Y),H),E=N*(N+2*Y)+U;else G=Math.max(0,-($*H+K)),N=G>0?H:Math.min(Math.max(-H,-Y),H),E=-G*G+N*(N+2*Y)+U;else N=$>0?-H:H,G=Math.max(0,-($*N+K)),E=-G*G+N*(N+2*Y)+U;if(Z)Z.copy(this.origin).addScaledVector(this.direction,G);if(W)W.copy(eJ).addScaledVector(B1,N);return E}intersectSphere(J,Q){T7.subVectors(J.center,this.origin);let Z=T7.dot(this.direction),W=T7.dot(T7)-Z*Z,H=J.radius*J.radius;if(W>H)return null;let $=Math.sqrt(H-W),K=Z-$,Y=Z+$;if(Y<0)return null;if(K<0)return this.at(Y,Q);return this.at(K,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let Z=-(this.origin.dot(J.normal)+J.constant)/Q;return Z>=0?Z:null}intersectPlane(J,Q){let Z=this.distanceToPlane(J);if(Z===null)return null;return this.at(Z,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let Z,W,H,$,K,Y,U=1/this.direction.x,X=1/this.direction.y,G=1/this.direction.z,N=this.origin;if(U>=0)Z=(J.min.x-N.x)*U,W=(J.max.x-N.x)*U;else Z=(J.max.x-N.x)*U,W=(J.min.x-N.x)*U;if(X>=0)H=(J.min.y-N.y)*X,$=(J.max.y-N.y)*X;else H=(J.max.y-N.y)*X,$=(J.min.y-N.y)*X;if(Z>$||H>W)return null;if(H>Z||isNaN(Z))Z=H;if($<W||isNaN(W))W=$;if(G>=0)K=(J.min.z-N.z)*G,Y=(J.max.z-N.z)*G;else K=(J.max.z-N.z)*G,Y=(J.min.z-N.z)*G;if(Z>Y||K>W)return null;if(K>Z||Z!==Z)Z=K;if(Y<W||W!==W)W=Y;if(W<0)return null;return this.at(Z>=0?Z:W,Q)}intersectsBox(J){return this.intersectBox(J,T7)!==null}intersectTriangle(J,Q,Z,W,H){JQ.subVectors(Q,J),_1.subVectors(Z,J),QQ.crossVectors(JQ,_1);let $=this.direction.dot(QQ),K;if($>0){if(W)return null;K=1}else if($<0)K=-1,$=-$;else return null;o7.subVectors(this.origin,J);let Y=K*this.direction.dot(_1.crossVectors(o7,_1));if(Y<0)return null;let U=K*this.direction.dot(JQ.cross(o7));if(U<0)return null;if(Y+U>$)return null;let X=-K*o7.dot(QQ);if(X<0)return null;return this.at(X/$,H)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class H6{constructor(J,Q,Z,W,H,$,K,Y,U,X,G,N,E,q,L,M){if(H6.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,Z,W,H,$,K,Y,U,X,G,N,E,q,L,M)}set(J,Q,Z,W,H,$,K,Y,U,X,G,N,E,q,L,M){let O=this.elements;return O[0]=J,O[4]=Q,O[8]=Z,O[12]=W,O[1]=H,O[5]=$,O[9]=K,O[13]=Y,O[2]=U,O[6]=X,O[10]=G,O[14]=N,O[3]=E,O[7]=q,O[11]=L,O[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new H6().fromArray(this.elements)}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],Q[9]=Z[9],Q[10]=Z[10],Q[11]=Z[11],Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],Q[15]=Z[15],this}copyPosition(J){let Q=this.elements,Z=J.elements;return Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,Z){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),Z.setFromMatrixColumn(this,2),this}makeBasis(J,Q,Z){return this.set(J.x,Q.x,Z.x,0,J.y,Q.y,Z.y,0,J.z,Q.z,Z.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,Z=J.elements,W=1/a9.setFromMatrixColumn(J,0).length(),H=1/a9.setFromMatrixColumn(J,1).length(),$=1/a9.setFromMatrixColumn(J,2).length();return Q[0]=Z[0]*W,Q[1]=Z[1]*W,Q[2]=Z[2]*W,Q[3]=0,Q[4]=Z[4]*H,Q[5]=Z[5]*H,Q[6]=Z[6]*H,Q[7]=0,Q[8]=Z[8]*$,Q[9]=Z[9]*$,Q[10]=Z[10]*$,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,Z=J.x,W=J.y,H=J.z,$=Math.cos(Z),K=Math.sin(Z),Y=Math.cos(W),U=Math.sin(W),X=Math.cos(H),G=Math.sin(H);if(J.order==="XYZ"){let N=$*X,E=$*G,q=K*X,L=K*G;Q[0]=Y*X,Q[4]=-Y*G,Q[8]=U,Q[1]=E+q*U,Q[5]=N-L*U,Q[9]=-K*Y,Q[2]=L-N*U,Q[6]=q+E*U,Q[10]=$*Y}else if(J.order==="YXZ"){let N=Y*X,E=Y*G,q=U*X,L=U*G;Q[0]=N+L*K,Q[4]=q*K-E,Q[8]=$*U,Q[1]=$*G,Q[5]=$*X,Q[9]=-K,Q[2]=E*K-q,Q[6]=L+N*K,Q[10]=$*Y}else if(J.order==="ZXY"){let N=Y*X,E=Y*G,q=U*X,L=U*G;Q[0]=N-L*K,Q[4]=-$*G,Q[8]=q+E*K,Q[1]=E+q*K,Q[5]=$*X,Q[9]=L-N*K,Q[2]=-$*U,Q[6]=K,Q[10]=$*Y}else if(J.order==="ZYX"){let N=$*X,E=$*G,q=K*X,L=K*G;Q[0]=Y*X,Q[4]=q*U-E,Q[8]=N*U+L,Q[1]=Y*G,Q[5]=L*U+N,Q[9]=E*U-q,Q[2]=-U,Q[6]=K*Y,Q[10]=$*Y}else if(J.order==="YZX"){let N=$*Y,E=$*U,q=K*Y,L=K*U;Q[0]=Y*X,Q[4]=L-N*G,Q[8]=q*G+E,Q[1]=G,Q[5]=$*X,Q[9]=-K*X,Q[2]=-U*X,Q[6]=E*G+q,Q[10]=N-L*G}else if(J.order==="XZY"){let N=$*Y,E=$*U,q=K*Y,L=K*U;Q[0]=Y*X,Q[4]=-G,Q[8]=U*X,Q[1]=N*G+L,Q[5]=$*X,Q[9]=E*G-q,Q[2]=q*G-E,Q[6]=K*X,Q[10]=L*G+N}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(zK,J,PK)}lookAt(J,Q,Z){let W=this.elements;if(t6.subVectors(J,Q),t6.lengthSq()===0)t6.z=1;if(t6.normalize(),i7.crossVectors(Z,t6),i7.lengthSq()===0){if(Math.abs(Z.z)===1)t6.x+=0.0001;else t6.z+=0.0001;t6.normalize(),i7.crossVectors(Z,t6)}return i7.normalize(),C1.crossVectors(t6,i7),W[0]=i7.x,W[4]=C1.x,W[8]=t6.x,W[1]=i7.y,W[5]=C1.y,W[9]=t6.y,W[2]=i7.z,W[6]=C1.z,W[10]=t6.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,W=Q.elements,H=this.elements,$=Z[0],K=Z[4],Y=Z[8],U=Z[12],X=Z[1],G=Z[5],N=Z[9],E=Z[13],q=Z[2],L=Z[6],M=Z[10],O=Z[14],D=Z[3],z=Z[7],_=Z[11],P=Z[15],A=W[0],T=W[4],w=W[8],h=W[12],V=W[1],k=W[5],I=W[9],v=W[13],g=W[2],f=W[6],x=W[10],c=W[14],a=W[3],n=W[7],W0=W[11],N0=W[15];return H[0]=$*A+K*V+Y*g+U*a,H[4]=$*T+K*k+Y*f+U*n,H[8]=$*w+K*I+Y*x+U*W0,H[12]=$*h+K*v+Y*c+U*N0,H[1]=X*A+G*V+N*g+E*a,H[5]=X*T+G*k+N*f+E*n,H[9]=X*w+G*I+N*x+E*W0,H[13]=X*h+G*v+N*c+E*N0,H[2]=q*A+L*V+M*g+O*a,H[6]=q*T+L*k+M*f+O*n,H[10]=q*w+L*I+M*x+O*W0,H[14]=q*h+L*v+M*c+O*N0,H[3]=D*A+z*V+_*g+P*a,H[7]=D*T+z*k+_*f+P*n,H[11]=D*w+z*I+_*x+P*W0,H[15]=D*h+z*v+_*c+P*N0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[4],W=J[8],H=J[12],$=J[1],K=J[5],Y=J[9],U=J[13],X=J[2],G=J[6],N=J[10],E=J[14],q=J[3],L=J[7],M=J[11],O=J[15];return q*(+H*Y*G-W*U*G-H*K*N+Z*U*N+W*K*E-Z*Y*E)+L*(+Q*Y*E-Q*U*N+H*$*N-W*$*E+W*U*X-H*Y*X)+M*(+Q*U*G-Q*K*E-H*$*G+Z*$*E+H*K*X-Z*U*X)+O*(-W*K*X-Q*Y*G+Q*K*N+W*$*G-Z*$*N+Z*Y*X)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,Z){let W=this.elements;if(J.isVector3)W[12]=J.x,W[13]=J.y,W[14]=J.z;else W[12]=J,W[13]=Q,W[14]=Z;return this}invert(){let J=this.elements,Q=J[0],Z=J[1],W=J[2],H=J[3],$=J[4],K=J[5],Y=J[6],U=J[7],X=J[8],G=J[9],N=J[10],E=J[11],q=J[12],L=J[13],M=J[14],O=J[15],D=G*M*U-L*N*U+L*Y*E-K*M*E-G*Y*O+K*N*O,z=q*N*U-X*M*U-q*Y*E+$*M*E+X*Y*O-$*N*O,_=X*L*U-q*G*U+q*K*E-$*L*E-X*K*O+$*G*O,P=q*G*Y-X*L*Y-q*K*N+$*L*N+X*K*M-$*G*M,A=Q*D+Z*z+W*_+H*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return J[0]=D*T,J[1]=(L*N*H-G*M*H-L*W*E+Z*M*E+G*W*O-Z*N*O)*T,J[2]=(K*M*H-L*Y*H+L*W*U-Z*M*U-K*W*O+Z*Y*O)*T,J[3]=(G*Y*H-K*N*H-G*W*U+Z*N*U+K*W*E-Z*Y*E)*T,J[4]=z*T,J[5]=(X*M*H-q*N*H+q*W*E-Q*M*E-X*W*O+Q*N*O)*T,J[6]=(q*Y*H-$*M*H-q*W*U+Q*M*U+$*W*O-Q*Y*O)*T,J[7]=($*N*H-X*Y*H+X*W*U-Q*N*U-$*W*E+Q*Y*E)*T,J[8]=_*T,J[9]=(q*G*H-X*L*H-q*Z*E+Q*L*E+X*Z*O-Q*G*O)*T,J[10]=($*L*H-q*K*H+q*Z*U-Q*L*U-$*Z*O+Q*K*O)*T,J[11]=(X*K*H-$*G*H-X*Z*U+Q*G*U+$*Z*E-Q*K*E)*T,J[12]=P*T,J[13]=(X*L*W-q*G*W+q*Z*N-Q*L*N-X*Z*M+Q*G*M)*T,J[14]=(q*K*W-$*L*W-q*Z*Y+Q*L*Y+$*Z*M-Q*K*M)*T,J[15]=($*G*W-X*K*W+X*Z*Y-Q*G*Y-$*Z*N+Q*K*N)*T,this}scale(J){let Q=this.elements,Z=J.x,W=J.y,H=J.z;return Q[0]*=Z,Q[4]*=W,Q[8]*=H,Q[1]*=Z,Q[5]*=W,Q[9]*=H,Q[2]*=Z,Q[6]*=W,Q[10]*=H,Q[3]*=Z,Q[7]*=W,Q[11]*=H,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],Z=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],W=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,Z,W))}makeTranslation(J,Q,Z){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,Z,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(1,0,0,0,0,Q,-Z,0,0,Z,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,0,Z,0,0,1,0,0,-Z,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,0,Z,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let Z=Math.cos(Q),W=Math.sin(Q),H=1-Z,$=J.x,K=J.y,Y=J.z,U=H*$,X=H*K;return this.set(U*$+Z,U*K-W*Y,U*Y+W*K,0,U*K+W*Y,X*K+Z,X*Y-W*$,0,U*Y-W*K,X*Y+W*$,H*Y*Y+Z,0,0,0,0,1),this}makeScale(J,Q,Z){return this.set(J,0,0,0,0,Q,0,0,0,0,Z,0,0,0,0,1),this}makeShear(J,Q,Z,W,H,$){return this.set(1,Z,H,0,J,1,$,0,Q,W,1,0,0,0,0,1),this}compose(J,Q,Z){let W=this.elements,H=Q._x,$=Q._y,K=Q._z,Y=Q._w,U=H+H,X=$+$,G=K+K,N=H*U,E=H*X,q=H*G,L=$*X,M=$*G,O=K*G,D=Y*U,z=Y*X,_=Y*G,P=Z.x,A=Z.y,T=Z.z;return W[0]=(1-(L+O))*P,W[1]=(E+_)*P,W[2]=(q-z)*P,W[3]=0,W[4]=(E-_)*A,W[5]=(1-(N+O))*A,W[6]=(M+D)*A,W[7]=0,W[8]=(q+z)*T,W[9]=(M-D)*T,W[10]=(1-(N+L))*T,W[11]=0,W[12]=J.x,W[13]=J.y,W[14]=J.z,W[15]=1,this}decompose(J,Q,Z){let W=this.elements,H=a9.set(W[0],W[1],W[2]).length(),$=a9.set(W[4],W[5],W[6]).length(),K=a9.set(W[8],W[9],W[10]).length();if(this.determinant()<0)H=-H;J.x=W[12],J.y=W[13],J.z=W[14],E7.copy(this);let U=1/H,X=1/$,G=1/K;return E7.elements[0]*=U,E7.elements[1]*=U,E7.elements[2]*=U,E7.elements[4]*=X,E7.elements[5]*=X,E7.elements[6]*=X,E7.elements[8]*=G,E7.elements[9]*=G,E7.elements[10]*=G,Q.setFromRotationMatrix(E7),Z.x=H,Z.y=$,Z.z=K,this}makePerspective(J,Q,Z,W,H,$,K=2000,Y=!1){let U=this.elements,X=2*H/(Q-J),G=2*H/(Z-W),N=(Q+J)/(Q-J),E=(Z+W)/(Z-W),q,L;if(Y)q=H/($-H),L=$*H/($-H);else if(K===2000)q=-($+H)/($-H),L=-2*$*H/($-H);else if(K===2001)q=-$/($-H),L=-$*H/($-H);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+K);return U[0]=X,U[4]=0,U[8]=N,U[12]=0,U[1]=0,U[5]=G,U[9]=E,U[13]=0,U[2]=0,U[6]=0,U[10]=q,U[14]=L,U[3]=0,U[7]=0,U[11]=-1,U[15]=0,this}makeOrthographic(J,Q,Z,W,H,$,K=2000,Y=!1){let U=this.elements,X=2/(Q-J),G=2/(Z-W),N=-(Q+J)/(Q-J),E=-(Z+W)/(Z-W),q,L;if(Y)q=1/($-H),L=$/($-H);else if(K===2000)q=-2/($-H),L=-($+H)/($-H);else if(K===2001)q=-1/($-H),L=-H/($-H);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+K);return U[0]=X,U[4]=0,U[8]=0,U[12]=N,U[1]=0,U[5]=G,U[9]=0,U[13]=E,U[2]=0,U[6]=0,U[10]=q,U[14]=L,U[3]=0,U[7]=0,U[11]=0,U[15]=1,this}equals(J){let Q=this.elements,Z=J.elements;for(let W=0;W<16;W++)if(Q[W]!==Z[W])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<16;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J[Q+9]=Z[9],J[Q+10]=Z[10],J[Q+11]=Z[11],J[Q+12]=Z[12],J[Q+13]=Z[13],J[Q+14]=Z[14],J[Q+15]=Z[15],J}}var a9=new p,E7=new H6,zK=new p(0,0,0),PK=new p(1,1,1),i7=new p,C1=new p,t6=new p,FW=new H6,RW=new k7;class R7{constructor(J=0,Q=0,Z=0,W=R7.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=Z,this._order=W}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,Z,W=this._order){return this._x=J,this._y=Q,this._z=Z,this._order=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,Z=!0){let W=J.elements,H=W[0],$=W[4],K=W[8],Y=W[1],U=W[5],X=W[9],G=W[2],N=W[6],E=W[10];switch(Q){case"XYZ":if(this._y=Math.asin(a0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(-X,E),this._z=Math.atan2(-$,H);else this._x=Math.atan2(N,U),this._z=0;break;case"YXZ":if(this._x=Math.asin(-a0(X,-1,1)),Math.abs(X)<0.9999999)this._y=Math.atan2(K,E),this._z=Math.atan2(Y,U);else this._y=Math.atan2(-G,H),this._z=0;break;case"ZXY":if(this._x=Math.asin(a0(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(-G,E),this._z=Math.atan2(-$,U);else this._y=0,this._z=Math.atan2(Y,H);break;case"ZYX":if(this._y=Math.asin(-a0(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(N,E),this._z=Math.atan2(Y,H);else this._x=0,this._z=Math.atan2(-$,U);break;case"YZX":if(this._z=Math.asin(a0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-X,U),this._y=Math.atan2(-G,H);else this._x=0,this._y=Math.atan2(K,E);break;case"XZY":if(this._z=Math.asin(-a0($,-1,1)),Math.abs($)<0.9999999)this._x=Math.atan2(N,U),this._y=Math.atan2(K,H);else this._x=Math.atan2(-X,E),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,Z===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,Z){return FW.makeRotationFromQuaternion(J),this.setFromRotationMatrix(FW,Q,Z)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return RW.setFromEuler(this),this.setFromQuaternion(RW,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}R7.DEFAULT_ORDER="XYZ";class WJ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var IK=0,MW=new p,r9=new k7,A7=new H6,z1=new p,g8=new p,wK=new p,TK=new k7,LW=new p(1,0,0),VW=new p(0,1,0),kW=new p(0,0,1),BW={type:"added"},AK={type:"removed"},t9={type:"childadded",child:null},ZQ={type:"childremoved",child:null};class I6 extends Z9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:IK++}),this.uuid=e8(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=I6.DEFAULT_UP.clone();let J=new p,Q=new R7,Z=new k7,W=new p(1,1,1);function H(){Z.setFromEuler(Q,!1)}function $(){Q.setFromQuaternion(Z,void 0,!1)}Q._onChange(H),Z._onChange($),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:Z},scale:{configurable:!0,enumerable:!0,value:W},modelViewMatrix:{value:new H6},normalMatrix:{value:new n0}}),this.matrix=new H6,this.matrixWorld=new H6,this.matrixAutoUpdate=I6.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=I6.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new WJ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return r9.setFromAxisAngle(J,Q),this.quaternion.multiply(r9),this}rotateOnWorldAxis(J,Q){return r9.setFromAxisAngle(J,Q),this.quaternion.premultiply(r9),this}rotateX(J){return this.rotateOnAxis(LW,J)}rotateY(J){return this.rotateOnAxis(VW,J)}rotateZ(J){return this.rotateOnAxis(kW,J)}translateOnAxis(J,Q){return MW.copy(J).applyQuaternion(this.quaternion),this.position.add(MW.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(LW,J)}translateY(J){return this.translateOnAxis(VW,J)}translateZ(J){return this.translateOnAxis(kW,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(A7.copy(this.matrixWorld).invert())}lookAt(J,Q,Z){if(J.isVector3)z1.copy(J);else z1.set(J,Q,Z);let W=this.parent;if(this.updateWorldMatrix(!0,!1),g8.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)A7.lookAt(g8,z1,this.up);else A7.lookAt(z1,g8,this.up);if(this.quaternion.setFromRotationMatrix(A7),W)A7.extractRotation(W.matrixWorld),r9.setFromRotationMatrix(A7),this.quaternion.premultiply(r9.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(BW),t9.child=J,this.dispatchEvent(t9),t9.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.remove(arguments[Z]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(AK),ZQ.child=J,this.dispatchEvent(ZQ),ZQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),A7.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),A7.multiply(J.parent.matrixWorld);return J.applyMatrix4(A7),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(BW),t9.child=J,this.dispatchEvent(t9),t9.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let Z=0,W=this.children.length;Z<W;Z++){let $=this.children[Z].getObjectByProperty(J,Q);if($!==void 0)return $}return}getObjectsByProperty(J,Q,Z=[]){if(this[J]===Q)Z.push(this);let W=this.children;for(let H=0,$=W.length;H<$;H++)W[H].getObjectsByProperty(J,Q,Z);return Z}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(g8,J,wK),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(g8,TK,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let Z=0,W=Q.length;Z<W;Z++)Q[Z].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let Z=0,W=Q.length;Z<W;Z++)Q[Z].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let Z=0,W=Q.length;Z<W;Z++)Q[Z].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let Z=this.parent;if(J===!0&&Z!==null)Z.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let W=this.children;for(let H=0,$=W.length;H<$;H++)W[H].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",Z={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Z.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let W={};if(W.uuid=this.uuid,W.type=this.type,this.name!=="")W.name=this.name;if(this.castShadow===!0)W.castShadow=!0;if(this.receiveShadow===!0)W.receiveShadow=!0;if(this.visible===!1)W.visible=!1;if(this.frustumCulled===!1)W.frustumCulled=!1;if(this.renderOrder!==0)W.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)W.userData=this.userData;if(W.layers=this.layers.mask,W.matrix=this.matrix.toArray(),W.up=this.up.toArray(),this.matrixAutoUpdate===!1)W.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(W.type="InstancedMesh",W.count=this.count,W.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)W.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(W.type="BatchedMesh",W.perObjectFrustumCulled=this.perObjectFrustumCulled,W.sortObjects=this.sortObjects,W.drawRanges=this._drawRanges,W.reservedRanges=this._reservedRanges,W.geometryInfo=this._geometryInfo.map((K)=>({...K,boundingBox:K.boundingBox?K.boundingBox.toJSON():void 0,boundingSphere:K.boundingSphere?K.boundingSphere.toJSON():void 0})),W.instanceInfo=this._instanceInfo.map((K)=>({...K})),W.availableInstanceIds=this._availableInstanceIds.slice(),W.availableGeometryIds=this._availableGeometryIds.slice(),W.nextIndexStart=this._nextIndexStart,W.nextVertexStart=this._nextVertexStart,W.geometryCount=this._geometryCount,W.maxInstanceCount=this._maxInstanceCount,W.maxVertexCount=this._maxVertexCount,W.maxIndexCount=this._maxIndexCount,W.geometryInitialized=this._geometryInitialized,W.matricesTexture=this._matricesTexture.toJSON(J),W.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)W.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)W.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)W.boundingBox=this.boundingBox.toJSON()}function H(K,Y){if(K[Y.uuid]===void 0)K[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)W.background=this.background.toJSON();else if(this.background.isTexture)W.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)W.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){W.geometry=H(J.geometries,this.geometry);let K=this.geometry.parameters;if(K!==void 0&&K.shapes!==void 0){let Y=K.shapes;if(Array.isArray(Y))for(let U=0,X=Y.length;U<X;U++){let G=Y[U];H(J.shapes,G)}else H(J.shapes,Y)}}if(this.isSkinnedMesh){if(W.bindMode=this.bindMode,W.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)H(J.skeletons,this.skeleton),W.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let K=[];for(let Y=0,U=this.material.length;Y<U;Y++)K.push(H(J.materials,this.material[Y]));W.material=K}else W.material=H(J.materials,this.material);if(this.children.length>0){W.children=[];for(let K=0;K<this.children.length;K++)W.children.push(this.children[K].toJSON(J).object)}if(this.animations.length>0){W.animations=[];for(let K=0;K<this.animations.length;K++){let Y=this.animations[K];W.animations.push(H(J.animations,Y))}}if(Q){let K=$(J.geometries),Y=$(J.materials),U=$(J.textures),X=$(J.images),G=$(J.shapes),N=$(J.skeletons),E=$(J.animations),q=$(J.nodes);if(K.length>0)Z.geometries=K;if(Y.length>0)Z.materials=Y;if(U.length>0)Z.textures=U;if(X.length>0)Z.images=X;if(G.length>0)Z.shapes=G;if(N.length>0)Z.skeletons=N;if(E.length>0)Z.animations=E;if(q.length>0)Z.nodes=q}return Z.object=W,Z;function $(K){let Y=[];for(let U in K){let X=K[U];delete X.metadata,Y.push(X)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let Z=0;Z<J.children.length;Z++){let W=J.children[Z];this.add(W.clone())}return this}}I6.DEFAULT_UP=new p(0,1,0);I6.DEFAULT_MATRIX_AUTO_UPDATE=!0;I6.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var N7=new p,S7=new p,WQ=new p,j7=new p,e9=new p,J8=new p,_W=new p,HQ=new p,$Q=new p,KQ=new p,YQ=new L6,XQ=new L6,UQ=new L6;class K7{constructor(J=new p,Q=new p,Z=new p){this.a=J,this.b=Q,this.c=Z}static getNormal(J,Q,Z,W){W.subVectors(Z,Q),N7.subVectors(J,Q),W.cross(N7);let H=W.lengthSq();if(H>0)return W.multiplyScalar(1/Math.sqrt(H));return W.set(0,0,0)}static getBarycoord(J,Q,Z,W,H){N7.subVectors(W,Q),S7.subVectors(Z,Q),WQ.subVectors(J,Q);let $=N7.dot(N7),K=N7.dot(S7),Y=N7.dot(WQ),U=S7.dot(S7),X=S7.dot(WQ),G=$*U-K*K;if(G===0)return H.set(0,0,0),null;let N=1/G,E=(U*Y-K*X)*N,q=($*X-K*Y)*N;return H.set(1-E-q,q,E)}static containsPoint(J,Q,Z,W){if(this.getBarycoord(J,Q,Z,W,j7)===null)return!1;return j7.x>=0&&j7.y>=0&&j7.x+j7.y<=1}static getInterpolation(J,Q,Z,W,H,$,K,Y){if(this.getBarycoord(J,Q,Z,W,j7)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(H,j7.x),Y.addScaledVector($,j7.y),Y.addScaledVector(K,j7.z),Y}static getInterpolatedAttribute(J,Q,Z,W,H,$){return YQ.setScalar(0),XQ.setScalar(0),UQ.setScalar(0),YQ.fromBufferAttribute(J,Q),XQ.fromBufferAttribute(J,Z),UQ.fromBufferAttribute(J,W),$.setScalar(0),$.addScaledVector(YQ,H.x),$.addScaledVector(XQ,H.y),$.addScaledVector(UQ,H.z),$}static isFrontFacing(J,Q,Z,W){return N7.subVectors(Z,Q),S7.subVectors(J,Q),N7.cross(S7).dot(W)<0?!0:!1}set(J,Q,Z){return this.a.copy(J),this.b.copy(Q),this.c.copy(Z),this}setFromPointsAndIndices(J,Q,Z,W){return this.a.copy(J[Q]),this.b.copy(J[Z]),this.c.copy(J[W]),this}setFromAttributeAndIndices(J,Q,Z,W){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,Z),this.c.fromBufferAttribute(J,W),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return N7.subVectors(this.c,this.b),S7.subVectors(this.a,this.b),N7.cross(S7).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return K7.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return K7.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,Z,W,H){return K7.getInterpolation(J,this.a,this.b,this.c,Q,Z,W,H)}containsPoint(J){return K7.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return K7.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let Z=this.a,W=this.b,H=this.c,$,K;e9.subVectors(W,Z),J8.subVectors(H,Z),HQ.subVectors(J,Z);let Y=e9.dot(HQ),U=J8.dot(HQ);if(Y<=0&&U<=0)return Q.copy(Z);$Q.subVectors(J,W);let X=e9.dot($Q),G=J8.dot($Q);if(X>=0&&G<=X)return Q.copy(W);let N=Y*G-X*U;if(N<=0&&Y>=0&&X<=0)return $=Y/(Y-X),Q.copy(Z).addScaledVector(e9,$);KQ.subVectors(J,H);let E=e9.dot(KQ),q=J8.dot(KQ);if(q>=0&&E<=q)return Q.copy(H);let L=E*U-Y*q;if(L<=0&&U>=0&&q<=0)return K=U/(U-q),Q.copy(Z).addScaledVector(J8,K);let M=X*q-E*G;if(M<=0&&G-X>=0&&E-q>=0)return _W.subVectors(H,W),K=(G-X)/(G-X+(E-q)),Q.copy(W).addScaledVector(_W,K);let O=1/(M+L+N);return $=L*O,K=N*O,Q.copy(Z).addScaledVector(e9,$).addScaledVector(J8,K)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var bH={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},a7={h:0,s:0,l:0},P1={h:0,s:0,l:0};function GQ(J,Q,Z){if(Z<0)Z+=1;if(Z>1)Z-=1;if(Z<0.16666666666666666)return J+(Q-J)*6*Z;if(Z<0.5)return Q;if(Z<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-Z);return J}class r0{constructor(J,Q,Z){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,Z)}set(J,Q,Z){if(Q===void 0&&Z===void 0){let W=J;if(W&&W.isColor)this.copy(W);else if(typeof W==="number")this.setHex(W);else if(typeof W==="string")this.setStyle(W)}else this.setRGB(J,Q,Z);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,Q6.colorSpaceToWorking(this,Q),this}setRGB(J,Q,Z,W=Q6.workingColorSpace){return this.r=J,this.g=Q,this.b=Z,Q6.colorSpaceToWorking(this,W),this}setHSL(J,Q,Z,W=Q6.workingColorSpace){if(J=VK(J,1),Q=a0(Q,0,1),Z=a0(Z,0,1),Q===0)this.r=this.g=this.b=Z;else{let H=Z<=0.5?Z*(1+Q):Z+Q-Z*Q,$=2*Z-H;this.r=GQ($,H,J+0.3333333333333333),this.g=GQ($,H,J),this.b=GQ($,H,J-0.3333333333333333)}return Q6.colorSpaceToWorking(this,W),this}setStyle(J,Q="srgb"){function Z(H){if(H===void 0)return;if(parseFloat(H)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let W;if(W=/^(\w+)\(([^\)]*)\)/.exec(J)){let H,$=W[1],K=W[2];switch($){case"rgb":case"rgba":if(H=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K))return Z(H[4]),this.setRGB(Math.min(255,parseInt(H[1],10))/255,Math.min(255,parseInt(H[2],10))/255,Math.min(255,parseInt(H[3],10))/255,Q);if(H=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K))return Z(H[4]),this.setRGB(Math.min(100,parseInt(H[1],10))/100,Math.min(100,parseInt(H[2],10))/100,Math.min(100,parseInt(H[3],10))/100,Q);break;case"hsl":case"hsla":if(H=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K))return Z(H[4]),this.setHSL(parseFloat(H[1])/360,parseFloat(H[2])/100,parseFloat(H[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(W=/^\#([A-Fa-f\d]+)$/.exec(J)){let H=W[1],$=H.length;if($===3)return this.setRGB(parseInt(H.charAt(0),16)/15,parseInt(H.charAt(1),16)/15,parseInt(H.charAt(2),16)/15,Q);else if($===6)return this.setHex(parseInt(H,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let Z=bH[J.toLowerCase()];if(Z!==void 0)this.setHex(Z,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=f7(J.r),this.g=f7(J.g),this.b=f7(J.b),this}copyLinearToSRGB(J){return this.r=$8(J.r),this.g=$8(J.g),this.b=$8(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return Q6.workingToColorSpace(f6.copy(this),J),Math.round(a0(f6.r*255,0,255))*65536+Math.round(a0(f6.g*255,0,255))*256+Math.round(a0(f6.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=Q6.workingColorSpace){Q6.workingToColorSpace(f6.copy(this),Q);let{r:Z,g:W,b:H}=f6,$=Math.max(Z,W,H),K=Math.min(Z,W,H),Y,U,X=(K+$)/2;if(K===$)Y=0,U=0;else{let G=$-K;switch(U=X<=0.5?G/($+K):G/(2-$-K),$){case Z:Y=(W-H)/G+(W<H?6:0);break;case W:Y=(H-Z)/G+2;break;case H:Y=(Z-W)/G+4;break}Y/=6}return J.h=Y,J.s=U,J.l=X,J}getRGB(J,Q=Q6.workingColorSpace){return Q6.workingToColorSpace(f6.copy(this),Q),J.r=f6.r,J.g=f6.g,J.b=f6.b,J}getStyle(J="srgb"){Q6.workingToColorSpace(f6.copy(this),J);let{r:Q,g:Z,b:W}=f6;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${Z.toFixed(3)} ${W.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round(Z*255)},${Math.round(W*255)})`}offsetHSL(J,Q,Z){return this.getHSL(a7),this.setHSL(a7.h+J,a7.s+Q,a7.l+Z)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,Z){return this.r=J.r+(Q.r-J.r)*Z,this.g=J.g+(Q.g-J.g)*Z,this.b=J.b+(Q.b-J.b)*Z,this}lerpHSL(J,Q){this.getHSL(a7),J.getHSL(P1);let Z=nJ(a7.h,P1.h,Q),W=nJ(a7.s,P1.s,Q),H=nJ(a7.l,P1.l,Q);return this.setHSL(Z,W,H),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,Z=this.g,W=this.b,H=J.elements;return this.r=H[0]*Q+H[3]*Z+H[6]*W,this.g=H[1]*Q+H[4]*Z+H[7]*W,this.b=H[2]*Q+H[5]*Z+H[8]*W,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var f6=new r0;r0.NAMES=bH;var SK=0;class D8 extends Z9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:SK++}),this.uuid=e8(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new r0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let Z=J[Q];if(Z===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(W&&W.isColor)W.set(Z);else if(W&&W.isVector3&&(Z&&Z.isVector3))W.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let Z={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.color&&this.color.isColor)Z.color=this.color.getHex();if(this.roughness!==void 0)Z.roughness=this.roughness;if(this.metalness!==void 0)Z.metalness=this.metalness;if(this.sheen!==void 0)Z.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Z.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Z.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Z.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)Z.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Z.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Z.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Z.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Z.shininess=this.shininess;if(this.clearcoat!==void 0)Z.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Z.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Z.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Z.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Z.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,Z.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)Z.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)Z.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)Z.dispersion=this.dispersion;if(this.iridescence!==void 0)Z.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Z.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)Z.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Z.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Z.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)Z.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Z.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Z.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)Z.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)Z.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Z.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)Z.lightMap=this.lightMap.toJSON(J).uuid,Z.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Z.aoMap=this.aoMap.toJSON(J).uuid,Z.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Z.bumpMap=this.bumpMap.toJSON(J).uuid,Z.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Z.normalMap=this.normalMap.toJSON(J).uuid,Z.normalMapType=this.normalMapType,Z.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Z.displacementMap=this.displacementMap.toJSON(J).uuid,Z.displacementScale=this.displacementScale,Z.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Z.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Z.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Z.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)Z.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Z.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Z.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(Z.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)Z.combine=this.combine}if(this.envMapRotation!==void 0)Z.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Z.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Z.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Z.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Z.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)Z.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Z.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)Z.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Z.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)Z.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Z.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Z.size=this.size;if(this.shadowSide!==null)Z.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)Z.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)Z.blending=this.blending;if(this.side!==0)Z.side=this.side;if(this.vertexColors===!0)Z.vertexColors=!0;if(this.opacity<1)Z.opacity=this.opacity;if(this.transparent===!0)Z.transparent=!0;if(this.blendSrc!==204)Z.blendSrc=this.blendSrc;if(this.blendDst!==205)Z.blendDst=this.blendDst;if(this.blendEquation!==100)Z.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)Z.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)Z.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)Z.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)Z.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)Z.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)Z.depthFunc=this.depthFunc;if(this.depthTest===!1)Z.depthTest=this.depthTest;if(this.depthWrite===!1)Z.depthWrite=this.depthWrite;if(this.colorWrite===!1)Z.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)Z.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)Z.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)Z.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)Z.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)Z.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)Z.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)Z.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)Z.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)Z.rotation=this.rotation;if(this.polygonOffset===!0)Z.polygonOffset=!0;if(this.polygonOffsetFactor!==0)Z.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)Z.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)Z.linewidth=this.linewidth;if(this.dashSize!==void 0)Z.dashSize=this.dashSize;if(this.gapSize!==void 0)Z.gapSize=this.gapSize;if(this.scale!==void 0)Z.scale=this.scale;if(this.dithering===!0)Z.dithering=!0;if(this.alphaTest>0)Z.alphaTest=this.alphaTest;if(this.alphaHash===!0)Z.alphaHash=!0;if(this.alphaToCoverage===!0)Z.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)Z.premultipliedAlpha=!0;if(this.forceSinglePass===!0)Z.forceSinglePass=!0;if(this.wireframe===!0)Z.wireframe=!0;if(this.wireframeLinewidth>1)Z.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")Z.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")Z.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)Z.flatShading=!0;if(this.visible===!1)Z.visible=!1;if(this.toneMapped===!1)Z.toneMapped=!1;if(this.fog===!1)Z.fog=!1;if(Object.keys(this.userData).length>0)Z.userData=this.userData;function W(H){let $=[];for(let K in H){let Y=H[K];delete Y.metadata,$.push(Y)}return $}if(Q){let H=W(J.textures),$=W(J.images);if(H.length>0)Z.textures=H;if($.length>0)Z.images=$}return Z}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,Z=null;if(Q!==null){let W=Q.length;Z=Array(W);for(let H=0;H!==W;++H)Z[H]=Q[H].clone()}return this.clippingPlanes=Z,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class HJ extends D8{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new r0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new R7,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var _6=new p,I1=new J6,jK=0;class w6{constructor(J,Q,Z=!1){if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jK++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=Z,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,Z){J*=this.itemSize,Z*=Q.itemSize;for(let W=0,H=this.itemSize;W<H;W++)this.array[J+W]=Q.array[Z+W];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,Z=this.count;Q<Z;Q++)I1.fromBufferAttribute(this,Q),I1.applyMatrix3(J),this.setXY(Q,I1.x,I1.y);else if(this.itemSize===3)for(let Q=0,Z=this.count;Q<Z;Q++)_6.fromBufferAttribute(this,Q),_6.applyMatrix3(J),this.setXYZ(Q,_6.x,_6.y,_6.z);return this}applyMatrix4(J){for(let Q=0,Z=this.count;Q<Z;Q++)_6.fromBufferAttribute(this,Q),_6.applyMatrix4(J),this.setXYZ(Q,_6.x,_6.y,_6.z);return this}applyNormalMatrix(J){for(let Q=0,Z=this.count;Q<Z;Q++)_6.fromBufferAttribute(this,Q),_6.applyNormalMatrix(J),this.setXYZ(Q,_6.x,_6.y,_6.z);return this}transformDirection(J){for(let Q=0,Z=this.count;Q<Z;Q++)_6.fromBufferAttribute(this,Q),_6.transformDirection(J),this.setXYZ(Q,_6.x,_6.y,_6.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let Z=this.array[J*this.itemSize+Q];if(this.normalized)Z=h8(Z,this.array);return Z}setComponent(J,Q,Z){if(this.normalized)Z=m6(Z,this.array);return this.array[J*this.itemSize+Q]=Z,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=h8(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=m6(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=h8(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=m6(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=h8(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=m6(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=h8(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=m6(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,Z){if(J*=this.itemSize,this.normalized)Q=m6(Q,this.array),Z=m6(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=Z,this}setXYZ(J,Q,Z,W){if(J*=this.itemSize,this.normalized)Q=m6(Q,this.array),Z=m6(Z,this.array),W=m6(W,this.array);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=W,this}setXYZW(J,Q,Z,W,H){if(J*=this.itemSize,this.normalized)Q=m6(Q,this.array),Z=m6(Z,this.array),W=m6(W,this.array),H=m6(H,this.array);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=W,this.array[J+3]=H,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class $J extends w6{constructor(J,Q,Z){super(new Uint16Array(J),Q,Z)}}class KJ extends w6{constructor(J,Q,Z){super(new Uint32Array(J),Q,Z)}}class h6 extends w6{constructor(J,Q,Z){super(new Float32Array(J),Q,Z)}}var vK=0,$7=new H6,EQ=new I6,Q8=new p,e6=new x7,p8=new x7,P6=new p;class c6 extends Z9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vK++}),this.uuid=e8(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((YZ(J))?KJ:$J)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,Z=0){this.groups.push({start:J,count:Q,materialIndex:Z})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let Z=this.attributes.normal;if(Z!==void 0){let H=new n0().getNormalMatrix(J);Z.applyNormalMatrix(H),Z.needsUpdate=!0}let W=this.attributes.tangent;if(W!==void 0)W.transformDirection(J),W.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return $7.makeRotationFromQuaternion(J),this.applyMatrix4($7),this}rotateX(J){return $7.makeRotationX(J),this.applyMatrix4($7),this}rotateY(J){return $7.makeRotationY(J),this.applyMatrix4($7),this}rotateZ(J){return $7.makeRotationZ(J),this.applyMatrix4($7),this}translate(J,Q,Z){return $7.makeTranslation(J,Q,Z),this.applyMatrix4($7),this}scale(J,Q,Z){return $7.makeScale(J,Q,Z),this.applyMatrix4($7),this}lookAt(J){return EQ.lookAt(J),EQ.updateMatrix(),this.applyMatrix4(EQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Q8).negate(),this.translate(Q8.x,Q8.y,Q8.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let Z=[];for(let W=0,H=J.length;W<H;W++){let $=J[W];Z.push($.x,$.y,$.z||0)}this.setAttribute("position",new h6(Z,3))}else{let Z=Math.min(J.length,Q.count);for(let W=0;W<Z;W++){let H=J[W];Q.setXYZ(W,H.x,H.y,H.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new x7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new p(-1/0,-1/0,-1/0),new p(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let Z=0,W=Q.length;Z<W;Z++){let H=Q[Z];if(e6.setFromBufferAttribute(H),this.morphTargetsRelative)P6.addVectors(this.boundingBox.min,e6.min),this.boundingBox.expandByPoint(P6),P6.addVectors(this.boundingBox.max,e6.max),this.boundingBox.expandByPoint(P6);else this.boundingBox.expandByPoint(e6.min),this.boundingBox.expandByPoint(e6.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new B9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new p,1/0);return}if(J){let Z=this.boundingSphere.center;if(e6.setFromBufferAttribute(J),Q)for(let H=0,$=Q.length;H<$;H++){let K=Q[H];if(p8.setFromBufferAttribute(K),this.morphTargetsRelative)P6.addVectors(e6.min,p8.min),e6.expandByPoint(P6),P6.addVectors(e6.max,p8.max),e6.expandByPoint(P6);else e6.expandByPoint(p8.min),e6.expandByPoint(p8.max)}e6.getCenter(Z);let W=0;for(let H=0,$=J.count;H<$;H++)P6.fromBufferAttribute(J,H),W=Math.max(W,Z.distanceToSquared(P6));if(Q)for(let H=0,$=Q.length;H<$;H++){let K=Q[H],Y=this.morphTargetsRelative;for(let U=0,X=K.count;U<X;U++){if(P6.fromBufferAttribute(K,U),Y)Q8.fromBufferAttribute(J,U),P6.add(Q8);W=Math.max(W,Z.distanceToSquared(P6))}}if(this.boundingSphere.radius=Math.sqrt(W),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Z,normal:W,uv:H}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new w6(new Float32Array(4*Z.count),4));let $=this.getAttribute("tangent"),K=[],Y=[];for(let w=0;w<Z.count;w++)K[w]=new p,Y[w]=new p;let U=new p,X=new p,G=new p,N=new J6,E=new J6,q=new J6,L=new p,M=new p;function O(w,h,V){U.fromBufferAttribute(Z,w),X.fromBufferAttribute(Z,h),G.fromBufferAttribute(Z,V),N.fromBufferAttribute(H,w),E.fromBufferAttribute(H,h),q.fromBufferAttribute(H,V),X.sub(U),G.sub(U),E.sub(N),q.sub(N);let k=1/(E.x*q.y-q.x*E.y);if(!isFinite(k))return;L.copy(X).multiplyScalar(q.y).addScaledVector(G,-E.y).multiplyScalar(k),M.copy(G).multiplyScalar(E.x).addScaledVector(X,-q.x).multiplyScalar(k),K[w].add(L),K[h].add(L),K[V].add(L),Y[w].add(M),Y[h].add(M),Y[V].add(M)}let D=this.groups;if(D.length===0)D=[{start:0,count:J.count}];for(let w=0,h=D.length;w<h;++w){let V=D[w],k=V.start,I=V.count;for(let v=k,g=k+I;v<g;v+=3)O(J.getX(v+0),J.getX(v+1),J.getX(v+2))}let z=new p,_=new p,P=new p,A=new p;function T(w){P.fromBufferAttribute(W,w),A.copy(P);let h=K[w];z.copy(h),z.sub(P.multiplyScalar(P.dot(h))).normalize(),_.crossVectors(A,h);let k=_.dot(Y[w])<0?-1:1;$.setXYZW(w,z.x,z.y,z.z,k)}for(let w=0,h=D.length;w<h;++w){let V=D[w],k=V.start,I=V.count;for(let v=k,g=k+I;v<g;v+=3)T(J.getX(v+0)),T(J.getX(v+1)),T(J.getX(v+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let Z=this.getAttribute("normal");if(Z===void 0)Z=new w6(new Float32Array(Q.count*3),3),this.setAttribute("normal",Z);else for(let N=0,E=Z.count;N<E;N++)Z.setXYZ(N,0,0,0);let W=new p,H=new p,$=new p,K=new p,Y=new p,U=new p,X=new p,G=new p;if(J)for(let N=0,E=J.count;N<E;N+=3){let q=J.getX(N+0),L=J.getX(N+1),M=J.getX(N+2);W.fromBufferAttribute(Q,q),H.fromBufferAttribute(Q,L),$.fromBufferAttribute(Q,M),X.subVectors($,H),G.subVectors(W,H),X.cross(G),K.fromBufferAttribute(Z,q),Y.fromBufferAttribute(Z,L),U.fromBufferAttribute(Z,M),K.add(X),Y.add(X),U.add(X),Z.setXYZ(q,K.x,K.y,K.z),Z.setXYZ(L,Y.x,Y.y,Y.z),Z.setXYZ(M,U.x,U.y,U.z)}else for(let N=0,E=Q.count;N<E;N+=3)W.fromBufferAttribute(Q,N+0),H.fromBufferAttribute(Q,N+1),$.fromBufferAttribute(Q,N+2),X.subVectors($,H),G.subVectors(W,H),X.cross(G),Z.setXYZ(N+0,X.x,X.y,X.z),Z.setXYZ(N+1,X.x,X.y,X.z),Z.setXYZ(N+2,X.x,X.y,X.z);this.normalizeNormals(),Z.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,Z=J.count;Q<Z;Q++)P6.fromBufferAttribute(J,Q),P6.normalize(),J.setXYZ(Q,P6.x,P6.y,P6.z)}toNonIndexed(){function J(K,Y){let{array:U,itemSize:X,normalized:G}=K,N=new U.constructor(Y.length*X),E=0,q=0;for(let L=0,M=Y.length;L<M;L++){if(K.isInterleavedBufferAttribute)E=Y[L]*K.data.stride+K.offset;else E=Y[L]*X;for(let O=0;O<X;O++)N[q++]=U[E++]}return new w6(N,X,G)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new c6,Z=this.index.array,W=this.attributes;for(let K in W){let Y=W[K],U=J(Y,Z);Q.setAttribute(K,U)}let H=this.morphAttributes;for(let K in H){let Y=[],U=H[K];for(let X=0,G=U.length;X<G;X++){let N=U[X],E=J(N,Z);Y.push(E)}Q.morphAttributes[K]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let $=this.groups;for(let K=0,Y=$.length;K<Y;K++){let U=$[K];Q.addGroup(U.start,U.count,U.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let Y=this.parameters;for(let U in Y)if(Y[U]!==void 0)J[U]=Y[U];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let Z=this.attributes;for(let Y in Z){let U=Z[Y];J.data.attributes[Y]=U.toJSON(J.data)}let W={},H=!1;for(let Y in this.morphAttributes){let U=this.morphAttributes[Y],X=[];for(let G=0,N=U.length;G<N;G++){let E=U[G];X.push(E.toJSON(J.data))}if(X.length>0)W[Y]=X,H=!0}if(H)J.data.morphAttributes=W,J.data.morphTargetsRelative=this.morphTargetsRelative;let $=this.groups;if($.length>0)J.data.groups=JSON.parse(JSON.stringify($));let K=this.boundingSphere;if(K!==null)J.data.boundingSphere=K.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let Z=J.index;if(Z!==null)this.setIndex(Z.clone());let W=J.attributes;for(let U in W){let X=W[U];this.setAttribute(U,X.clone(Q))}let H=J.morphAttributes;for(let U in H){let X=[],G=H[U];for(let N=0,E=G.length;N<E;N++)X.push(G[N].clone(Q));this.morphAttributes[U]=X}this.morphTargetsRelative=J.morphTargetsRelative;let $=J.groups;for(let U=0,X=$.length;U<X;U++){let G=$[U];this.addGroup(G.start,G.count,G.materialIndex)}let K=J.boundingBox;if(K!==null)this.boundingBox=K.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var CW=new H6,R9=new EZ,w1=new B9,zW=new p,T1=new p,A1=new p,S1=new p,NQ=new p,j1=new p,PW=new p,v1=new p;class T6 extends I6{constructor(J=new c6,Q=new HJ){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,Z=Object.keys(Q);if(Z.length>0){let W=Q[Z[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let H=0,$=W.length;H<$;H++){let K=W[H].name||String(H);this.morphTargetInfluences.push(0),this.morphTargetDictionary[K]=H}}}}getVertexPosition(J,Q){let Z=this.geometry,W=Z.attributes.position,H=Z.morphAttributes.position,$=Z.morphTargetsRelative;Q.fromBufferAttribute(W,J);let K=this.morphTargetInfluences;if(H&&K){j1.set(0,0,0);for(let Y=0,U=H.length;Y<U;Y++){let X=K[Y],G=H[Y];if(X===0)continue;if(NQ.fromBufferAttribute(G,J),$)j1.addScaledVector(NQ,X);else j1.addScaledVector(NQ.sub(Q),X)}Q.add(j1)}return Q}raycast(J,Q){let Z=this.geometry,W=this.material,H=this.matrixWorld;if(W===void 0)return;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(w1.copy(Z.boundingSphere),w1.applyMatrix4(H),R9.copy(J.ray).recast(J.near),w1.containsPoint(R9.origin)===!1){if(R9.intersectSphere(w1,zW)===null)return;if(R9.origin.distanceToSquared(zW)>(J.far-J.near)**2)return}if(CW.copy(H).invert(),R9.copy(J.ray).applyMatrix4(CW),Z.boundingBox!==null){if(R9.intersectsBox(Z.boundingBox)===!1)return}this._computeIntersections(J,Q,R9)}_computeIntersections(J,Q,Z){let W,H=this.geometry,$=this.material,K=H.index,Y=H.attributes.position,U=H.attributes.uv,X=H.attributes.uv1,G=H.attributes.normal,N=H.groups,E=H.drawRange;if(K!==null)if(Array.isArray($))for(let q=0,L=N.length;q<L;q++){let M=N[q],O=$[M.materialIndex],D=Math.max(M.start,E.start),z=Math.min(K.count,Math.min(M.start+M.count,E.start+E.count));for(let _=D,P=z;_<P;_+=3){let A=K.getX(_),T=K.getX(_+1),w=K.getX(_+2);if(W=f1(this,O,J,Z,U,X,G,A,T,w),W)W.faceIndex=Math.floor(_/3),W.face.materialIndex=M.materialIndex,Q.push(W)}}else{let q=Math.max(0,E.start),L=Math.min(K.count,E.start+E.count);for(let M=q,O=L;M<O;M+=3){let D=K.getX(M),z=K.getX(M+1),_=K.getX(M+2);if(W=f1(this,$,J,Z,U,X,G,D,z,_),W)W.faceIndex=Math.floor(M/3),Q.push(W)}}else if(Y!==void 0)if(Array.isArray($))for(let q=0,L=N.length;q<L;q++){let M=N[q],O=$[M.materialIndex],D=Math.max(M.start,E.start),z=Math.min(Y.count,Math.min(M.start+M.count,E.start+E.count));for(let _=D,P=z;_<P;_+=3){let A=_,T=_+1,w=_+2;if(W=f1(this,O,J,Z,U,X,G,A,T,w),W)W.faceIndex=Math.floor(_/3),W.face.materialIndex=M.materialIndex,Q.push(W)}}else{let q=Math.max(0,E.start),L=Math.min(Y.count,E.start+E.count);for(let M=q,O=L;M<O;M+=3){let D=M,z=M+1,_=M+2;if(W=f1(this,$,J,Z,U,X,G,D,z,_),W)W.faceIndex=Math.floor(M/3),Q.push(W)}}}}function fK(J,Q,Z,W,H,$,K,Y){let U;if(Q.side===1)U=W.intersectTriangle(K,$,H,!0,Y);else U=W.intersectTriangle(H,$,K,Q.side===0,Y);if(U===null)return null;v1.copy(Y),v1.applyMatrix4(J.matrixWorld);let X=Z.ray.origin.distanceTo(v1);if(X<Z.near||X>Z.far)return null;return{distance:X,point:v1.clone(),object:J}}function f1(J,Q,Z,W,H,$,K,Y,U,X){J.getVertexPosition(Y,T1),J.getVertexPosition(U,A1),J.getVertexPosition(X,S1);let G=fK(J,Q,Z,W,T1,A1,S1,PW);if(G){let N=new p;if(K7.getBarycoord(PW,T1,A1,S1,N),H)G.uv=K7.getInterpolatedAttribute(H,Y,U,X,N,new J6);if($)G.uv1=K7.getInterpolatedAttribute($,Y,U,X,N,new J6);if(K){if(G.normal=K7.getInterpolatedAttribute(K,Y,U,X,N,new p),G.normal.dot(W.direction)>0)G.normal.multiplyScalar(-1)}let E={a:Y,b:U,c:X,normal:new p,materialIndex:0};K7.getNormal(T1,A1,S1,E.normal),G.face=E,G.barycoord=N}return G}class B7 extends c6{constructor(J=1,Q=1,Z=1,W=1,H=1,$=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:Z,widthSegments:W,heightSegments:H,depthSegments:$};let K=this;W=Math.floor(W),H=Math.floor(H),$=Math.floor($);let Y=[],U=[],X=[],G=[],N=0,E=0;q("z","y","x",-1,-1,Z,Q,J,$,H,0),q("z","y","x",1,-1,Z,Q,-J,$,H,1),q("x","z","y",1,1,J,Z,Q,W,$,2),q("x","z","y",1,-1,J,Z,-Q,W,$,3),q("x","y","z",1,-1,J,Q,Z,W,H,4),q("x","y","z",-1,-1,J,Q,-Z,W,H,5),this.setIndex(Y),this.setAttribute("position",new h6(U,3)),this.setAttribute("normal",new h6(X,3)),this.setAttribute("uv",new h6(G,2));function q(L,M,O,D,z,_,P,A,T,w,h){let V=_/T,k=P/w,I=_/2,v=P/2,g=A/2,f=T+1,x=w+1,c=0,a=0,n=new p;for(let W0=0;W0<x;W0++){let N0=W0*k-v;for(let C0=0;C0<f;C0++){let v0=C0*V-I;n[L]=v0*D,n[M]=N0*z,n[O]=g,U.push(n.x,n.y,n.z),n[L]=0,n[M]=0,n[O]=A>0?1:-1,X.push(n.x,n.y,n.z),G.push(C0/T),G.push(1-W0/w),c+=1}}for(let W0=0;W0<w;W0++)for(let N0=0;N0<T;N0++){let C0=N+N0+f*W0,v0=N+N0+f*(W0+1),t0=N+(N0+1)+f*(W0+1),m0=N+(N0+1)+f*W0;Y.push(C0,v0,m0),Y.push(v0,t0,m0),a+=6}K.addGroup(E,a,h),E+=a,N+=c}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new B7(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function _9(J){let Q={};for(let Z in J){Q[Z]={};for(let W in J[Z]){let H=J[Z][W];if(H&&(H.isColor||H.isMatrix3||H.isMatrix4||H.isVector2||H.isVector3||H.isVector4||H.isTexture||H.isQuaternion))if(H.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[Z][W]=null;else Q[Z][W]=H.clone();else if(Array.isArray(H))Q[Z][W]=H.slice();else Q[Z][W]=H}}return Q}function x6(J){let Q={};for(let Z=0;Z<J.length;Z++){let W=_9(J[Z]);for(let H in W)Q[H]=W[H]}return Q}function yK(J){let Q=[];for(let Z=0;Z<J.length;Z++)Q.push(J[Z].clone());return Q}function NZ(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return Q6.workingColorSpace}var YJ={clone:_9,merge:x6},hK=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xK=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class J7 extends D8{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hK,this.fragmentShader=xK,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=_9(J.uniforms),this.uniformsGroups=yK(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let W in this.uniforms){let $=this.uniforms[W].value;if($&&$.isTexture)Q.uniforms[W]={type:"t",value:$.toJSON(J).uuid};else if($&&$.isColor)Q.uniforms[W]={type:"c",value:$.getHex()};else if($&&$.isVector2)Q.uniforms[W]={type:"v2",value:$.toArray()};else if($&&$.isVector3)Q.uniforms[W]={type:"v3",value:$.toArray()};else if($&&$.isVector4)Q.uniforms[W]={type:"v4",value:$.toArray()};else if($&&$.isMatrix3)Q.uniforms[W]={type:"m3",value:$.toArray()};else if($&&$.isMatrix4)Q.uniforms[W]={type:"m4",value:$.toArray()};else Q.uniforms[W]={value:$}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let Z={};for(let W in this.extensions)if(this.extensions[W]===!0)Z[W]=!0;if(Object.keys(Z).length>0)Q.extensions=Z;return Q}}class XJ extends I6{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new H6,this.projectionMatrix=new H6,this.projectionMatrixInverse=new H6,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var r7=new p,IW=new J6,wW=new J6;class g6 extends XJ{constructor(J=50,Q=1,Z=0.1,W=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=Z,this.far=W,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=g1*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(cJ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return g1*2*Math.atan(Math.tan(cJ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,Z){r7.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(r7.x,r7.y).multiplyScalar(-J/r7.z),r7.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(r7.x,r7.y).multiplyScalar(-J/r7.z)}getViewSize(J,Q){return this.getViewBounds(J,IW,wW),Q.subVectors(wW,IW)}setViewOffset(J,Q,Z,W,H,$){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=W,this.view.width=H,this.view.height=$,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(cJ*0.5*this.fov)/this.zoom,Z=2*Q,W=this.aspect*Z,H=-0.5*W,$=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:U}=$;H+=$.offsetX*W/Y,Q-=$.offsetY*Z/U,W*=$.width/Y,Z*=$.height/U}let K=this.filmOffset;if(K!==0)H+=J*K/this.getFilmWidth();this.projectionMatrix.makePerspective(H,H+W,Q,Q-Z,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var Z8=-90,W8=1;class qZ extends I6{constructor(J,Q,Z){super();this.type="CubeCamera",this.renderTarget=Z,this.coordinateSystem=null,this.activeMipmapLevel=0;let W=new g6(Z8,W8,J,Q);W.layers=this.layers,this.add(W);let H=new g6(Z8,W8,J,Q);H.layers=this.layers,this.add(H);let $=new g6(Z8,W8,J,Q);$.layers=this.layers,this.add($);let K=new g6(Z8,W8,J,Q);K.layers=this.layers,this.add(K);let Y=new g6(Z8,W8,J,Q);Y.layers=this.layers,this.add(Y);let U=new g6(Z8,W8,J,Q);U.layers=this.layers,this.add(U)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[Z,W,H,$,K,Y]=Q;for(let U of Q)this.remove(U);if(J===2000)Z.up.set(0,1,0),Z.lookAt(1,0,0),W.up.set(0,1,0),W.lookAt(-1,0,0),H.up.set(0,0,-1),H.lookAt(0,1,0),$.up.set(0,0,1),$.lookAt(0,-1,0),K.up.set(0,1,0),K.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)Z.up.set(0,-1,0),Z.lookAt(-1,0,0),W.up.set(0,-1,0),W.lookAt(1,0,0),H.up.set(0,0,1),H.lookAt(0,1,0),$.up.set(0,0,-1),$.lookAt(0,-1,0),K.up.set(0,-1,0),K.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let U of Q)this.add(U),U.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Z,activeMipmapLevel:W}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[H,$,K,Y,U,X]=this.children,G=J.getRenderTarget(),N=J.getActiveCubeFace(),E=J.getActiveMipmapLevel(),q=J.xr.enabled;J.xr.enabled=!1;let L=Z.texture.generateMipmaps;Z.texture.generateMipmaps=!1,J.setRenderTarget(Z,0,W),J.render(Q,H),J.setRenderTarget(Z,1,W),J.render(Q,$),J.setRenderTarget(Z,2,W),J.render(Q,K),J.setRenderTarget(Z,3,W),J.render(Q,Y),J.setRenderTarget(Z,4,W),J.render(Q,U),Z.texture.generateMipmaps=L,J.setRenderTarget(Z,5,W),J.render(Q,X),J.setRenderTarget(G,N,E),J.xr.enabled=q,Z.texture.needsPMREMUpdate=!0}}class UJ extends y6{constructor(J=[],Q=301,Z,W,H,$,K,Y,U,X){super(J,Q,Z,W,H,$,K,Y,U,X);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class DZ extends h7{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let Z={width:J,height:J,depth:1},W=[Z,Z,Z,Z,Z,Z];this.texture=new UJ(W),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let Z={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},W=new B7(5,5,5),H=new J7({name:"CubemapFromEquirect",uniforms:_9(Z.uniforms),vertexShader:Z.vertexShader,fragmentShader:Z.fragmentShader,side:1,blending:0});H.uniforms.tEquirect.value=Q;let $=new T6(W,H),K=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new qZ(1,10,this).update(J,$),Q.minFilter=K,$.geometry.dispose(),$.material.dispose(),this}clear(J,Q=!0,Z=!0,W=!0){let H=J.getRenderTarget();for(let $=0;$<6;$++)J.setRenderTarget(this,$),J.clear(Q,Z,W);J.setRenderTarget(H)}}class t7 extends I6{constructor(){super();this.isGroup=!0,this.type="Group"}}var bK={type:"move"};class Q1{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new t7,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new t7,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new p,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new p;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new t7,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new p,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new p;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let Z of J.hand.values())this._getHandJoint(Q,Z)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,Z){let W=null,H=null,$=null,K=this._targetRay,Y=this._grip,U=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(U&&J.hand){$=!0;for(let L of J.hand.values()){let M=Q.getJointPose(L,Z),O=this._getHandJoint(U,L);if(M!==null)O.matrix.fromArray(M.transform.matrix),O.matrix.decompose(O.position,O.rotation,O.scale),O.matrixWorldNeedsUpdate=!0,O.jointRadius=M.radius;O.visible=M!==null}let X=U.joints["index-finger-tip"],G=U.joints["thumb-tip"],N=X.position.distanceTo(G.position),E=0.02,q=0.005;if(U.inputState.pinching&&N>E+q)U.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!U.inputState.pinching&&N<=E-q)U.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(H=Q.getPose(J.gripSpace,Z),H!==null){if(Y.matrix.fromArray(H.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,H.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(H.linearVelocity);else Y.hasLinearVelocity=!1;if(H.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(H.angularVelocity);else Y.hasAngularVelocity=!1}}if(K!==null){if(W=Q.getPose(J.targetRaySpace,Z),W===null&&H!==null)W=H;if(W!==null){if(K.matrix.fromArray(W.transform.matrix),K.matrix.decompose(K.position,K.rotation,K.scale),K.matrixWorldNeedsUpdate=!0,W.linearVelocity)K.hasLinearVelocity=!0,K.linearVelocity.copy(W.linearVelocity);else K.hasLinearVelocity=!1;if(W.angularVelocity)K.hasAngularVelocity=!0,K.angularVelocity.copy(W.angularVelocity);else K.hasAngularVelocity=!1;this.dispatchEvent(bK)}}}if(K!==null)K.visible=W!==null;if(Y!==null)Y.visible=H!==null;if(U!==null)U.visible=$!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let Z=new t7;Z.matrixAutoUpdate=!1,Z.visible=!1,J.joints[Q.jointName]=Z,J.add(Z)}return J.joints[Q.jointName]}}class Z1{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new r0(J),this.density=Q}clone(){return new Z1(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class GJ extends I6{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new R7,this.environmentIntensity=1,this.environmentRotation=new R7,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}class OZ extends y6{constructor(J=null,Q=1,Z=1,W,H,$,K,Y,U=1003,X=1003,G,N){super(null,$,K,Y,U,X,W,H,G,N);this.isDataTexture=!0,this.image={data:J,width:Q,height:Z},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class m8 extends w6{constructor(J,Q,Z,W=1){super(J,Q,Z);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=W}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var H8=new H6,TW=new H6,y1=[],AW=new x7,gK=new H6,l8=new T6,d8=new B9;class O8 extends T6{constructor(J,Q,Z){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new m8(new Float32Array(Z*16),16),this.instanceColor=null,this.morphTexture=null,this.count=Z,this.boundingBox=null,this.boundingSphere=null;for(let W=0;W<Z;W++)this.setMatrixAt(W,gK)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new x7;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let Z=0;Z<Q;Z++)this.getMatrixAt(Z,H8),AW.copy(J.boundingBox).applyMatrix4(H8),this.boundingBox.union(AW)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new B9;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let Z=0;Z<Q;Z++)this.getMatrixAt(Z,H8),d8.copy(J.boundingSphere).applyMatrix4(H8),this.boundingSphere.union(d8)}copy(J,Q){if(super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),J.morphTexture!==null)this.morphTexture=J.morphTexture.clone();if(J.instanceColor!==null)this.instanceColor=J.instanceColor.clone();if(this.count=J.count,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}getColorAt(J,Q){Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let Z=Q.morphTargetInfluences,W=this.morphTexture.source.data.data,H=Z.length+1,$=J*H+1;for(let K=0;K<Z.length;K++)Z[K]=W[$+K]}raycast(J,Q){let Z=this.matrixWorld,W=this.count;if(l8.geometry=this.geometry,l8.material=this.material,l8.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(d8.copy(this.boundingSphere),d8.applyMatrix4(Z),J.ray.intersectsSphere(d8)===!1)return;for(let H=0;H<W;H++){this.getMatrixAt(H,H8),TW.multiplyMatrices(Z,H8),l8.matrixWorld=TW,l8.raycast(J,y1);for(let $=0,K=y1.length;$<K;$++){let Y=y1[$];Y.instanceId=H,Y.object=this,Q.push(Y)}y1.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new m8(new Float32Array(this.instanceMatrix.count*3).fill(1),3);Q.toArray(this.instanceColor.array,J*3)}setMatrixAt(J,Q){Q.toArray(this.instanceMatrix.array,J*16)}setMorphAt(J,Q){let Z=Q.morphTargetInfluences,W=Z.length+1;if(this.morphTexture===null)this.morphTexture=new OZ(new Float32Array(W*this.count),W,this.count,1028,1015);let H=this.morphTexture.source.data.data,$=0;for(let U=0;U<Z.length;U++)$+=Z[U];let K=this.geometry.morphTargetsRelative?1:1-$,Y=W*J;H[Y]=K,H.set(Z,Y+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var qQ=new p,pK=new p,lK=new n0;class v7{constructor(J=new p(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,Z,W){return this.normal.set(J,Q,Z),this.constant=W,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,Z){let W=qQ.subVectors(Z,Q).cross(pK.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(W,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let Z=J.delta(qQ),W=this.normal.dot(Z);if(W===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let H=-(J.start.dot(this.normal)+this.constant)/W;if(H<0||H>1)return null;return Q.copy(J.start).addScaledVector(Z,H)}intersectsLine(J){let Q=this.distanceToPoint(J.start),Z=this.distanceToPoint(J.end);return Q<0&&Z>0||Z<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let Z=Q||lK.getNormalMatrix(J),W=this.coplanarPoint(qQ).applyMatrix4(J),H=this.normal.applyMatrix3(Z).normalize();return this.constant=-W.dot(H),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var M9=new B9,dK=new J6(0.5,0.5),h1=new p;class W1{constructor(J=new v7,Q=new v7,Z=new v7,W=new v7,H=new v7,$=new v7){this.planes=[J,Q,Z,W,H,$]}set(J,Q,Z,W,H,$){let K=this.planes;return K[0].copy(J),K[1].copy(Q),K[2].copy(Z),K[3].copy(W),K[4].copy(H),K[5].copy($),this}copy(J){let Q=this.planes;for(let Z=0;Z<6;Z++)Q[Z].copy(J.planes[Z]);return this}setFromProjectionMatrix(J,Q=2000,Z=!1){let W=this.planes,H=J.elements,$=H[0],K=H[1],Y=H[2],U=H[3],X=H[4],G=H[5],N=H[6],E=H[7],q=H[8],L=H[9],M=H[10],O=H[11],D=H[12],z=H[13],_=H[14],P=H[15];if(W[0].setComponents(U-$,E-X,O-q,P-D).normalize(),W[1].setComponents(U+$,E+X,O+q,P+D).normalize(),W[2].setComponents(U+K,E+G,O+L,P+z).normalize(),W[3].setComponents(U-K,E-G,O-L,P-z).normalize(),Z)W[4].setComponents(Y,N,M,_).normalize(),W[5].setComponents(U-Y,E-N,O-M,P-_).normalize();else if(W[4].setComponents(U-Y,E-N,O-M,P-_).normalize(),Q===2000)W[5].setComponents(U+Y,E+N,O+M,P+_).normalize();else if(Q===2001)W[5].setComponents(Y,N,M,_).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();M9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();M9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(M9)}intersectsSprite(J){M9.center.set(0,0,0);let Q=dK.distanceTo(J.center);return M9.radius=0.7071067811865476+Q,M9.applyMatrix4(J.matrixWorld),this.intersectsSphere(M9)}intersectsSphere(J){let Q=this.planes,Z=J.center,W=-J.radius;for(let H=0;H<6;H++)if(Q[H].distanceToPoint(Z)<W)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let Z=0;Z<6;Z++){let W=Q[Z];if(h1.x=W.normal.x>0?J.max.x:J.min.x,h1.y=W.normal.y>0?J.max.y:J.min.y,h1.z=W.normal.z>0?J.max.z:J.min.z,W.distanceToPoint(h1)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class EJ extends y6{constructor(J,Q,Z=1014,W,H,$,K=1003,Y=1003,U,X=1026,G=1){if(X!==1026&&X!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let N={width:J,height:Q,depth:G};super(N,W,H,$,K,Y,X,Z,U);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new J1(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class NJ extends y6{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class W9 extends c6{constructor(J=1,Q=1,Z=1,W=32,H=1,$=!1,K=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:Z,radialSegments:W,heightSegments:H,openEnded:$,thetaStart:K,thetaLength:Y};let U=this;W=Math.floor(W),H=Math.floor(H);let X=[],G=[],N=[],E=[],q=0,L=[],M=Z/2,O=0;if(D(),$===!1){if(J>0)z(!0);if(Q>0)z(!1)}this.setIndex(X),this.setAttribute("position",new h6(G,3)),this.setAttribute("normal",new h6(N,3)),this.setAttribute("uv",new h6(E,2));function D(){let _=new p,P=new p,A=0,T=(Q-J)/Z;for(let w=0;w<=H;w++){let h=[],V=w/H,k=V*(Q-J)+J;for(let I=0;I<=W;I++){let v=I/W,g=v*Y+K,f=Math.sin(g),x=Math.cos(g);P.x=k*f,P.y=-V*Z+M,P.z=k*x,G.push(P.x,P.y,P.z),_.set(f,T,x).normalize(),N.push(_.x,_.y,_.z),E.push(v,1-V),h.push(q++)}L.push(h)}for(let w=0;w<W;w++)for(let h=0;h<H;h++){let V=L[h][w],k=L[h+1][w],I=L[h+1][w+1],v=L[h][w+1];if(J>0||h!==0)X.push(V,k,v),A+=3;if(Q>0||h!==H-1)X.push(k,I,v),A+=3}U.addGroup(O,A,0),O+=A}function z(_){let P=q,A=new J6,T=new p,w=0,h=_===!0?J:Q,V=_===!0?1:-1;for(let I=1;I<=W;I++)G.push(0,M*V,0),N.push(0,V,0),E.push(0.5,0.5),q++;let k=q;for(let I=0;I<=W;I++){let g=I/W*Y+K,f=Math.cos(g),x=Math.sin(g);T.x=h*x,T.y=M*V,T.z=h*f,G.push(T.x,T.y,T.z),N.push(0,V,0),A.x=f*0.5+0.5,A.y=x*0.5*V+0.5,E.push(A.x,A.y),q++}for(let I=0;I<W;I++){let v=P+I,g=k+I;if(_===!0)X.push(g,g+1,v);else X.push(g+1,g,v);w+=3}U.addGroup(O,w,_===!0?1:2),O+=w}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new W9(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class FZ{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(J,Q){let Z=this.getUtoTmapping(J);return this.getPoint(Z,Q)}getPoints(J=5){let Q=[];for(let Z=0;Z<=J;Z++)Q.push(this.getPoint(Z/J));return Q}getSpacedPoints(J=5){let Q=[];for(let Z=0;Z<=J;Z++)Q.push(this.getPointAt(Z/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],Z,W=this.getPoint(0),H=0;Q.push(0);for(let $=1;$<=J;$++)Z=this.getPoint($/J),H+=Z.distanceTo(W),Q.push(H),W=Z;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let Z=this.getLengths(),W=0,H=Z.length,$;if(Q)$=Q;else $=J*Z[H-1];let K=0,Y=H-1,U;while(K<=Y)if(W=Math.floor(K+(Y-K)/2),U=Z[W]-$,U<0)K=W+1;else if(U>0)Y=W-1;else{Y=W;break}if(W=Y,Z[W]===$)return W/(H-1);let X=Z[W],N=Z[W+1]-X,E=($-X)/N;return(W+E)/(H-1)}getTangent(J,Q){let W=J-0.0001,H=J+0.0001;if(W<0)W=0;if(H>1)H=1;let $=this.getPoint(W),K=this.getPoint(H),Y=Q||($.isVector2?new J6:new p);return Y.copy(K).sub($).normalize(),Y}getTangentAt(J,Q){let Z=this.getUtoTmapping(J);return this.getTangent(Z,Q)}computeFrenetFrames(J,Q=!1){let Z=new p,W=[],H=[],$=[],K=new p,Y=new H6;for(let E=0;E<=J;E++){let q=E/J;W[E]=this.getTangentAt(q,new p)}H[0]=new p,$[0]=new p;let U=Number.MAX_VALUE,X=Math.abs(W[0].x),G=Math.abs(W[0].y),N=Math.abs(W[0].z);if(X<=U)U=X,Z.set(1,0,0);if(G<=U)U=G,Z.set(0,1,0);if(N<=U)Z.set(0,0,1);K.crossVectors(W[0],Z).normalize(),H[0].crossVectors(W[0],K),$[0].crossVectors(W[0],H[0]);for(let E=1;E<=J;E++){if(H[E]=H[E-1].clone(),$[E]=$[E-1].clone(),K.crossVectors(W[E-1],W[E]),K.length()>Number.EPSILON){K.normalize();let q=Math.acos(a0(W[E-1].dot(W[E]),-1,1));H[E].applyMatrix4(Y.makeRotationAxis(K,q))}$[E].crossVectors(W[E],H[E])}if(Q===!0){let E=Math.acos(a0(H[0].dot(H[J]),-1,1));if(E/=J,W[0].dot(K.crossVectors(H[0],H[J]))>0)E=-E;for(let q=1;q<=J;q++)H[q].applyMatrix4(Y.makeRotationAxis(W[q],E*q)),$[q].crossVectors(W[q],H[q])}return{tangents:W,normals:H,binormals:$}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}function RZ(){let J=0,Q=0,Z=0,W=0;function H($,K,Y,U){J=$,Q=Y,Z=-3*$+3*K-2*Y-U,W=2*$-2*K+Y+U}return{initCatmullRom:function($,K,Y,U,X){H(K,Y,X*(Y-$),X*(U-K))},initNonuniformCatmullRom:function($,K,Y,U,X,G,N){let E=(K-$)/X-(Y-$)/(X+G)+(Y-K)/G,q=(Y-K)/G-(U-K)/(G+N)+(U-Y)/N;E*=G,q*=G,H(K,Y,E,q)},calc:function($){let K=$*$,Y=K*$;return J+Q*$+Z*K+W*Y}}}var x1=new p,DQ=new RZ,OQ=new RZ,FQ=new RZ;class qJ extends FZ{constructor(J=[],Q=!1,Z="centripetal",W=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=Z,this.tension=W}getPoint(J,Q=new p){let Z=Q,W=this.points,H=W.length,$=(H-(this.closed?0:1))*J,K=Math.floor($),Y=$-K;if(this.closed)K+=K>0?0:(Math.floor(Math.abs(K)/H)+1)*H;else if(Y===0&&K===H-1)K=H-2,Y=1;let U,X;if(this.closed||K>0)U=W[(K-1)%H];else x1.subVectors(W[0],W[1]).add(W[0]),U=x1;let G=W[K%H],N=W[(K+1)%H];if(this.closed||K+2<H)X=W[(K+2)%H];else x1.subVectors(W[H-1],W[H-2]).add(W[H-1]),X=x1;if(this.curveType==="centripetal"||this.curveType==="chordal"){let E=this.curveType==="chordal"?0.5:0.25,q=Math.pow(U.distanceToSquared(G),E),L=Math.pow(G.distanceToSquared(N),E),M=Math.pow(N.distanceToSquared(X),E);if(L<0.0001)L=1;if(q<0.0001)q=L;if(M<0.0001)M=L;DQ.initNonuniformCatmullRom(U.x,G.x,N.x,X.x,q,L,M),OQ.initNonuniformCatmullRom(U.y,G.y,N.y,X.y,q,L,M),FQ.initNonuniformCatmullRom(U.z,G.z,N.z,X.z,q,L,M)}else if(this.curveType==="catmullrom")DQ.initCatmullRom(U.x,G.x,N.x,X.x,this.tension),OQ.initCatmullRom(U.y,G.y,N.y,X.y,this.tension),FQ.initCatmullRom(U.z,G.z,N.z,X.z,this.tension);return Z.set(DQ.calc(Y),OQ.calc(Y),FQ.calc(Y)),Z}copy(J){super.copy(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let W=J.points[Q];this.points.push(W.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,Z=this.points.length;Q<Z;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let W=J.points[Q];this.points.push(new p().fromArray(W))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}class H1 extends c6{constructor(J=1,Q=1,Z=1,W=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:Z,heightSegments:W};let H=J/2,$=Q/2,K=Math.floor(Z),Y=Math.floor(W),U=K+1,X=Y+1,G=J/K,N=Q/Y,E=[],q=[],L=[],M=[];for(let O=0;O<X;O++){let D=O*N-$;for(let z=0;z<U;z++){let _=z*G-H;q.push(_,-D,0),L.push(0,0,1),M.push(z/K),M.push(1-O/Y)}}for(let O=0;O<Y;O++)for(let D=0;D<K;D++){let z=D+U*O,_=D+U*(O+1),P=D+1+U*(O+1),A=D+1+U*O;E.push(z,_,A),E.push(_,P,A)}this.setIndex(E),this.setAttribute("position",new h6(q,3)),this.setAttribute("normal",new h6(L,3)),this.setAttribute("uv",new h6(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new H1(J.width,J.height,J.widthSegments,J.heightSegments)}}class F8 extends c6{constructor(J=1,Q=32,Z=16,W=0,H=Math.PI*2,$=0,K=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:Z,phiStart:W,phiLength:H,thetaStart:$,thetaLength:K},Q=Math.max(3,Math.floor(Q)),Z=Math.max(2,Math.floor(Z));let Y=Math.min($+K,Math.PI),U=0,X=[],G=new p,N=new p,E=[],q=[],L=[],M=[];for(let O=0;O<=Z;O++){let D=[],z=O/Z,_=0;if(O===0&&$===0)_=0.5/Q;else if(O===Z&&Y===Math.PI)_=-0.5/Q;for(let P=0;P<=Q;P++){let A=P/Q;G.x=-J*Math.cos(W+A*H)*Math.sin($+z*K),G.y=J*Math.cos($+z*K),G.z=J*Math.sin(W+A*H)*Math.sin($+z*K),q.push(G.x,G.y,G.z),N.copy(G).normalize(),L.push(N.x,N.y,N.z),M.push(A+_,1-z),D.push(U++)}X.push(D)}for(let O=0;O<Z;O++)for(let D=0;D<Q;D++){let z=X[O][D+1],_=X[O][D],P=X[O+1][D],A=X[O+1][D+1];if(O!==0||$>0)E.push(z,_,A);if(O!==Z-1||Y<Math.PI)E.push(_,P,A)}this.setIndex(E),this.setAttribute("position",new h6(q,3)),this.setAttribute("normal",new h6(L,3)),this.setAttribute("uv",new h6(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new F8(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class MZ extends D8{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class LZ extends D8{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function b1(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function uK(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class R8{constructor(J,Q,Z,W){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=W!==void 0?W:new Q.constructor(Z),this.sampleValues=Q,this.valueSize=Z,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,Z=this._cachedIndex,W=Q[Z],H=Q[Z-1];Z:{J:{let $;Q:{W:if(!(J<W)){for(let K=Z+2;;){if(W===void 0){if(J<H)break W;return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}if(Z===K)break;if(H=W,W=Q[++Z],J<W)break J}$=Q.length;break Q}if(!(J>=H)){let K=Q[1];if(J<K)Z=2,H=K;for(let Y=Z-2;;){if(H===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===Y)break;if(W=H,H=Q[--Z-1],J>=H)break J}$=Z,Z=0;break Q}break Z}while(Z<$){let K=Z+$>>>1;if(J<Q[K])$=K;else Z=K+1}if(W=Q[Z],H=Q[Z-1],H===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(W===void 0)return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}this._cachedIndex=Z,this.intervalChanged_(Z,H,W)}return this.interpolate_(Z,H,J,W)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,Z=this.sampleValues,W=this.valueSize,H=J*W;for(let $=0;$!==W;++$)Q[$]=Z[H+$];return Q}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class VZ extends R8{constructor(J,Q,Z,W){super(J,Q,Z,W);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,Z){let W=this.parameterPositions,H=J-2,$=J+1,K=W[H],Y=W[$];if(K===void 0)switch(this.getSettings_().endingStart){case 2401:H=J,K=2*Q-Z;break;case 2402:H=W.length-2,K=Q+W[H]-W[H+1];break;default:H=J,K=Z}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:$=J,Y=2*Z-Q;break;case 2402:$=1,Y=Z+W[1]-W[0];break;default:$=J-1,Y=Q}let U=(Z-Q)*0.5,X=this.valueSize;this._weightPrev=U/(Q-K),this._weightNext=U/(Y-Z),this._offsetPrev=H*X,this._offsetNext=$*X}interpolate_(J,Q,Z,W){let H=this.resultBuffer,$=this.sampleValues,K=this.valueSize,Y=J*K,U=Y-K,X=this._offsetPrev,G=this._offsetNext,N=this._weightPrev,E=this._weightNext,q=(Z-Q)/(W-Q),L=q*q,M=L*q,O=-N*M+2*N*L-N*q,D=(1+N)*M+(-1.5-2*N)*L+(-0.5+N)*q+1,z=(-1-E)*M+(1.5+E)*L+0.5*q,_=E*M-E*L;for(let P=0;P!==K;++P)H[P]=O*$[X+P]+D*$[U+P]+z*$[Y+P]+_*$[G+P];return H}}class kZ extends R8{constructor(J,Q,Z,W){super(J,Q,Z,W)}interpolate_(J,Q,Z,W){let H=this.resultBuffer,$=this.sampleValues,K=this.valueSize,Y=J*K,U=Y-K,X=(Z-Q)/(W-Q),G=1-X;for(let N=0;N!==K;++N)H[N]=$[U+N]*G+$[Y+N]*X;return H}}class BZ extends R8{constructor(J,Q,Z,W){super(J,Q,Z,W)}interpolate_(J){return this.copySampleValue_(J-1)}}class Y7{constructor(J,Q,Z,W){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=b1(Q,this.TimeBufferType),this.values=b1(Z,this.ValueBufferType),this.setInterpolation(W||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,Z;if(Q.toJSON!==this.toJSON)Z=Q.toJSON(J);else{Z={name:J.name,times:b1(J.times,Array),values:b1(J.values,Array)};let W=J.getInterpolation();if(W!==J.DefaultInterpolation)Z.interpolation=W}return Z.type=J.ValueTypeName,Z}InterpolantFactoryMethodDiscrete(J){return new BZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new kZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new VZ(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let Z="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Z);return console.warn("THREE.KeyframeTrack:",Z),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let Z=0,W=Q.length;Z!==W;++Z)Q[Z]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let Z=0,W=Q.length;Z!==W;++Z)Q[Z]*=J}return this}trim(J,Q){let Z=this.times,W=Z.length,H=0,$=W-1;while(H!==W&&Z[H]<J)++H;while($!==-1&&Z[$]>Q)--$;if(++$,H!==0||$!==W){if(H>=$)$=Math.max($,1),H=$-1;let K=this.getValueSize();this.times=Z.slice(H,$),this.values=this.values.slice(H*K,$*K)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let Z=this.times,W=this.values,H=Z.length;if(H===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let $=null;for(let K=0;K!==H;K++){let Y=Z[K];if(typeof Y==="number"&&isNaN(Y)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,K,Y),J=!1;break}if($!==null&&$>Y){console.error("THREE.KeyframeTrack: Out of order keys.",this,K,Y,$),J=!1;break}$=Y}if(W!==void 0){if(uK(W))for(let K=0,Y=W.length;K!==Y;++K){let U=W[K];if(isNaN(U)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,K,U),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),Z=this.getValueSize(),W=this.getInterpolation()===2302,H=J.length-1,$=1;for(let K=1;K<H;++K){let Y=!1,U=J[K],X=J[K+1];if(U!==X&&(K!==1||U!==J[0]))if(!W){let G=K*Z,N=G-Z,E=G+Z;for(let q=0;q!==Z;++q){let L=Q[G+q];if(L!==Q[N+q]||L!==Q[E+q]){Y=!0;break}}}else Y=!0;if(Y){if(K!==$){J[$]=J[K];let G=K*Z,N=$*Z;for(let E=0;E!==Z;++E)Q[N+E]=Q[G+E]}++$}}if(H>0){J[$]=J[H];for(let K=H*Z,Y=$*Z,U=0;U!==Z;++U)Q[Y+U]=Q[K+U];++$}if($!==J.length)this.times=J.slice(0,$),this.values=Q.slice(0,$*Z);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),W=new this.constructor(this.name,J,Q);return W.createInterpolant=this.createInterpolant,W}}Y7.prototype.ValueTypeName="";Y7.prototype.TimeBufferType=Float32Array;Y7.prototype.ValueBufferType=Float32Array;Y7.prototype.DefaultInterpolation=2301;class C9 extends Y7{constructor(J,Q,Z){super(J,Q,Z)}}C9.prototype.ValueTypeName="bool";C9.prototype.ValueBufferType=Array;C9.prototype.DefaultInterpolation=2300;C9.prototype.InterpolantFactoryMethodLinear=void 0;C9.prototype.InterpolantFactoryMethodSmooth=void 0;class _Z extends Y7{constructor(J,Q,Z,W){super(J,Q,Z,W)}}_Z.prototype.ValueTypeName="color";class CZ extends Y7{constructor(J,Q,Z,W){super(J,Q,Z,W)}}CZ.prototype.ValueTypeName="number";class zZ extends R8{constructor(J,Q,Z,W){super(J,Q,Z,W)}interpolate_(J,Q,Z,W){let H=this.resultBuffer,$=this.sampleValues,K=this.valueSize,Y=(Z-Q)/(W-Q),U=J*K;for(let X=U+K;U!==X;U+=4)k7.slerpFlat(H,0,$,U-K,$,U,Y);return H}}class DJ extends Y7{constructor(J,Q,Z,W){super(J,Q,Z,W)}InterpolantFactoryMethodLinear(J){return new zZ(this.times,this.values,this.getValueSize(),J)}}DJ.prototype.ValueTypeName="quaternion";DJ.prototype.InterpolantFactoryMethodSmooth=void 0;class z9 extends Y7{constructor(J,Q,Z){super(J,Q,Z)}}z9.prototype.ValueTypeName="string";z9.prototype.ValueBufferType=Array;z9.prototype.DefaultInterpolation=2300;z9.prototype.InterpolantFactoryMethodLinear=void 0;z9.prototype.InterpolantFactoryMethodSmooth=void 0;class PZ extends Y7{constructor(J,Q,Z,W){super(J,Q,Z,W)}}PZ.prototype.ValueTypeName="vector";class IZ{constructor(J,Q,Z){let W=this,H=!1,$=0,K=0,Y=void 0,U=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=Z,this.abortController=new AbortController,this.itemStart=function(X){if(K++,H===!1){if(W.onStart!==void 0)W.onStart(X,$,K)}H=!0},this.itemEnd=function(X){if($++,W.onProgress!==void 0)W.onProgress(X,$,K);if($===K){if(H=!1,W.onLoad!==void 0)W.onLoad()}},this.itemError=function(X){if(W.onError!==void 0)W.onError(X)},this.resolveURL=function(X){if(Y)return Y(X);return X},this.setURLModifier=function(X){return Y=X,this},this.addHandler=function(X,G){return U.push(X,G),this},this.removeHandler=function(X){let G=U.indexOf(X);if(G!==-1)U.splice(G,2);return this},this.getHandler=function(X){for(let G=0,N=U.length;G<N;G+=2){let E=U[G],q=U[G+1];if(E.global)E.lastIndex=0;if(E.test(X))return q}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var gH=new IZ;class wZ{constructor(J){this.manager=J!==void 0?J:gH,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let Z=this;return new Promise(function(W,H){Z.load(J,W,Q,H)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}abort(){return this}}wZ.DEFAULT_MATERIAL_NAME="__DEFAULT";class OJ extends I6{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new r0(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class FJ extends OJ{constructor(J,Q,Z){super(J,Z);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(I6.DEFAULT_UP),this.updateMatrix(),this.groundColor=new r0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var RQ=new H6,SW=new p,jW=new p;class pH{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new J6(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new H6,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new W1,this._frameExtents=new J6(1,1),this._viewportCount=1,this._viewports=[new L6(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,Z=this.matrix;if(SW.setFromMatrixPosition(J.matrixWorld),Q.position.copy(SW),jW.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(jW),Q.updateMatrixWorld(),RQ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(RQ,Q.coordinateSystem,Q.reversedDepth),Q.reversedDepth)Z.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else Z.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);Z.multiply(RQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}class RJ extends XJ{constructor(J=-1,Q=1,Z=1,W=-1,H=0.1,$=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=Z,this.bottom=W,this.near=H,this.far=$,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,Z,W,H,$){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=W,this.view.width=H,this.view.height=$,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),Z=(this.right+this.left)/2,W=(this.top+this.bottom)/2,H=Z-J,$=Z+J,K=W+Q,Y=W-Q;if(this.view!==null&&this.view.enabled){let U=(this.right-this.left)/this.view.fullWidth/this.zoom,X=(this.top-this.bottom)/this.view.fullHeight/this.zoom;H+=U*this.view.offsetX,$=H+U*this.view.width,K-=X*this.view.offsetY,Y=K-X*this.view.height}this.projectionMatrix.makeOrthographic(H,$,K,Y,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class lH extends pH{constructor(){super(new RJ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class MJ extends OJ{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(I6.DEFAULT_UP),this.updateMatrix(),this.target=new I6,this.shadow=new lH}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class TZ extends g6{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J}}var AZ="\\[\\]\\.:\\/",mK=new RegExp("["+AZ+"]","g"),SZ="[^"+AZ+"]",cK="[^"+AZ.replace("\\.","")+"]",nK=/((?:WC+[\/:])*)/.source.replace("WC",SZ),sK=/(WCOD+)?/.source.replace("WCOD",cK),oK=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",SZ),iK=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",SZ),aK=new RegExp("^"+nK+sK+oK+iK+"$"),rK=["material","materials","bones","map"];class dH{constructor(J,Q,Z){let W=Z||Y6.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,W)}getValue(J,Q){this.bind();let Z=this._targetGroup.nCachedObjects_,W=this._bindings[Z];if(W!==void 0)W.getValue(J,Q)}setValue(J,Q){let Z=this._bindings;for(let W=this._targetGroup.nCachedObjects_,H=Z.length;W!==H;++W)Z[W].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].unbind()}}class Y6{constructor(J,Q,Z){this.path=Q,this.parsedPath=Z||Y6.parseTrackName(Q),this.node=Y6.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,Z){if(!(J&&J.isAnimationObjectGroup))return new Y6(J,Q,Z);else return new Y6.Composite(J,Q,Z)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(mK,"")}static parseTrackName(J){let Q=aK.exec(J);if(Q===null)throw Error("PropertyBinding: Cannot parse trackName: "+J);let Z={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},W=Z.nodeName&&Z.nodeName.lastIndexOf(".");if(W!==void 0&&W!==-1){let H=Z.nodeName.substring(W+1);if(rK.indexOf(H)!==-1)Z.nodeName=Z.nodeName.substring(0,W),Z.objectName=H}if(Z.propertyName===null||Z.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+J);return Z}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let Z=J.skeleton.getBoneByName(Q);if(Z!==void 0)return Z}if(J.children){let Z=function(H){for(let $=0;$<H.length;$++){let K=H[$];if(K.name===Q||K.uuid===Q)return K;let Y=Z(K.children);if(Y)return Y}return null},W=Z(J.children);if(W)return W}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let Z=this.resolvedProperty;for(let W=0,H=Z.length;W!==H;++W)J[Q++]=Z[W]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let Z=this.resolvedProperty;for(let W=0,H=Z.length;W!==H;++W)Z[W]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let W=0,H=Z.length;W!==H;++W)Z[W]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let W=0,H=Z.length;W!==H;++W)Z[W]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,Z=Q.objectName,W=Q.propertyName,H=Q.propertyIndex;if(!J)J=Y6.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(Z){let U=Q.objectIndex;switch(Z){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let X=0;X<J.length;X++)if(J[X].name===U){U=X;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[Z]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[Z]}if(U!==void 0){if(J[U]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[U]}}let $=J[W];if($===void 0){let U=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+U+"."+W+" but it wasn't found.",J);return}let K=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)K=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)K=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(H!==void 0){if(W==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[H]!==void 0)H=J.morphTargetDictionary[H]}Y=this.BindingType.ArrayElement,this.resolvedProperty=$,this.propertyIndex=H}else if($.fromArray!==void 0&&$.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=$;else if(Array.isArray($))Y=this.BindingType.EntireArray,this.resolvedProperty=$;else this.propertyName=W;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][K]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Y6.Composite=dH;Y6.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Y6.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Y6.prototype.GetterByBindingType=[Y6.prototype._getValue_direct,Y6.prototype._getValue_array,Y6.prototype._getValue_arrayElement,Y6.prototype._getValue_toArray];Y6.prototype.SetterByBindingTypeAndVersioning=[[Y6.prototype._setValue_direct,Y6.prototype._setValue_direct_setNeedsUpdate,Y6.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Y6.prototype._setValue_array,Y6.prototype._setValue_array_setNeedsUpdate,Y6.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Y6.prototype._setValue_arrayElement,Y6.prototype._setValue_arrayElement_setNeedsUpdate,Y6.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Y6.prototype._setValue_fromArray,Y6.prototype._setValue_fromArray_setNeedsUpdate,Y6.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PE=new Float32Array(1);function jZ(J,Q,Z,W){let H=tK(W);switch(Z){case 1021:return J*Q;case 1028:return J*Q/H.components*H.byteLength;case 1029:return J*Q/H.components*H.byteLength;case 1030:return J*Q*2/H.components*H.byteLength;case 1031:return J*Q*2/H.components*H.byteLength;case 1022:return J*Q*3/H.components*H.byteLength;case 1023:return J*Q*4/H.components*H.byteLength;case 1033:return J*Q*4/H.components*H.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${Z} format.`)}function tK(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function N$(){let J=null,Q=!1,Z=null,W=null;function H($,K){Z($,K),W=J.requestAnimationFrame(H)}return{start:function(){if(Q===!0)return;if(Z===null)return;W=J.requestAnimationFrame(H),Q=!0},stop:function(){J.cancelAnimationFrame(W),Q=!1},setAnimationLoop:function($){Z=$},setContext:function($){J=$}}}function HY(J){let Q=new WeakMap;function Z(Y,U){let{array:X,usage:G}=Y,N=X.byteLength,E=J.createBuffer();J.bindBuffer(U,E),J.bufferData(U,X,G),Y.onUploadCallback();let q;if(X instanceof Float32Array)q=J.FLOAT;else if(typeof Float16Array<"u"&&X instanceof Float16Array)q=J.HALF_FLOAT;else if(X instanceof Uint16Array)if(Y.isFloat16BufferAttribute)q=J.HALF_FLOAT;else q=J.UNSIGNED_SHORT;else if(X instanceof Int16Array)q=J.SHORT;else if(X instanceof Uint32Array)q=J.UNSIGNED_INT;else if(X instanceof Int32Array)q=J.INT;else if(X instanceof Int8Array)q=J.BYTE;else if(X instanceof Uint8Array)q=J.UNSIGNED_BYTE;else if(X instanceof Uint8ClampedArray)q=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+X);return{buffer:E,type:q,bytesPerElement:X.BYTES_PER_ELEMENT,version:Y.version,size:N}}function W(Y,U,X){let{array:G,updateRanges:N}=U;if(J.bindBuffer(X,Y),N.length===0)J.bufferSubData(X,0,G);else{N.sort((q,L)=>q.start-L.start);let E=0;for(let q=1;q<N.length;q++){let L=N[E],M=N[q];if(M.start<=L.start+L.count+1)L.count=Math.max(L.count,M.start+M.count-L.start);else++E,N[E]=M}N.length=E+1;for(let q=0,L=N.length;q<L;q++){let M=N[q];J.bufferSubData(X,M.start*G.BYTES_PER_ELEMENT,G,M.start,M.count)}U.clearUpdateRanges()}U.onUploadCallback()}function H(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function $(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let U=Q.get(Y);if(U)J.deleteBuffer(U.buffer),Q.delete(Y)}function K(Y,U){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let G=Q.get(Y);if(!G||G.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let X=Q.get(Y);if(X===void 0)Q.set(Y,Z(Y,U));else if(X.version<Y.version){if(X.size!==Y.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");W(X.buffer,Y,U),X.version=Y.version}}return{get:H,remove:$,update:K}}var $Y=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,KY=`#ifdef USE_ALPHAHASH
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
#endif`,YY=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,XY=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,UY=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,GY=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,EY=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT )
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN )
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,NY=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qY=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,DY=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,OY=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,FY=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,RY=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,MY=`#ifdef USE_IRIDESCENCE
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
#endif`,LY=`#ifdef USE_BUMPMAP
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
#endif`,VY=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,BY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_Y=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,CY=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zY=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,PY=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,IY=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,wY=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,TY=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,AY=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,SY=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jY=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vY=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fY=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yY="gl_FragColor = linearToOutputTexel( gl_FragColor );",hY=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xY=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,bY=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,gY=`#ifdef USE_ENVMAP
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
#endif`,pY=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lY=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dY=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uY=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mY=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cY=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nY=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sY=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,oY=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aY=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,rY=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,tY=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,JX=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,QX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ZX=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,WX=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,HX=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$X=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,KX=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,YX=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,XX=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UX=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GX=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,EX=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,NX=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qX=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,DX=`#if defined( USE_POINTS_UV )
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
#endif`,OX=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,FX=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,RX=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,MX=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,LX=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VX=`#ifdef USE_MORPHTARGETS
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
#endif`,kX=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,BX=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_X=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,CX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PX=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,IX=`#ifdef USE_NORMALMAP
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
#endif`,wX=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,TX=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,AX=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,SX=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jX=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vX=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,fX=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yX=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hX=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xX=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bX=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gX=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pX=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;

		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,lX=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,dX=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,uX=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,mX=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cX=`#ifdef USE_SKINNING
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
#endif`,nX=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sX=`#ifdef USE_SKINNING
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
#endif`,oX=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iX=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,aX=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rX=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tX=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,eX=`#ifdef USE_TRANSMISSION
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
#endif`,JU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WU=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,HU=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$U=`uniform sampler2D t2D;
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
}`,KU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YU=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,UU=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GU=`#include <common>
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
}`,EU=`#if DEPTH_PACKING == 3200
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
}`,NU=`#define DISTANCE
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
}`,qU=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,DU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,OU=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FU=`uniform float scale;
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
}`,RU=`uniform vec3 diffuse;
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
}`,MU=`#include <common>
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
}`,LU=`uniform vec3 diffuse;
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
}`,VU=`#define LAMBERT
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
}`,kU=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,BU=`#define MATCAP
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
}`,_U=`#define MATCAP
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
}`,CU=`#define NORMAL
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
}`,zU=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,PU=`#define PHONG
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
}`,IU=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,wU=`#define STANDARD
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
}`,TU=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,AU=`#define TOON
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
}`,SU=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,jU=`uniform float size;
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
}`,vU=`uniform vec3 diffuse;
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
}`,fU=`#include <common>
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
}`,yU=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,hU=`uniform float rotation;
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
}`,xU=`uniform vec3 diffuse;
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
}`,s0={alphahash_fragment:$Y,alphahash_pars_fragment:KY,alphamap_fragment:YY,alphamap_pars_fragment:XY,alphatest_fragment:UY,alphatest_pars_fragment:GY,aomap_fragment:EY,aomap_pars_fragment:NY,batching_pars_vertex:qY,batching_vertex:DY,begin_vertex:OY,beginnormal_vertex:FY,bsdfs:RY,iridescence_fragment:MY,bumpmap_pars_fragment:LY,clipping_planes_fragment:VY,clipping_planes_pars_fragment:kY,clipping_planes_pars_vertex:BY,clipping_planes_vertex:_Y,color_fragment:CY,color_pars_fragment:zY,color_pars_vertex:PY,color_vertex:IY,common:wY,cube_uv_reflection_fragment:TY,defaultnormal_vertex:AY,displacementmap_pars_vertex:SY,displacementmap_vertex:jY,emissivemap_fragment:vY,emissivemap_pars_fragment:fY,colorspace_fragment:yY,colorspace_pars_fragment:hY,envmap_fragment:xY,envmap_common_pars_fragment:bY,envmap_pars_fragment:gY,envmap_pars_vertex:pY,envmap_physical_pars_fragment:rY,envmap_vertex:lY,fog_vertex:dY,fog_pars_vertex:uY,fog_fragment:mY,fog_pars_fragment:cY,gradientmap_pars_fragment:nY,lightmap_pars_fragment:sY,lights_lambert_fragment:oY,lights_lambert_pars_fragment:iY,lights_pars_begin:aY,lights_toon_fragment:tY,lights_toon_pars_fragment:eY,lights_phong_fragment:JX,lights_phong_pars_fragment:QX,lights_physical_fragment:ZX,lights_physical_pars_fragment:WX,lights_fragment_begin:HX,lights_fragment_maps:$X,lights_fragment_end:KX,logdepthbuf_fragment:YX,logdepthbuf_pars_fragment:XX,logdepthbuf_pars_vertex:UX,logdepthbuf_vertex:GX,map_fragment:EX,map_pars_fragment:NX,map_particle_fragment:qX,map_particle_pars_fragment:DX,metalnessmap_fragment:OX,metalnessmap_pars_fragment:FX,morphinstance_vertex:RX,morphcolor_vertex:MX,morphnormal_vertex:LX,morphtarget_pars_vertex:VX,morphtarget_vertex:kX,normal_fragment_begin:BX,normal_fragment_maps:_X,normal_pars_fragment:CX,normal_pars_vertex:zX,normal_vertex:PX,normalmap_pars_fragment:IX,clearcoat_normal_fragment_begin:wX,clearcoat_normal_fragment_maps:TX,clearcoat_pars_fragment:AX,iridescence_pars_fragment:SX,opaque_fragment:jX,packing:vX,premultiplied_alpha_fragment:fX,project_vertex:yX,dithering_fragment:hX,dithering_pars_fragment:xX,roughnessmap_fragment:bX,roughnessmap_pars_fragment:gX,shadowmap_pars_fragment:pX,shadowmap_pars_vertex:lX,shadowmap_vertex:dX,shadowmask_pars_fragment:uX,skinbase_vertex:mX,skinning_pars_vertex:cX,skinning_vertex:nX,skinnormal_vertex:sX,specularmap_fragment:oX,specularmap_pars_fragment:iX,tonemapping_fragment:aX,tonemapping_pars_fragment:rX,transmission_fragment:tX,transmission_pars_fragment:eX,uv_pars_fragment:JU,uv_pars_vertex:QU,uv_vertex:ZU,worldpos_vertex:WU,background_vert:HU,background_frag:$U,backgroundCube_vert:KU,backgroundCube_frag:YU,cube_vert:XU,cube_frag:UU,depth_vert:GU,depth_frag:EU,distanceRGBA_vert:NU,distanceRGBA_frag:qU,equirect_vert:DU,equirect_frag:OU,linedashed_vert:FU,linedashed_frag:RU,meshbasic_vert:MU,meshbasic_frag:LU,meshlambert_vert:VU,meshlambert_frag:kU,meshmatcap_vert:BU,meshmatcap_frag:_U,meshnormal_vert:CU,meshnormal_frag:zU,meshphong_vert:PU,meshphong_frag:IU,meshphysical_vert:wU,meshphysical_frag:TU,meshtoon_vert:AU,meshtoon_frag:SU,points_vert:jU,points_frag:vU,shadow_vert:fU,shadow_frag:yU,sprite_vert:hU,sprite_frag:xU},F0={common:{diffuse:{value:new r0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new n0},alphaMap:{value:null},alphaMapTransform:{value:new n0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new n0}},envmap:{envMap:{value:null},envMapRotation:{value:new n0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new n0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new n0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new n0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new n0},normalScale:{value:new J6(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new n0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new n0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new n0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new n0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new r0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new r0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new n0},alphaTest:{value:0},uvTransform:{value:new n0}},sprite:{diffuse:{value:new r0(16777215)},opacity:{value:1},center:{value:new J6(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new n0},alphaMap:{value:null},alphaMapTransform:{value:new n0},alphaTest:{value:0}}},_7={basic:{uniforms:x6([F0.common,F0.specularmap,F0.envmap,F0.aomap,F0.lightmap,F0.fog]),vertexShader:s0.meshbasic_vert,fragmentShader:s0.meshbasic_frag},lambert:{uniforms:x6([F0.common,F0.specularmap,F0.envmap,F0.aomap,F0.lightmap,F0.emissivemap,F0.bumpmap,F0.normalmap,F0.displacementmap,F0.fog,F0.lights,{emissive:{value:new r0(0)}}]),vertexShader:s0.meshlambert_vert,fragmentShader:s0.meshlambert_frag},phong:{uniforms:x6([F0.common,F0.specularmap,F0.envmap,F0.aomap,F0.lightmap,F0.emissivemap,F0.bumpmap,F0.normalmap,F0.displacementmap,F0.fog,F0.lights,{emissive:{value:new r0(0)},specular:{value:new r0(1118481)},shininess:{value:30}}]),vertexShader:s0.meshphong_vert,fragmentShader:s0.meshphong_frag},standard:{uniforms:x6([F0.common,F0.envmap,F0.aomap,F0.lightmap,F0.emissivemap,F0.bumpmap,F0.normalmap,F0.displacementmap,F0.roughnessmap,F0.metalnessmap,F0.fog,F0.lights,{emissive:{value:new r0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:s0.meshphysical_vert,fragmentShader:s0.meshphysical_frag},toon:{uniforms:x6([F0.common,F0.aomap,F0.lightmap,F0.emissivemap,F0.bumpmap,F0.normalmap,F0.displacementmap,F0.gradientmap,F0.fog,F0.lights,{emissive:{value:new r0(0)}}]),vertexShader:s0.meshtoon_vert,fragmentShader:s0.meshtoon_frag},matcap:{uniforms:x6([F0.common,F0.bumpmap,F0.normalmap,F0.displacementmap,F0.fog,{matcap:{value:null}}]),vertexShader:s0.meshmatcap_vert,fragmentShader:s0.meshmatcap_frag},points:{uniforms:x6([F0.points,F0.fog]),vertexShader:s0.points_vert,fragmentShader:s0.points_frag},dashed:{uniforms:x6([F0.common,F0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:s0.linedashed_vert,fragmentShader:s0.linedashed_frag},depth:{uniforms:x6([F0.common,F0.displacementmap]),vertexShader:s0.depth_vert,fragmentShader:s0.depth_frag},normal:{uniforms:x6([F0.common,F0.bumpmap,F0.normalmap,F0.displacementmap,{opacity:{value:1}}]),vertexShader:s0.meshnormal_vert,fragmentShader:s0.meshnormal_frag},sprite:{uniforms:x6([F0.sprite,F0.fog]),vertexShader:s0.sprite_vert,fragmentShader:s0.sprite_frag},background:{uniforms:{uvTransform:{value:new n0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:s0.background_vert,fragmentShader:s0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new n0}},vertexShader:s0.backgroundCube_vert,fragmentShader:s0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:s0.cube_vert,fragmentShader:s0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:s0.equirect_vert,fragmentShader:s0.equirect_frag},distanceRGBA:{uniforms:x6([F0.common,F0.displacementmap,{referencePosition:{value:new p},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:s0.distanceRGBA_vert,fragmentShader:s0.distanceRGBA_frag},shadow:{uniforms:x6([F0.lights,F0.fog,{color:{value:new r0(0)},opacity:{value:1}}]),vertexShader:s0.shadow_vert,fragmentShader:s0.shadow_frag}};_7.physical={uniforms:x6([_7.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new n0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new n0},clearcoatNormalScale:{value:new J6(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new n0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new n0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new n0},sheen:{value:0},sheenColor:{value:new r0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new n0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new n0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new n0},transmissionSamplerSize:{value:new J6},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new n0},attenuationDistance:{value:0},attenuationColor:{value:new r0(0)},specularColor:{value:new r0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new n0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new n0},anisotropyVector:{value:new J6},anisotropyMap:{value:null},anisotropyMapTransform:{value:new n0}}]),vertexShader:s0.meshphysical_vert,fragmentShader:s0.meshphysical_frag};var LJ={r:0,b:0,g:0},P9=new R7,bU=new H6;function gU(J,Q,Z,W,H,$,K){let Y=new r0(0),U=$===!0?0:1,X,G,N=null,E=0,q=null;function L(_){let P=_.isScene===!0?_.background:null;if(P&&P.isTexture)P=(_.backgroundBlurriness>0?Z:Q).get(P);return P}function M(_){let P=!1,A=L(_);if(A===null)D(Y,U);else if(A&&A.isColor)D(A,1),P=!0;let T=J.xr.getEnvironmentBlendMode();if(T==="additive")W.buffers.color.setClear(0,0,0,1,K);else if(T==="alpha-blend")W.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||P)W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function O(_,P){let A=L(P);if(A&&(A.isCubeTexture||A.mapping===s8)){if(G===void 0)G=new T6(new B7(1,1,1),new J7({name:"BackgroundCubeMaterial",uniforms:_9(_7.backgroundCube.uniforms),vertexShader:_7.backgroundCube.vertexShader,fragmentShader:_7.backgroundCube.fragmentShader,side:p6,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),G.geometry.deleteAttribute("normal"),G.geometry.deleteAttribute("uv"),G.onBeforeRender=function(T,w,h){this.matrixWorld.copyPosition(h.matrixWorld)},Object.defineProperty(G.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),H.update(G);if(P9.copy(P.backgroundRotation),P9.x*=-1,P9.y*=-1,P9.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1)P9.y*=-1,P9.z*=-1;if(G.material.uniforms.envMap.value=A,G.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,G.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,G.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,G.material.uniforms.backgroundRotation.value.setFromMatrix4(bU.makeRotationFromEuler(P9)),G.material.toneMapped=Q6.getTransfer(A.colorSpace)!==D6,N!==A||E!==A.version||q!==J.toneMapping)G.material.needsUpdate=!0,N=A,E=A.version,q=J.toneMapping;G.layers.enableAll(),_.unshift(G,G.geometry,G.material,0,0,null)}else if(A&&A.isTexture){if(X===void 0)X=new T6(new H1(2,2),new J7({name:"BackgroundMaterial",uniforms:_9(_7.background.uniforms),vertexShader:_7.background.vertexShader,fragmentShader:_7.background.fragmentShader,side:Y8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),H.update(X);if(X.material.uniforms.t2D.value=A,X.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,X.material.toneMapped=Q6.getTransfer(A.colorSpace)!==D6,A.matrixAutoUpdate===!0)A.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(A.matrix),N!==A||E!==A.version||q!==J.toneMapping)X.material.needsUpdate=!0,N=A,E=A.version,q=J.toneMapping;X.layers.enableAll(),_.unshift(X,X.geometry,X.material,0,0,null)}}function D(_,P){_.getRGB(LJ,NZ(J)),W.buffers.color.setClear(LJ.r,LJ.g,LJ.b,P,K)}function z(){if(G!==void 0)G.geometry.dispose(),G.material.dispose(),G=void 0;if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0}return{getClearColor:function(){return Y},setClearColor:function(_,P=1){Y.set(_),U=P,D(Y,U)},getClearAlpha:function(){return U},setClearAlpha:function(_){U=_,D(Y,U)},render:M,addToRenderList:O,dispose:z}}function pU(J,Q){let Z=J.getParameter(J.MAX_VERTEX_ATTRIBS),W={},H=E(null),$=H,K=!1;function Y(k,I,v,g,f){let x=!1,c=N(g,v,I);if($!==c)$=c,X($.object);if(x=q(k,g,v,f),x)L(k,g,v,f);if(f!==null)Q.update(f,J.ELEMENT_ARRAY_BUFFER);if(x||K){if(K=!1,P(k,I,v,g),f!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(f).buffer)}}function U(){return J.createVertexArray()}function X(k){return J.bindVertexArray(k)}function G(k){return J.deleteVertexArray(k)}function N(k,I,v){let g=v.wireframe===!0,f=W[k.id];if(f===void 0)f={},W[k.id]=f;let x=f[I.id];if(x===void 0)x={},f[I.id]=x;let c=x[g];if(c===void 0)c=E(U()),x[g]=c;return c}function E(k){let I=[],v=[],g=[];for(let f=0;f<Z;f++)I[f]=0,v[f]=0,g[f]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:v,attributeDivisors:g,object:k,attributes:{},index:null}}function q(k,I,v,g){let f=$.attributes,x=I.attributes,c=0,a=v.getAttributes();for(let n in a)if(a[n].location>=0){let N0=f[n],C0=x[n];if(C0===void 0){if(n==="instanceMatrix"&&k.instanceMatrix)C0=k.instanceMatrix;if(n==="instanceColor"&&k.instanceColor)C0=k.instanceColor}if(N0===void 0)return!0;if(N0.attribute!==C0)return!0;if(C0&&N0.data!==C0.data)return!0;c++}if($.attributesNum!==c)return!0;if($.index!==g)return!0;return!1}function L(k,I,v,g){let f={},x=I.attributes,c=0,a=v.getAttributes();for(let n in a)if(a[n].location>=0){let N0=x[n];if(N0===void 0){if(n==="instanceMatrix"&&k.instanceMatrix)N0=k.instanceMatrix;if(n==="instanceColor"&&k.instanceColor)N0=k.instanceColor}let C0={};if(C0.attribute=N0,N0&&N0.data)C0.data=N0.data;f[n]=C0,c++}$.attributes=f,$.attributesNum=c,$.index=g}function M(){let k=$.newAttributes;for(let I=0,v=k.length;I<v;I++)k[I]=0}function O(k){D(k,0)}function D(k,I){let{newAttributes:v,enabledAttributes:g,attributeDivisors:f}=$;if(v[k]=1,g[k]===0)J.enableVertexAttribArray(k),g[k]=1;if(f[k]!==I)J.vertexAttribDivisor(k,I),f[k]=I}function z(){let{newAttributes:k,enabledAttributes:I}=$;for(let v=0,g=I.length;v<g;v++)if(I[v]!==k[v])J.disableVertexAttribArray(v),I[v]=0}function _(k,I,v,g,f,x,c){if(c===!0)J.vertexAttribIPointer(k,I,v,f,x);else J.vertexAttribPointer(k,I,v,g,f,x)}function P(k,I,v,g){M();let f=g.attributes,x=v.getAttributes(),c=I.defaultAttributeValues;for(let a in x){let n=x[a];if(n.location>=0){let W0=f[a];if(W0===void 0){if(a==="instanceMatrix"&&k.instanceMatrix)W0=k.instanceMatrix;if(a==="instanceColor"&&k.instanceColor)W0=k.instanceColor}if(W0!==void 0){let{normalized:N0,itemSize:C0}=W0,v0=Q.get(W0);if(v0===void 0)continue;let{buffer:t0,type:m0,bytesPerElement:t}=v0,U0=m0===J.INT||m0===J.UNSIGNED_INT||W0.gpuType===_Q;if(W0.isInterleavedBufferAttribute){let q0=W0.data,A0=q0.stride,g0=W0.offset;if(q0.isInstancedInterleavedBuffer){for(let r=0;r<n.locationSize;r++)D(n.location+r,q0.meshPerAttribute);if(k.isInstancedMesh!==!0&&g._maxInstanceCount===void 0)g._maxInstanceCount=q0.meshPerAttribute*q0.count}else for(let r=0;r<n.locationSize;r++)O(n.location+r);J.bindBuffer(J.ARRAY_BUFFER,t0);for(let r=0;r<n.locationSize;r++)_(n.location+r,C0/n.locationSize,m0,N0,A0*t,(g0+C0/n.locationSize*r)*t,U0)}else{if(W0.isInstancedBufferAttribute){for(let q0=0;q0<n.locationSize;q0++)D(n.location+q0,W0.meshPerAttribute);if(k.isInstancedMesh!==!0&&g._maxInstanceCount===void 0)g._maxInstanceCount=W0.meshPerAttribute*W0.count}else for(let q0=0;q0<n.locationSize;q0++)O(n.location+q0);J.bindBuffer(J.ARRAY_BUFFER,t0);for(let q0=0;q0<n.locationSize;q0++)_(n.location+q0,C0/n.locationSize,m0,N0,C0*t,C0/n.locationSize*q0*t,U0)}}else if(c!==void 0){let N0=c[a];if(N0!==void 0)switch(N0.length){case 2:J.vertexAttrib2fv(n.location,N0);break;case 3:J.vertexAttrib3fv(n.location,N0);break;case 4:J.vertexAttrib4fv(n.location,N0);break;default:J.vertexAttrib1fv(n.location,N0)}}}}z()}function A(){h();for(let k in W){let I=W[k];for(let v in I){let g=I[v];for(let f in g)G(g[f].object),delete g[f];delete I[v]}delete W[k]}}function T(k){if(W[k.id]===void 0)return;let I=W[k.id];for(let v in I){let g=I[v];for(let f in g)G(g[f].object),delete g[f];delete I[v]}delete W[k.id]}function w(k){for(let I in W){let v=W[I];if(v[k.id]===void 0)continue;let g=v[k.id];for(let f in g)G(g[f].object),delete g[f];delete v[k.id]}}function h(){if(V(),K=!0,$===H)return;$=H,X($.object)}function V(){H.geometry=null,H.program=null,H.wireframe=!1}return{setup:Y,reset:h,resetDefaultState:V,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:M,enableAttribute:O,disableUnusedAttributes:z}}function lU(J,Q,Z){let W;function H(X){W=X}function $(X,G){J.drawArrays(W,X,G),Z.update(G,W,1)}function K(X,G,N){if(N===0)return;J.drawArraysInstanced(W,X,G,N),Z.update(G,W,N)}function Y(X,G,N){if(N===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(W,X,0,G,0,N);let q=0;for(let L=0;L<N;L++)q+=G[L];Z.update(q,W,1)}function U(X,G,N,E){if(N===0)return;let q=Q.get("WEBGL_multi_draw");if(q===null)for(let L=0;L<X.length;L++)K(X[L],G[L],E[L]);else{q.multiDrawArraysInstancedWEBGL(W,X,0,G,0,E,0,N);let L=0;for(let M=0;M<N;M++)L+=G[M]*E[M];Z.update(L,W,1)}}this.setMode=H,this.render=$,this.renderInstances=K,this.renderMultiDraw=Y,this.renderMultiDrawInstances=U}function dU(J,Q,Z,W){let H;function $(){if(H!==void 0)return H;if(Q.has("EXT_texture_filter_anisotropic")===!0){let w=Q.get("EXT_texture_filter_anisotropic");H=J.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else H=0;return H}function K(w){if(w!==V7&&W.convert(w)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(w){let h=w===a8&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(w!==J9&&W.convert(w)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Q9&&!h)return!1;return!0}function U(w){if(w==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";w="mediump"}if(w==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let X=Z.precision!==void 0?Z.precision:"highp",G=U(X);if(G!==X)console.warn("THREE.WebGLRenderer:",X,"not supported, using",G,"instead."),X=G;let N=Z.logarithmicDepthBuffer===!0,E=Z.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),q=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),L=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_TEXTURE_SIZE),O=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),D=J.getParameter(J.MAX_VERTEX_ATTRIBS),z=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),_=J.getParameter(J.MAX_VARYING_VECTORS),P=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),A=L>0,T=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:$,getMaxPrecision:U,textureFormatReadable:K,textureTypeReadable:Y,precision:X,logarithmicDepthBuffer:N,reversedDepthBuffer:E,maxTextures:q,maxVertexTextures:L,maxTextureSize:M,maxCubemapSize:O,maxAttributes:D,maxVertexUniforms:z,maxVaryings:_,maxFragmentUniforms:P,vertexTextures:A,maxSamples:T}}function uU(J){let Q=this,Z=null,W=0,H=!1,$=!1,K=new v7,Y=new n0,U={value:null,needsUpdate:!1};this.uniform=U,this.numPlanes=0,this.numIntersection=0,this.init=function(N,E){let q=N.length!==0||E||W!==0||H;return H=E,W=N.length,q},this.beginShadows=function(){$=!0,G(null)},this.endShadows=function(){$=!1},this.setGlobalState=function(N,E){Z=G(N,E,0)},this.setState=function(N,E,q){let{clippingPlanes:L,clipIntersection:M,clipShadows:O}=N,D=J.get(N);if(!H||L===null||L.length===0||$&&!O)if($)G(null);else X();else{let z=$?0:W,_=z*4,P=D.clippingState||null;U.value=P,P=G(L,E,_,q);for(let A=0;A!==_;++A)P[A]=Z[A];D.clippingState=P,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=z}};function X(){if(U.value!==Z)U.value=Z,U.needsUpdate=W>0;Q.numPlanes=W,Q.numIntersection=0}function G(N,E,q,L){let M=N!==null?N.length:0,O=null;if(M!==0){if(O=U.value,L!==!0||O===null){let D=q+M*4,z=E.matrixWorldInverse;if(Y.getNormalMatrix(z),O===null||O.length<D)O=new Float32Array(D);for(let _=0,P=q;_!==M;++_,P+=4)K.copy(N[_]).applyMatrix4(z,Y),K.normal.toArray(O,P),O[P+3]=K.constant}U.value=O,U.needsUpdate=!0}return Q.numPlanes=M,Q.numIntersection=0,O}}function mU(J){let Q=new WeakMap;function Z(K,Y){if(Y===s1)K.mapping=U8;else if(Y===o1)K.mapping=L9;return K}function W(K){if(K&&K.isTexture){let Y=K.mapping;if(Y===s1||Y===o1)if(Q.has(K)){let U=Q.get(K).texture;return Z(U,K.mapping)}else{let U=K.image;if(U&&U.height>0){let X=new DZ(U.height);return X.fromEquirectangularTexture(J,K),Q.set(K,X),K.addEventListener("dispose",H),Z(X.texture,K.mapping)}else return null}}return K}function H(K){let Y=K.target;Y.removeEventListener("dispose",H);let U=Q.get(Y);if(U!==void 0)Q.delete(Y),U.dispose()}function $(){Q=new WeakMap}return{get:W,dispose:$}}var L8=4,uH=[0.125,0.215,0.35,0.446,0.526,0.582],T9=20,vZ=new RJ,mH=new r0,fZ=null,yZ=0,hZ=0,xZ=!1,w9=(1+Math.sqrt(5))/2,M8=1/w9,cH=[new p(-w9,M8,0),new p(w9,M8,0),new p(-M8,0,w9),new p(M8,0,w9),new p(0,w9,-M8),new p(0,w9,M8),new p(-1,1,-1),new p(1,1,-1),new p(-1,1,1),new p(1,1,1)],cU=new p;class gZ{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,Z=0.1,W=100,H={}){let{size:$=256,position:K=cU}=H;fZ=this._renderer.getRenderTarget(),yZ=this._renderer.getActiveCubeFace(),hZ=this._renderer.getActiveMipmapLevel(),xZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize($);let Y=this._allocateTargets();if(Y.depthBuffer=!0,this._sceneToCubeUV(J,Z,W,Y,K),Q>0)this._blur(Y,0,0,Q);return this._applyPMREM(Y),this._cleanup(Y),Y}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=oH(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=sH(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(fZ,yZ,hZ),this._renderer.xr.enabled=xZ,J.scissorTest=!1,VJ(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===U8||J.mapping===L9)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);fZ=this._renderer.getRenderTarget(),yZ=this._renderer.getActiveCubeFace(),hZ=this._renderer.getActiveMipmapLevel(),xZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let Z=Q||this._allocateTargets();return this._textureToCubeUV(J,Z),this._applyPMREM(Z),this._cleanup(Z),Z}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,Z={magFilter:V9,minFilter:V9,generateMipmaps:!1,type:a8,format:V7,colorSpace:t8,depthBuffer:!1},W=nH(J,Q,Z);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=nH(J,Q,Z);let{_lodMax:H}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nU(H)),this._blurMaterial=sU(H,J,Q)}return W}_compileMaterial(J){let Q=new T6(this._lodPlanes[0],J);this._renderer.compile(Q,vZ)}_sceneToCubeUV(J,Q,Z,W,H){let Y=new g6(90,1,Q,Z),U=[1,-1,1,1,1,1],X=[1,1,1,-1,-1,-1],G=this._renderer,N=G.autoClear,E=G.toneMapping;if(G.getClearColor(mH),G.toneMapping=y7,G.autoClear=!1,G.state.buffers.depth.getReversed())G.setRenderTarget(W),G.clearDepth(),G.setRenderTarget(null);let L=new HJ({name:"PMREM.Background",side:p6,depthWrite:!1,depthTest:!1}),M=new T6(new B7,L),O=!1,D=J.background;if(D){if(D.isColor)L.color.copy(D),J.background=null,O=!0}else L.color.copy(mH),O=!0;for(let z=0;z<6;z++){let _=z%3;if(_===0)Y.up.set(0,U[z],0),Y.position.set(H.x,H.y,H.z),Y.lookAt(H.x+X[z],H.y,H.z);else if(_===1)Y.up.set(0,0,U[z]),Y.position.set(H.x,H.y,H.z),Y.lookAt(H.x,H.y+X[z],H.z);else Y.up.set(0,U[z],0),Y.position.set(H.x,H.y,H.z),Y.lookAt(H.x,H.y,H.z+X[z]);let P=this._cubeSize;if(VJ(W,_*P,z>2?P:0,P,P),G.setRenderTarget(W),O)G.render(M,Y);G.render(J,Y)}M.geometry.dispose(),M.material.dispose(),G.toneMapping=E,G.autoClear=N,J.background=D}_textureToCubeUV(J,Q){let Z=this._renderer,W=J.mapping===U8||J.mapping===L9;if(W){if(this._cubemapMaterial===null)this._cubemapMaterial=oH();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=sH();let H=W?this._cubemapMaterial:this._equirectMaterial,$=new T6(this._lodPlanes[0],H),K=H.uniforms;K.envMap.value=J;let Y=this._cubeSize;VJ(Q,0,0,3*Y,2*Y),Z.setRenderTarget(Q),Z.render($,vZ)}_applyPMREM(J){let Q=this._renderer,Z=Q.autoClear;Q.autoClear=!1;let W=this._lodPlanes.length;for(let H=1;H<W;H++){let $=Math.sqrt(this._sigmas[H]*this._sigmas[H]-this._sigmas[H-1]*this._sigmas[H-1]),K=cH[(W-H-1)%cH.length];this._blur(J,H-1,H,$,K)}Q.autoClear=Z}_blur(J,Q,Z,W,H){let $=this._pingPongRenderTarget;this._halfBlur(J,$,Q,Z,W,"latitudinal",H),this._halfBlur($,J,Z,Z,W,"longitudinal",H)}_halfBlur(J,Q,Z,W,H,$,K){let Y=this._renderer,U=this._blurMaterial;if($!=="latitudinal"&&$!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let X=3,G=new T6(this._lodPlanes[W],U),N=U.uniforms,E=this._sizeLods[Z]-1,q=isFinite(H)?Math.PI/(2*E):2*Math.PI/(2*T9-1),L=H/q,M=isFinite(H)?1+Math.floor(X*L):T9;if(M>T9)console.warn(`sigmaRadians, ${H}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${T9}`);let O=[],D=0;for(let T=0;T<T9;++T){let w=T/L,h=Math.exp(-w*w/2);if(O.push(h),T===0)D+=h;else if(T<M)D+=2*h}for(let T=0;T<O.length;T++)O[T]=O[T]/D;if(N.envMap.value=J.texture,N.samples.value=M,N.weights.value=O,N.latitudinal.value=$==="latitudinal",K)N.poleAxis.value=K;let{_lodMax:z}=this;N.dTheta.value=q,N.mipInt.value=z-Z;let _=this._sizeLods[W],P=3*_*(W>z-L8?W-z+L8:0),A=4*(this._cubeSize-_);VJ(Q,P,A,3*_,2*_),Y.setRenderTarget(Q),Y.render(G,vZ)}}function nU(J){let Q=[],Z=[],W=[],H=J,$=J-L8+1+uH.length;for(let K=0;K<$;K++){let Y=Math.pow(2,H);Z.push(Y);let U=1/Y;if(K>J-L8)U=uH[K-J+L8-1];else if(K===0)U=0;W.push(U);let X=1/(Y-2),G=-X,N=1+X,E=[G,G,N,G,N,N,G,G,N,N,G,N],q=6,L=6,M=3,O=2,D=1,z=new Float32Array(M*L*q),_=new Float32Array(O*L*q),P=new Float32Array(D*L*q);for(let T=0;T<q;T++){let w=T%3*2/3-1,h=T>2?0:-1,V=[w,h,0,w+0.6666666666666666,h,0,w+0.6666666666666666,h+1,0,w,h,0,w+0.6666666666666666,h+1,0,w,h+1,0];z.set(V,M*L*T),_.set(E,O*L*T);let k=[T,T,T,T,T,T];P.set(k,D*L*T)}let A=new c6;if(A.setAttribute("position",new w6(z,M)),A.setAttribute("uv",new w6(_,O)),A.setAttribute("faceIndex",new w6(P,D)),Q.push(A),H>L8)H--}return{lodPlanes:Q,sizeLods:Z,sigmas:W}}function nH(J,Q,Z){let W=new h7(J,Q,Z);return W.texture.mapping=s8,W.texture.name="PMREM.cubeUv",W.scissorTest=!0,W}function VJ(J,Q,Z,W,H){J.viewport.set(Q,Z,W,H),J.scissor.set(Q,Z,W,H)}function sU(J,Q,Z){let W=new Float32Array(T9),H=new p(0,1,0);return new J7({name:"SphericalGaussianBlur",defines:{n:T9,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/Z,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:W},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:H}},vertexShader:lZ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:e7,depthTest:!1,depthWrite:!1})}function sH(){return new J7({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lZ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:e7,depthTest:!1,depthWrite:!1})}function oH(){return new J7({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lZ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:e7,depthTest:!1,depthWrite:!1})}function lZ(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function oU(J){let Q=new WeakMap,Z=null;function W(Y){if(Y&&Y.isTexture){let U=Y.mapping,X=U===s1||U===o1,G=U===U8||U===L9;if(X||G){let N=Q.get(Y),E=N!==void 0?N.texture.pmremVersion:0;if(Y.isRenderTargetTexture&&Y.pmremVersion!==E){if(Z===null)Z=new gZ(J);return N=X?Z.fromEquirectangular(Y,N):Z.fromCubemap(Y,N),N.texture.pmremVersion=Y.pmremVersion,Q.set(Y,N),N.texture}else if(N!==void 0)return N.texture;else{let q=Y.image;if(X&&q&&q.height>0||G&&q&&H(q)){if(Z===null)Z=new gZ(J);return N=X?Z.fromEquirectangular(Y):Z.fromCubemap(Y),N.texture.pmremVersion=Y.pmremVersion,Q.set(Y,N),Y.addEventListener("dispose",$),N.texture}else return null}}}return Y}function H(Y){let U=0,X=6;for(let G=0;G<X;G++)if(Y[G]!==void 0)U++;return U===X}function $(Y){let U=Y.target;U.removeEventListener("dispose",$);let X=Q.get(U);if(X!==void 0)Q.delete(U),X.dispose()}function K(){if(Q=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:W,dispose:K}}function iU(J){let Q={};function Z(W){if(Q[W]!==void 0)return Q[W];let H;switch(W){case"WEBGL_depth_texture":H=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":H=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":H=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":H=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:H=J.getExtension(W)}return Q[W]=H,H}return{has:function(W){return Z(W)!==null},init:function(){Z("EXT_color_buffer_float"),Z("WEBGL_clip_cull_distance"),Z("OES_texture_float_linear"),Z("EXT_color_buffer_half_float"),Z("WEBGL_multisampled_render_to_texture"),Z("WEBGL_render_shared_exponent")},get:function(W){let H=Z(W);if(H===null)K8("THREE.WebGLRenderer: "+W+" extension not supported.");return H}}}function aU(J,Q,Z,W){let H={},$=new WeakMap;function K(N){let E=N.target;if(E.index!==null)Q.remove(E.index);for(let L in E.attributes)Q.remove(E.attributes[L]);E.removeEventListener("dispose",K),delete H[E.id];let q=$.get(E);if(q)Q.remove(q),$.delete(E);if(W.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0)delete E._maxInstanceCount;Z.memory.geometries--}function Y(N,E){if(H[E.id]===!0)return E;return E.addEventListener("dispose",K),H[E.id]=!0,Z.memory.geometries++,E}function U(N){let E=N.attributes;for(let q in E)Q.update(E[q],J.ARRAY_BUFFER)}function X(N){let E=[],q=N.index,L=N.attributes.position,M=0;if(q!==null){let z=q.array;M=q.version;for(let _=0,P=z.length;_<P;_+=3){let A=z[_+0],T=z[_+1],w=z[_+2];E.push(A,T,T,w,w,A)}}else if(L!==void 0){let z=L.array;M=L.version;for(let _=0,P=z.length/3-1;_<P;_+=3){let A=_+0,T=_+1,w=_+2;E.push(A,T,T,w,w,A)}}else return;let O=new((YZ(E))?KJ:$J)(E,1);O.version=M;let D=$.get(N);if(D)Q.remove(D);$.set(N,O)}function G(N){let E=$.get(N);if(E){let q=N.index;if(q!==null){if(E.version<q.version)X(N)}}else X(N);return $.get(N)}return{get:Y,update:U,getWireframeAttribute:G}}function rU(J,Q,Z){let W;function H(E){W=E}let $,K;function Y(E){$=E.type,K=E.bytesPerElement}function U(E,q){J.drawElements(W,q,$,E*K),Z.update(q,W,1)}function X(E,q,L){if(L===0)return;J.drawElementsInstanced(W,q,$,E*K,L),Z.update(q,W,L)}function G(E,q,L){if(L===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(W,q,0,$,E,0,L);let O=0;for(let D=0;D<L;D++)O+=q[D];Z.update(O,W,1)}function N(E,q,L,M){if(L===0)return;let O=Q.get("WEBGL_multi_draw");if(O===null)for(let D=0;D<E.length;D++)X(E[D]/K,q[D],M[D]);else{O.multiDrawElementsInstancedWEBGL(W,q,0,$,E,0,M,0,L);let D=0;for(let z=0;z<L;z++)D+=q[z]*M[z];Z.update(D,W,1)}}this.setMode=H,this.setIndex=Y,this.render=U,this.renderInstances=X,this.renderMultiDraw=G,this.renderMultiDrawInstances=N}function tU(J){let Q={geometries:0,textures:0},Z={frame:0,calls:0,triangles:0,points:0,lines:0};function W($,K,Y){switch(Z.calls++,K){case J.TRIANGLES:Z.triangles+=Y*($/3);break;case J.LINES:Z.lines+=Y*($/2);break;case J.LINE_STRIP:Z.lines+=Y*($-1);break;case J.LINE_LOOP:Z.lines+=Y*$;break;case J.POINTS:Z.points+=Y*$;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",K);break}}function H(){Z.calls=0,Z.triangles=0,Z.points=0,Z.lines=0}return{memory:Q,render:Z,programs:null,autoReset:!0,reset:H,update:W}}function eU(J,Q,Z){let W=new WeakMap,H=new L6;function $(K,Y,U){let X=K.morphTargetInfluences,G=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,N=G!==void 0?G.length:0,E=W.get(Y);if(E===void 0||E.count!==N){let V=function(){w.dispose(),W.delete(Y),Y.removeEventListener("dispose",V)};if(E!==void 0)E.texture.dispose();let q=Y.morphAttributes.position!==void 0,L=Y.morphAttributes.normal!==void 0,M=Y.morphAttributes.color!==void 0,O=Y.morphAttributes.position||[],D=Y.morphAttributes.normal||[],z=Y.morphAttributes.color||[],_=0;if(q===!0)_=1;if(L===!0)_=2;if(M===!0)_=3;let P=Y.attributes.position.count*_,A=1;if(P>Q.maxTextureSize)A=Math.ceil(P/Q.maxTextureSize),P=Q.maxTextureSize;let T=new Float32Array(P*A*4*N),w=new ZJ(T,P,A,N);w.type=Q9,w.needsUpdate=!0;let h=_*4;for(let k=0;k<N;k++){let I=O[k],v=D[k],g=z[k],f=P*A*4*k;for(let x=0;x<I.count;x++){let c=x*h;if(q===!0)H.fromBufferAttribute(I,x),T[f+c+0]=H.x,T[f+c+1]=H.y,T[f+c+2]=H.z,T[f+c+3]=0;if(L===!0)H.fromBufferAttribute(v,x),T[f+c+4]=H.x,T[f+c+5]=H.y,T[f+c+6]=H.z,T[f+c+7]=0;if(M===!0)H.fromBufferAttribute(g,x),T[f+c+8]=H.x,T[f+c+9]=H.y,T[f+c+10]=H.z,T[f+c+11]=g.itemSize===4?H.w:1}}E={count:N,texture:w,size:new J6(P,A)},W.set(Y,E),Y.addEventListener("dispose",V)}if(K.isInstancedMesh===!0&&K.morphTexture!==null)U.getUniforms().setValue(J,"morphTexture",K.morphTexture,Z);else{let q=0;for(let M=0;M<X.length;M++)q+=X[M];let L=Y.morphTargetsRelative?1:1-q;U.getUniforms().setValue(J,"morphTargetBaseInfluence",L),U.getUniforms().setValue(J,"morphTargetInfluences",X)}U.getUniforms().setValue(J,"morphTargetsTexture",E.texture,Z),U.getUniforms().setValue(J,"morphTargetsTextureSize",E.size)}return{update:$}}function J5(J,Q,Z,W){let H=new WeakMap;function $(U){let X=W.render.frame,G=U.geometry,N=Q.get(U,G);if(H.get(N)!==X)Q.update(N),H.set(N,X);if(U.isInstancedMesh){if(U.hasEventListener("dispose",Y)===!1)U.addEventListener("dispose",Y);if(H.get(U)!==X){if(Z.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)Z.update(U.instanceColor,J.ARRAY_BUFFER);H.set(U,X)}}if(U.isSkinnedMesh){let E=U.skeleton;if(H.get(E)!==X)E.update(),H.set(E,X)}return N}function K(){H=new WeakMap}function Y(U){let X=U.target;if(X.removeEventListener("dispose",Y),Z.remove(X.instanceMatrix),X.instanceColor!==null)Z.remove(X.instanceColor)}return{update:$,dispose:K}}var q$=new y6,iH=new EJ(1,1),D$=new ZJ,O$=new GZ,F$=new UJ,aH=[],rH=[],tH=new Float32Array(16),eH=new Float32Array(9),J$=new Float32Array(4);function V8(J,Q,Z){let W=J[0];if(W<=0||W>0)return J;let H=Q*Z,$=aH[H];if($===void 0)$=new Float32Array(H),aH[H]=$;if(Q!==0){W.toArray($,0);for(let K=1,Y=0;K!==Q;++K)Y+=Z,J[K].toArray($,Y)}return $}function C6(J,Q){if(J.length!==Q.length)return!1;for(let Z=0,W=J.length;Z<W;Z++)if(J[Z]!==Q[Z])return!1;return!0}function z6(J,Q){for(let Z=0,W=Q.length;Z<W;Z++)J[Z]=Q[Z]}function BJ(J,Q){let Z=rH[Q];if(Z===void 0)Z=new Int32Array(Q),rH[Q]=Z;for(let W=0;W!==Q;++W)Z[W]=J.allocateTextureUnit();return Z}function Q5(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1f(this.addr,Q),Z[0]=Q}function Z5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(C6(Z,Q))return;J.uniform2fv(this.addr,Q),z6(Z,Q)}}function W5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else if(Q.r!==void 0){if(Z[0]!==Q.r||Z[1]!==Q.g||Z[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),Z[0]=Q.r,Z[1]=Q.g,Z[2]=Q.b}else{if(C6(Z,Q))return;J.uniform3fv(this.addr,Q),z6(Z,Q)}}function H5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(C6(Z,Q))return;J.uniform4fv(this.addr,Q),z6(Z,Q)}}function $5(J,Q){let Z=this.cache,W=Q.elements;if(W===void 0){if(C6(Z,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),z6(Z,Q)}else{if(C6(Z,W))return;J$.set(W),J.uniformMatrix2fv(this.addr,!1,J$),z6(Z,W)}}function K5(J,Q){let Z=this.cache,W=Q.elements;if(W===void 0){if(C6(Z,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),z6(Z,Q)}else{if(C6(Z,W))return;eH.set(W),J.uniformMatrix3fv(this.addr,!1,eH),z6(Z,W)}}function Y5(J,Q){let Z=this.cache,W=Q.elements;if(W===void 0){if(C6(Z,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),z6(Z,Q)}else{if(C6(Z,W))return;tH.set(W),J.uniformMatrix4fv(this.addr,!1,tH),z6(Z,W)}}function X5(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1i(this.addr,Q),Z[0]=Q}function U5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(C6(Z,Q))return;J.uniform2iv(this.addr,Q),z6(Z,Q)}}function G5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(C6(Z,Q))return;J.uniform3iv(this.addr,Q),z6(Z,Q)}}function E5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(C6(Z,Q))return;J.uniform4iv(this.addr,Q),z6(Z,Q)}}function N5(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1ui(this.addr,Q),Z[0]=Q}function q5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(C6(Z,Q))return;J.uniform2uiv(this.addr,Q),z6(Z,Q)}}function D5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(C6(Z,Q))return;J.uniform3uiv(this.addr,Q),z6(Z,Q)}}function O5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(C6(Z,Q))return;J.uniform4uiv(this.addr,Q),z6(Z,Q)}}function F5(J,Q,Z){let W=this.cache,H=Z.allocateTextureUnit();if(W[0]!==H)J.uniform1i(this.addr,H),W[0]=H;let $;if(this.type===J.SAMPLER_2D_SHADOW)iH.compareFunction=HZ,$=iH;else $=q$;Z.setTexture2D(Q||$,H)}function R5(J,Q,Z){let W=this.cache,H=Z.allocateTextureUnit();if(W[0]!==H)J.uniform1i(this.addr,H),W[0]=H;Z.setTexture3D(Q||O$,H)}function M5(J,Q,Z){let W=this.cache,H=Z.allocateTextureUnit();if(W[0]!==H)J.uniform1i(this.addr,H),W[0]=H;Z.setTextureCube(Q||F$,H)}function L5(J,Q,Z){let W=this.cache,H=Z.allocateTextureUnit();if(W[0]!==H)J.uniform1i(this.addr,H),W[0]=H;Z.setTexture2DArray(Q||D$,H)}function V5(J){switch(J){case 5126:return Q5;case 35664:return Z5;case 35665:return W5;case 35666:return H5;case 35674:return $5;case 35675:return K5;case 35676:return Y5;case 5124:case 35670:return X5;case 35667:case 35671:return U5;case 35668:case 35672:return G5;case 35669:case 35673:return E5;case 5125:return N5;case 36294:return q5;case 36295:return D5;case 36296:return O5;case 35678:case 36198:case 36298:case 36306:case 35682:return F5;case 35679:case 36299:case 36307:return R5;case 35680:case 36300:case 36308:case 36293:return M5;case 36289:case 36303:case 36311:case 36292:return L5}}function k5(J,Q){J.uniform1fv(this.addr,Q)}function B5(J,Q){let Z=V8(Q,this.size,2);J.uniform2fv(this.addr,Z)}function _5(J,Q){let Z=V8(Q,this.size,3);J.uniform3fv(this.addr,Z)}function C5(J,Q){let Z=V8(Q,this.size,4);J.uniform4fv(this.addr,Z)}function z5(J,Q){let Z=V8(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,Z)}function P5(J,Q){let Z=V8(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,Z)}function I5(J,Q){let Z=V8(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,Z)}function w5(J,Q){J.uniform1iv(this.addr,Q)}function T5(J,Q){J.uniform2iv(this.addr,Q)}function A5(J,Q){J.uniform3iv(this.addr,Q)}function S5(J,Q){J.uniform4iv(this.addr,Q)}function j5(J,Q){J.uniform1uiv(this.addr,Q)}function v5(J,Q){J.uniform2uiv(this.addr,Q)}function f5(J,Q){J.uniform3uiv(this.addr,Q)}function y5(J,Q){J.uniform4uiv(this.addr,Q)}function h5(J,Q,Z){let W=this.cache,H=Q.length,$=BJ(Z,H);if(!C6(W,$))J.uniform1iv(this.addr,$),z6(W,$);for(let K=0;K!==H;++K)Z.setTexture2D(Q[K]||q$,$[K])}function x5(J,Q,Z){let W=this.cache,H=Q.length,$=BJ(Z,H);if(!C6(W,$))J.uniform1iv(this.addr,$),z6(W,$);for(let K=0;K!==H;++K)Z.setTexture3D(Q[K]||O$,$[K])}function b5(J,Q,Z){let W=this.cache,H=Q.length,$=BJ(Z,H);if(!C6(W,$))J.uniform1iv(this.addr,$),z6(W,$);for(let K=0;K!==H;++K)Z.setTextureCube(Q[K]||F$,$[K])}function g5(J,Q,Z){let W=this.cache,H=Q.length,$=BJ(Z,H);if(!C6(W,$))J.uniform1iv(this.addr,$),z6(W,$);for(let K=0;K!==H;++K)Z.setTexture2DArray(Q[K]||D$,$[K])}function p5(J){switch(J){case 5126:return k5;case 35664:return B5;case 35665:return _5;case 35666:return C5;case 35674:return z5;case 35675:return P5;case 35676:return I5;case 5124:case 35670:return w5;case 35667:case 35671:return T5;case 35668:case 35672:return A5;case 35669:case 35673:return S5;case 5125:return j5;case 36294:return v5;case 36295:return f5;case 36296:return y5;case 35678:case 36198:case 36298:case 36306:case 35682:return h5;case 35679:case 36299:case 36307:return x5;case 35680:case 36300:case 36308:case 36293:return b5;case 36289:case 36303:case 36311:case 36292:return g5}}class R${constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.setValue=V5(Q.type)}}class M${constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=p5(Q.type)}}class L${constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,Z){let W=this.seq;for(let H=0,$=W.length;H!==$;++H){let K=W[H];K.setValue(J,Q[K.id],Z)}}}var bZ=/(\w+)(\])?(\[|\.)?/g;function Q$(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function l5(J,Q,Z){let W=J.name,H=W.length;bZ.lastIndex=0;while(!0){let $=bZ.exec(W),K=bZ.lastIndex,Y=$[1],U=$[2]==="]",X=$[3];if(U)Y=Y|0;if(X===void 0||X==="["&&K+2===H){Q$(Z,X===void 0?new R$(Y,J,Q):new M$(Y,J,Q));break}else{let N=Z.map[Y];if(N===void 0)N=new L$(Y),Q$(Z,N);Z=N}}}class K1{constructor(J,Q){this.seq=[],this.map={};let Z=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let W=0;W<Z;++W){let H=J.getActiveUniform(Q,W),$=J.getUniformLocation(Q,H.name);l5(H,$,this)}}setValue(J,Q,Z,W){let H=this.map[Q];if(H!==void 0)H.setValue(J,Z,W)}setOptional(J,Q,Z){let W=Q[Z];if(W!==void 0)this.setValue(J,Z,W)}static upload(J,Q,Z,W){for(let H=0,$=Q.length;H!==$;++H){let K=Q[H],Y=Z[K.id];if(Y.needsUpdate!==!1)K.setValue(J,Y.value,W)}}static seqWithValue(J,Q){let Z=[];for(let W=0,H=J.length;W!==H;++W){let $=J[W];if($.id in Q)Z.push($)}return Z}}function Z$(J,Q,Z){let W=J.createShader(Q);return J.shaderSource(W,Z),J.compileShader(W),W}var d5=37297,u5=0;function m5(J,Q){let Z=J.split(`
`),W=[],H=Math.max(Q-6,0),$=Math.min(Q+6,Z.length);for(let K=H;K<$;K++){let Y=K+1;W.push(`${Y===Q?">":" "} ${Y}: ${Z[K]}`)}return W.join(`
`)}var W$=new n0;function c5(J){Q6._getMatrix(W$,Q6.workingColorSpace,J);let Q=`mat3( ${W$.elements.map((Z)=>Z.toFixed(4))} )`;switch(Q6.getTransfer(J)){case WZ:return[Q,"LinearTransferOETF"];case D6:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function H$(J,Q,Z){let W=J.getShaderParameter(Q,J.COMPILE_STATUS),$=(J.getShaderInfoLog(Q)||"").trim();if(W&&$==="")return"";let K=/ERROR: 0:(\d+)/.exec($);if(K){let Y=parseInt(K[1]);return Z.toUpperCase()+`

`+$+`

`+m5(J.getShaderSource(Q),Y)}else return $}function n5(J,Q){let Z=c5(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${Z[1]}( vec4( value.rgb * ${Z[0]}, value.a ) );`,"}"].join(`
`)}function s5(J,Q){let Z;switch(Q){case KH:Z="Linear";break;case YH:Z="Reinhard";break;case XH:Z="Cineon";break;case UH:Z="ACESFilmic";break;case EH:Z="AgX";break;case NH:Z="Neutral";break;case GH:Z="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),Z="Linear"}return"vec3 "+J+"( vec3 color ) { return "+Z+"ToneMapping( color ); }"}var kJ=new p;function o5(){Q6.getLuminanceCoefficients(kJ);let J=kJ.x.toFixed(4),Q=kJ.y.toFixed(4),Z=kJ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${Z} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function i5(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($1).join(`
`)}function a5(J){let Q=[];for(let Z in J){let W=J[Z];if(W===!1)continue;Q.push("#define "+Z+" "+W)}return Q.join(`
`)}function r5(J,Q){let Z={},W=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let H=0;H<W;H++){let $=J.getActiveAttrib(Q,H),K=$.name,Y=1;if($.type===J.FLOAT_MAT2)Y=2;if($.type===J.FLOAT_MAT3)Y=3;if($.type===J.FLOAT_MAT4)Y=4;Z[K]={type:$.type,location:J.getAttribLocation(Q,K),locationSize:Y}}return Z}function $1(J){return J!==""}function $$(J,Q){let Z=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Z).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function K$(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var t5=/^[ \t]*#include +<([\w\d./]+)>/gm;function pZ(J){return J.replace(t5,JG)}var e5=new Map;function JG(J,Q){let Z=s0[Q];if(Z===void 0){let W=e5.get(Q);if(W!==void 0)Z=s0[W],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,W);else throw Error("Can not resolve #include <"+Q+">")}return pZ(Z)}var QG=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Y$(J){return J.replace(QG,ZG)}function ZG(J,Q,Z,W){let H="";for(let $=parseInt(Q);$<parseInt(Z);$++)H+=W.replace(/\[\s*i\s*\]/g,"[ "+$+" ]").replace(/UNROLLED_LOOP_INDEX/g,$);return H}function X$(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}function WG(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===LQ)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===hW)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===M7)Q="SHADOWMAP_TYPE_VSM";return Q}function HG(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case U8:case L9:Q="ENVMAP_TYPE_CUBE";break;case s8:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function $G(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case L9:Q="ENVMAP_MODE_REFRACTION";break}return Q}function KG(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case WH:Q="ENVMAP_BLENDING_MULTIPLY";break;case HH:Q="ENVMAP_BLENDING_MIX";break;case $H:Q="ENVMAP_BLENDING_ADD";break}return Q}function YG(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let Z=Math.log2(Q)-2,W=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,Z),112)),texelHeight:W,maxMip:Z}}function XG(J,Q,Z,W){let H=J.getContext(),$=Z.defines,K=Z.vertexShader,Y=Z.fragmentShader,U=WG(Z),X=HG(Z),G=$G(Z),N=KG(Z),E=YG(Z),q=i5(Z),L=a5($),M=H.createProgram(),O,D,z=Z.glslVersion?"#version "+Z.glslVersion+`
`:"";if(Z.isRawShaderMaterial){if(O=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,L].filter($1).join(`
`),O.length>0)O+=`
`;if(D=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,L].filter($1).join(`
`),D.length>0)D+=`
`}else O=[X$(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,L,Z.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Z.batching?"#define USE_BATCHING":"",Z.batchingColor?"#define USE_BATCHING_COLOR":"",Z.instancing?"#define USE_INSTANCING":"",Z.instancingColor?"#define USE_INSTANCING_COLOR":"",Z.instancingMorph?"#define USE_INSTANCING_MORPH":"",Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.map?"#define USE_MAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+G:"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.displacementMap?"#define USE_DISPLACEMENTMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.mapUv?"#define MAP_UV "+Z.mapUv:"",Z.alphaMapUv?"#define ALPHAMAP_UV "+Z.alphaMapUv:"",Z.lightMapUv?"#define LIGHTMAP_UV "+Z.lightMapUv:"",Z.aoMapUv?"#define AOMAP_UV "+Z.aoMapUv:"",Z.emissiveMapUv?"#define EMISSIVEMAP_UV "+Z.emissiveMapUv:"",Z.bumpMapUv?"#define BUMPMAP_UV "+Z.bumpMapUv:"",Z.normalMapUv?"#define NORMALMAP_UV "+Z.normalMapUv:"",Z.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Z.displacementMapUv:"",Z.metalnessMapUv?"#define METALNESSMAP_UV "+Z.metalnessMapUv:"",Z.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Z.roughnessMapUv:"",Z.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Z.anisotropyMapUv:"",Z.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Z.clearcoatMapUv:"",Z.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Z.clearcoatNormalMapUv:"",Z.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Z.clearcoatRoughnessMapUv:"",Z.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Z.iridescenceMapUv:"",Z.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Z.iridescenceThicknessMapUv:"",Z.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Z.sheenColorMapUv:"",Z.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Z.sheenRoughnessMapUv:"",Z.specularMapUv?"#define SPECULARMAP_UV "+Z.specularMapUv:"",Z.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Z.specularColorMapUv:"",Z.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Z.specularIntensityMapUv:"",Z.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Z.transmissionMapUv:"",Z.thicknessMapUv?"#define THICKNESSMAP_UV "+Z.thicknessMapUv:"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.flatShading?"#define FLAT_SHADED":"",Z.skinning?"#define USE_SKINNING":"",Z.morphTargets?"#define USE_MORPHTARGETS":"",Z.morphNormals&&Z.flatShading===!1?"#define USE_MORPHNORMALS":"",Z.morphColors?"#define USE_MORPHCOLORS":"",Z.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Z.morphTextureStride:"",Z.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Z.morphTargetsCount:"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+U:"",Z.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter($1).join(`
`),D=[X$(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,L,Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Z.map?"#define USE_MAP":"",Z.matcap?"#define USE_MATCAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+X:"",Z.envMap?"#define "+G:"",Z.envMap?"#define "+N:"",E?"#define CUBEUV_TEXEL_WIDTH "+E.texelWidth:"",E?"#define CUBEUV_TEXEL_HEIGHT "+E.texelHeight:"",E?"#define CUBEUV_MAX_MIP "+E.maxMip+".0":"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoat?"#define USE_CLEARCOAT":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.dispersion?"#define USE_DISPERSION":"",Z.iridescence?"#define USE_IRIDESCENCE":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaTest?"#define USE_ALPHATEST":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.sheen?"#define USE_SHEEN":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors||Z.instancingColor||Z.batchingColor?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.gradientMap?"#define USE_GRADIENTMAP":"",Z.flatShading?"#define FLAT_SHADED":"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+U:"",Z.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Z.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Z.toneMapping!==y7?"#define TONE_MAPPING":"",Z.toneMapping!==y7?s0.tonemapping_pars_fragment:"",Z.toneMapping!==y7?s5("toneMapping",Z.toneMapping):"",Z.dithering?"#define DITHERING":"",Z.opaque?"#define OPAQUE":"",s0.colorspace_pars_fragment,n5("linearToOutputTexel",Z.outputColorSpace),o5(),Z.useDepthPacking?"#define DEPTH_PACKING "+Z.depthPacking:"",`
`].filter($1).join(`
`);if(K=pZ(K),K=$$(K,Z),K=K$(K,Z),Y=pZ(Y),Y=$$(Y,Z),Y=K$(Y,Z),K=Y$(K),Y=Y$(Y),Z.isRawShaderMaterial!==!0)z=`#version 300 es
`,O=[q,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+O,D=["#define varying in",Z.glslVersion===$Z?"":"layout(location = 0) out highp vec4 pc_fragColor;",Z.glslVersion===$Z?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D;let _=z+O+K,P=z+D+Y,A=Z$(H,H.VERTEX_SHADER,_),T=Z$(H,H.FRAGMENT_SHADER,P);if(H.attachShader(M,A),H.attachShader(M,T),Z.index0AttributeName!==void 0)H.bindAttribLocation(M,0,Z.index0AttributeName);else if(Z.morphTargets===!0)H.bindAttribLocation(M,0,"position");H.linkProgram(M);function w(I){if(J.debug.checkShaderErrors){let v=H.getProgramInfoLog(M)||"",g=H.getShaderInfoLog(A)||"",f=H.getShaderInfoLog(T)||"",x=v.trim(),c=g.trim(),a=f.trim(),n=!0,W0=!0;if(H.getProgramParameter(M,H.LINK_STATUS)===!1)if(n=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(H,M,A,T);else{let N0=H$(H,A,"vertex"),C0=H$(H,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+H.getError()+" - VALIDATE_STATUS "+H.getProgramParameter(M,H.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+x+`
`+N0+`
`+C0)}else if(x!=="")console.warn("THREE.WebGLProgram: Program Info Log:",x);else if(c===""||a==="")W0=!1;if(W0)I.diagnostics={runnable:n,programLog:x,vertexShader:{log:c,prefix:O},fragmentShader:{log:a,prefix:D}}}H.deleteShader(A),H.deleteShader(T),h=new K1(H,M),V=r5(H,M)}let h;this.getUniforms=function(){if(h===void 0)w(this);return h};let V;this.getAttributes=function(){if(V===void 0)w(this);return V};let k=Z.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(k===!1)k=H.getProgramParameter(M,d5);return k},this.destroy=function(){W.releaseStatesOfProgram(this),H.deleteProgram(M),this.program=void 0},this.type=Z.shaderType,this.name=Z.shaderName,this.id=u5++,this.cacheKey=Q,this.usedTimes=1,this.program=M,this.vertexShader=A,this.fragmentShader=T,this}var UG=0;class V${constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:Z}=J,W=this._getShaderStage(Q),H=this._getShaderStage(Z),$=this._getShaderCacheForMaterial(J);if($.has(W)===!1)$.add(W),W.usedTimes++;if($.has(H)===!1)$.add(H),H.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let Z of Q)if(Z.usedTimes--,Z.usedTimes===0)this.shaderCache.delete(Z.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,Z=Q.get(J);if(Z===void 0)Z=new Set,Q.set(J,Z);return Z}_getShaderStage(J){let Q=this.shaderCache,Z=Q.get(J);if(Z===void 0)Z=new k$(J),Q.set(J,Z);return Z}}class k${constructor(J){this.id=UG++,this.code=J,this.usedTimes=0}}function GG(J,Q,Z,W,H,$,K){let Y=new WJ,U=new V$,X=new Set,G=[],N=H.logarithmicDepthBuffer,E=H.vertexTextures,q=H.precision,L={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(V){if(X.add(V),V===0)return"uv";return`uv${V}`}function O(V,k,I,v,g){let f=v.fog,x=g.geometry,c=V.isMeshStandardMaterial?v.environment:null,a=(V.isMeshStandardMaterial?Z:Q).get(V.envMap||c),n=!!a&&a.mapping===s8?a.image.height:null,W0=L[V.type];if(V.precision!==null){if(q=H.getMaxPrecision(V.precision),q!==V.precision)console.warn("THREE.WebGLProgram.getParameters:",V.precision,"not supported, using",q,"instead.")}let N0=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,C0=N0!==void 0?N0.length:0,v0=0;if(x.morphAttributes.position!==void 0)v0=1;if(x.morphAttributes.normal!==void 0)v0=2;if(x.morphAttributes.color!==void 0)v0=3;let t0,m0,t,U0;if(W0){let G6=_7[W0];t0=G6.vertexShader,m0=G6.fragmentShader}else t0=V.vertexShader,m0=V.fragmentShader,U.update(V),t=U.getVertexShaderID(V),U0=U.getFragmentShaderID(V);let q0=J.getRenderTarget(),A0=J.state.buffers.depth.getReversed(),g0=g.isInstancedMesh===!0,r=g.isBatchedMesh===!0,L0=!!V.map,C=!!V.matcap,Q0=!!a,X0=!!V.aoMap,J0=!!V.lightMap,Z0=!!V.bumpMap,f0=!!V.normalMap,R0=!!V.displacementMap,j0=!!V.emissiveMap,V6=!!V.metalnessMap,S=!!V.roughnessMap,b=V.anisotropy>0,R=V.clearcoat>0,F=V.dispersion>0,y=V.iridescence>0,i=V.sheen>0,u=V.transmission>0,m=b&&!!V.anisotropyMap,G0=R&&!!V.clearcoatMap,H0=R&&!!V.clearcoatNormalMap,z0=R&&!!V.clearcoatRoughnessMap,p0=y&&!!V.iridescenceMap,$0=y&&!!V.iridescenceThicknessMap,M0=i&&!!V.sheenColorMap,y0=i&&!!V.sheenRoughnessMap,h0=!!V.specularMap,B0=!!V.specularColorMap,o0=!!V.specularIntensityMap,j=u&&!!V.transmissionMap,V0=u&&!!V.thicknessMap,O0=!!V.gradientMap,I0=!!V.alphaMap,K0=V.alphaTest>0,e=!!V.alphaHash,S0=!!V.extensions,c0=y7;if(V.toneMapped){if(q0===null||q0.isXRRenderTarget===!0)c0=J.toneMapping}let N6={shaderID:W0,shaderType:V.type,shaderName:V.name,vertexShader:t0,fragmentShader:m0,defines:V.defines,customVertexShaderID:t,customFragmentShaderID:U0,isRawShaderMaterial:V.isRawShaderMaterial===!0,glslVersion:V.glslVersion,precision:q,batching:r,batchingColor:r&&g._colorsTexture!==null,instancing:g0,instancingColor:g0&&g.instanceColor!==null,instancingMorph:g0&&g.morphTexture!==null,supportsVertexTextures:E,outputColorSpace:q0===null?J.outputColorSpace:q0.isXRRenderTarget===!0?q0.texture.colorSpace:t8,alphaToCoverage:!!V.alphaToCoverage,map:L0,matcap:C,envMap:Q0,envMapMode:Q0&&a.mapping,envMapCubeUVHeight:n,aoMap:X0,lightMap:J0,bumpMap:Z0,normalMap:f0,displacementMap:E&&R0,emissiveMap:j0,normalMapObjectSpace:f0&&V.normalMapType===IH,normalMapTangentSpace:f0&&V.normalMapType===PH,metalnessMap:V6,roughnessMap:S,anisotropy:b,anisotropyMap:m,clearcoat:R,clearcoatMap:G0,clearcoatNormalMap:H0,clearcoatRoughnessMap:z0,dispersion:F,iridescence:y,iridescenceMap:p0,iridescenceThicknessMap:$0,sheen:i,sheenColorMap:M0,sheenRoughnessMap:y0,specularMap:h0,specularColorMap:B0,specularIntensityMap:o0,transmission:u,transmissionMap:j,thicknessMap:V0,gradientMap:O0,opaque:V.transparent===!1&&V.blending===c8&&V.alphaToCoverage===!1,alphaMap:I0,alphaTest:K0,alphaHash:e,combine:V.combine,mapUv:L0&&M(V.map.channel),aoMapUv:X0&&M(V.aoMap.channel),lightMapUv:J0&&M(V.lightMap.channel),bumpMapUv:Z0&&M(V.bumpMap.channel),normalMapUv:f0&&M(V.normalMap.channel),displacementMapUv:R0&&M(V.displacementMap.channel),emissiveMapUv:j0&&M(V.emissiveMap.channel),metalnessMapUv:V6&&M(V.metalnessMap.channel),roughnessMapUv:S&&M(V.roughnessMap.channel),anisotropyMapUv:m&&M(V.anisotropyMap.channel),clearcoatMapUv:G0&&M(V.clearcoatMap.channel),clearcoatNormalMapUv:H0&&M(V.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z0&&M(V.clearcoatRoughnessMap.channel),iridescenceMapUv:p0&&M(V.iridescenceMap.channel),iridescenceThicknessMapUv:$0&&M(V.iridescenceThicknessMap.channel),sheenColorMapUv:M0&&M(V.sheenColorMap.channel),sheenRoughnessMapUv:y0&&M(V.sheenRoughnessMap.channel),specularMapUv:h0&&M(V.specularMap.channel),specularColorMapUv:B0&&M(V.specularColorMap.channel),specularIntensityMapUv:o0&&M(V.specularIntensityMap.channel),transmissionMapUv:j&&M(V.transmissionMap.channel),thicknessMapUv:V0&&M(V.thicknessMap.channel),alphaMapUv:I0&&M(V.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(f0||b),vertexColors:V.vertexColors,vertexAlphas:V.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:g.isPoints===!0&&!!x.attributes.uv&&(L0||I0),fog:!!f,useFog:V.fog===!0,fogExp2:!!f&&f.isFogExp2,flatShading:V.flatShading===!0&&V.wireframe===!1,sizeAttenuation:V.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:A0,skinning:g.isSkinnedMesh===!0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:C0,morphTextureStride:v0,numDirLights:k.directional.length,numPointLights:k.point.length,numSpotLights:k.spot.length,numSpotLightMaps:k.spotLightMap.length,numRectAreaLights:k.rectArea.length,numHemiLights:k.hemi.length,numDirLightShadows:k.directionalShadowMap.length,numPointLightShadows:k.pointShadowMap.length,numSpotLightShadows:k.spotShadowMap.length,numSpotLightShadowsWithMaps:k.numSpotLightShadowsWithMaps,numLightProbes:k.numLightProbes,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:V.dithering,shadowMapEnabled:J.shadowMap.enabled&&I.length>0,shadowMapType:J.shadowMap.type,toneMapping:c0,decodeVideoTexture:L0&&V.map.isVideoTexture===!0&&Q6.getTransfer(V.map.colorSpace)===D6,decodeVideoTextureEmissive:j0&&V.emissiveMap.isVideoTexture===!0&&Q6.getTransfer(V.emissiveMap.colorSpace)===D6,premultipliedAlpha:V.premultipliedAlpha,doubleSided:V.side===L7,flipSided:V.side===p6,useDepthPacking:V.depthPacking>=0,depthPacking:V.depthPacking||0,index0AttributeName:V.index0AttributeName,extensionClipCullDistance:S0&&V.extensions.clipCullDistance===!0&&W.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(S0&&V.extensions.multiDraw===!0||r)&&W.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:W.has("KHR_parallel_shader_compile"),customProgramCacheKey:V.customProgramCacheKey()};return N6.vertexUv1s=X.has(1),N6.vertexUv2s=X.has(2),N6.vertexUv3s=X.has(3),X.clear(),N6}function D(V){let k=[];if(V.shaderID)k.push(V.shaderID);else k.push(V.customVertexShaderID),k.push(V.customFragmentShaderID);if(V.defines!==void 0)for(let I in V.defines)k.push(I),k.push(V.defines[I]);if(V.isRawShaderMaterial===!1)z(k,V),_(k,V),k.push(J.outputColorSpace);return k.push(V.customProgramCacheKey),k.join()}function z(V,k){V.push(k.precision),V.push(k.outputColorSpace),V.push(k.envMapMode),V.push(k.envMapCubeUVHeight),V.push(k.mapUv),V.push(k.alphaMapUv),V.push(k.lightMapUv),V.push(k.aoMapUv),V.push(k.bumpMapUv),V.push(k.normalMapUv),V.push(k.displacementMapUv),V.push(k.emissiveMapUv),V.push(k.metalnessMapUv),V.push(k.roughnessMapUv),V.push(k.anisotropyMapUv),V.push(k.clearcoatMapUv),V.push(k.clearcoatNormalMapUv),V.push(k.clearcoatRoughnessMapUv),V.push(k.iridescenceMapUv),V.push(k.iridescenceThicknessMapUv),V.push(k.sheenColorMapUv),V.push(k.sheenRoughnessMapUv),V.push(k.specularMapUv),V.push(k.specularColorMapUv),V.push(k.specularIntensityMapUv),V.push(k.transmissionMapUv),V.push(k.thicknessMapUv),V.push(k.combine),V.push(k.fogExp2),V.push(k.sizeAttenuation),V.push(k.morphTargetsCount),V.push(k.morphAttributeCount),V.push(k.numDirLights),V.push(k.numPointLights),V.push(k.numSpotLights),V.push(k.numSpotLightMaps),V.push(k.numHemiLights),V.push(k.numRectAreaLights),V.push(k.numDirLightShadows),V.push(k.numPointLightShadows),V.push(k.numSpotLightShadows),V.push(k.numSpotLightShadowsWithMaps),V.push(k.numLightProbes),V.push(k.shadowMapType),V.push(k.toneMapping),V.push(k.numClippingPlanes),V.push(k.numClipIntersection),V.push(k.depthPacking)}function _(V,k){if(Y.disableAll(),k.supportsVertexTextures)Y.enable(0);if(k.instancing)Y.enable(1);if(k.instancingColor)Y.enable(2);if(k.instancingMorph)Y.enable(3);if(k.matcap)Y.enable(4);if(k.envMap)Y.enable(5);if(k.normalMapObjectSpace)Y.enable(6);if(k.normalMapTangentSpace)Y.enable(7);if(k.clearcoat)Y.enable(8);if(k.iridescence)Y.enable(9);if(k.alphaTest)Y.enable(10);if(k.vertexColors)Y.enable(11);if(k.vertexAlphas)Y.enable(12);if(k.vertexUv1s)Y.enable(13);if(k.vertexUv2s)Y.enable(14);if(k.vertexUv3s)Y.enable(15);if(k.vertexTangents)Y.enable(16);if(k.anisotropy)Y.enable(17);if(k.alphaHash)Y.enable(18);if(k.batching)Y.enable(19);if(k.dispersion)Y.enable(20);if(k.batchingColor)Y.enable(21);if(k.gradientMap)Y.enable(22);if(V.push(Y.mask),Y.disableAll(),k.fog)Y.enable(0);if(k.useFog)Y.enable(1);if(k.flatShading)Y.enable(2);if(k.logarithmicDepthBuffer)Y.enable(3);if(k.reversedDepthBuffer)Y.enable(4);if(k.skinning)Y.enable(5);if(k.morphTargets)Y.enable(6);if(k.morphNormals)Y.enable(7);if(k.morphColors)Y.enable(8);if(k.premultipliedAlpha)Y.enable(9);if(k.shadowMapEnabled)Y.enable(10);if(k.doubleSided)Y.enable(11);if(k.flipSided)Y.enable(12);if(k.useDepthPacking)Y.enable(13);if(k.dithering)Y.enable(14);if(k.transmission)Y.enable(15);if(k.sheen)Y.enable(16);if(k.opaque)Y.enable(17);if(k.pointsUvs)Y.enable(18);if(k.decodeVideoTexture)Y.enable(19);if(k.decodeVideoTextureEmissive)Y.enable(20);if(k.alphaToCoverage)Y.enable(21);V.push(Y.mask)}function P(V){let k=L[V.type],I;if(k){let v=_7[k];I=YJ.clone(v.uniforms)}else I=V.uniforms;return I}function A(V,k){let I;for(let v=0,g=G.length;v<g;v++){let f=G[v];if(f.cacheKey===k){I=f,++I.usedTimes;break}}if(I===void 0)I=new XG(J,k,V,$),G.push(I);return I}function T(V){if(--V.usedTimes===0){let k=G.indexOf(V);G[k]=G[G.length-1],G.pop(),V.destroy()}}function w(V){U.remove(V)}function h(){U.dispose()}return{getParameters:O,getProgramCacheKey:D,getUniforms:P,acquireProgram:A,releaseProgram:T,releaseShaderCache:w,programs:G,dispose:h}}function EG(){let J=new WeakMap;function Q(K){return J.has(K)}function Z(K){let Y=J.get(K);if(Y===void 0)Y={},J.set(K,Y);return Y}function W(K){J.delete(K)}function H(K,Y,U){J.get(K)[Y]=U}function $(){J=new WeakMap}return{has:Q,get:Z,remove:W,update:H,dispose:$}}function NG(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function U$(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function G$(){let J=[],Q=0,Z=[],W=[],H=[];function $(){Q=0,Z.length=0,W.length=0,H.length=0}function K(N,E,q,L,M,O){let D=J[Q];if(D===void 0)D={id:N.id,object:N,geometry:E,material:q,groupOrder:L,renderOrder:N.renderOrder,z:M,group:O},J[Q]=D;else D.id=N.id,D.object=N,D.geometry=E,D.material=q,D.groupOrder=L,D.renderOrder=N.renderOrder,D.z=M,D.group=O;return Q++,D}function Y(N,E,q,L,M,O){let D=K(N,E,q,L,M,O);if(q.transmission>0)W.push(D);else if(q.transparent===!0)H.push(D);else Z.push(D)}function U(N,E,q,L,M,O){let D=K(N,E,q,L,M,O);if(q.transmission>0)W.unshift(D);else if(q.transparent===!0)H.unshift(D);else Z.unshift(D)}function X(N,E){if(Z.length>1)Z.sort(N||NG);if(W.length>1)W.sort(E||U$);if(H.length>1)H.sort(E||U$)}function G(){for(let N=Q,E=J.length;N<E;N++){let q=J[N];if(q.id===null)break;q.id=null,q.object=null,q.geometry=null,q.material=null,q.group=null}}return{opaque:Z,transmissive:W,transparent:H,init:$,push:Y,unshift:U,finish:G,sort:X}}function qG(){let J=new WeakMap;function Q(W,H){let $=J.get(W),K;if($===void 0)K=new G$,J.set(W,[K]);else if(H>=$.length)K=new G$,$.push(K);else K=$[H];return K}function Z(){J=new WeakMap}return{get:Q,dispose:Z}}function DG(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"DirectionalLight":Z={direction:new p,color:new r0};break;case"SpotLight":Z={position:new p,direction:new p,color:new r0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Z={position:new p,color:new r0,distance:0,decay:0};break;case"HemisphereLight":Z={direction:new p,skyColor:new r0,groundColor:new r0};break;case"RectAreaLight":Z={color:new r0,position:new p,halfWidth:new p,halfHeight:new p};break}return J[Q.id]=Z,Z}}}function OG(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"DirectionalLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J6};break;case"SpotLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J6};break;case"PointLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J6,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=Z,Z}}}var FG=0;function RG(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function MG(J){let Q=new DG,Z=OG(),W={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let X=0;X<9;X++)W.probe.push(new p);let H=new p,$=new H6,K=new H6;function Y(X){let G=0,N=0,E=0;for(let V=0;V<9;V++)W.probe[V].set(0,0,0);let q=0,L=0,M=0,O=0,D=0,z=0,_=0,P=0,A=0,T=0,w=0;X.sort(RG);for(let V=0,k=X.length;V<k;V++){let I=X[V],v=I.color,g=I.intensity,f=I.distance,x=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)G+=v.r*g,N+=v.g*g,E+=v.b*g;else if(I.isLightProbe){for(let c=0;c<9;c++)W.probe[c].addScaledVector(I.sh.coefficients[c],g);w++}else if(I.isDirectionalLight){let c=Q.get(I);if(c.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let a=I.shadow,n=Z.get(I);n.shadowIntensity=a.intensity,n.shadowBias=a.bias,n.shadowNormalBias=a.normalBias,n.shadowRadius=a.radius,n.shadowMapSize=a.mapSize,W.directionalShadow[q]=n,W.directionalShadowMap[q]=x,W.directionalShadowMatrix[q]=I.shadow.matrix,z++}W.directional[q]=c,q++}else if(I.isSpotLight){let c=Q.get(I);c.position.setFromMatrixPosition(I.matrixWorld),c.color.copy(v).multiplyScalar(g),c.distance=f,c.coneCos=Math.cos(I.angle),c.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),c.decay=I.decay,W.spot[M]=c;let a=I.shadow;if(I.map){if(W.spotLightMap[A]=I.map,A++,a.updateMatrices(I),I.castShadow)T++}if(W.spotLightMatrix[M]=a.matrix,I.castShadow){let n=Z.get(I);n.shadowIntensity=a.intensity,n.shadowBias=a.bias,n.shadowNormalBias=a.normalBias,n.shadowRadius=a.radius,n.shadowMapSize=a.mapSize,W.spotShadow[M]=n,W.spotShadowMap[M]=x,P++}M++}else if(I.isRectAreaLight){let c=Q.get(I);c.color.copy(v).multiplyScalar(g),c.halfWidth.set(I.width*0.5,0,0),c.halfHeight.set(0,I.height*0.5,0),W.rectArea[O]=c,O++}else if(I.isPointLight){let c=Q.get(I);if(c.color.copy(I.color).multiplyScalar(I.intensity),c.distance=I.distance,c.decay=I.decay,I.castShadow){let a=I.shadow,n=Z.get(I);n.shadowIntensity=a.intensity,n.shadowBias=a.bias,n.shadowNormalBias=a.normalBias,n.shadowRadius=a.radius,n.shadowMapSize=a.mapSize,n.shadowCameraNear=a.camera.near,n.shadowCameraFar=a.camera.far,W.pointShadow[L]=n,W.pointShadowMap[L]=x,W.pointShadowMatrix[L]=I.shadow.matrix,_++}W.point[L]=c,L++}else if(I.isHemisphereLight){let c=Q.get(I);c.skyColor.copy(I.color).multiplyScalar(g),c.groundColor.copy(I.groundColor).multiplyScalar(g),W.hemi[D]=c,D++}}if(O>0)if(J.has("OES_texture_float_linear")===!0)W.rectAreaLTC1=F0.LTC_FLOAT_1,W.rectAreaLTC2=F0.LTC_FLOAT_2;else W.rectAreaLTC1=F0.LTC_HALF_1,W.rectAreaLTC2=F0.LTC_HALF_2;W.ambient[0]=G,W.ambient[1]=N,W.ambient[2]=E;let h=W.hash;if(h.directionalLength!==q||h.pointLength!==L||h.spotLength!==M||h.rectAreaLength!==O||h.hemiLength!==D||h.numDirectionalShadows!==z||h.numPointShadows!==_||h.numSpotShadows!==P||h.numSpotMaps!==A||h.numLightProbes!==w)W.directional.length=q,W.spot.length=M,W.rectArea.length=O,W.point.length=L,W.hemi.length=D,W.directionalShadow.length=z,W.directionalShadowMap.length=z,W.pointShadow.length=_,W.pointShadowMap.length=_,W.spotShadow.length=P,W.spotShadowMap.length=P,W.directionalShadowMatrix.length=z,W.pointShadowMatrix.length=_,W.spotLightMatrix.length=P+A-T,W.spotLightMap.length=A,W.numSpotLightShadowsWithMaps=T,W.numLightProbes=w,h.directionalLength=q,h.pointLength=L,h.spotLength=M,h.rectAreaLength=O,h.hemiLength=D,h.numDirectionalShadows=z,h.numPointShadows=_,h.numSpotShadows=P,h.numSpotMaps=A,h.numLightProbes=w,W.version=FG++}function U(X,G){let N=0,E=0,q=0,L=0,M=0,O=G.matrixWorldInverse;for(let D=0,z=X.length;D<z;D++){let _=X[D];if(_.isDirectionalLight){let P=W.directional[N];P.direction.setFromMatrixPosition(_.matrixWorld),H.setFromMatrixPosition(_.target.matrixWorld),P.direction.sub(H),P.direction.transformDirection(O),N++}else if(_.isSpotLight){let P=W.spot[q];P.position.setFromMatrixPosition(_.matrixWorld),P.position.applyMatrix4(O),P.direction.setFromMatrixPosition(_.matrixWorld),H.setFromMatrixPosition(_.target.matrixWorld),P.direction.sub(H),P.direction.transformDirection(O),q++}else if(_.isRectAreaLight){let P=W.rectArea[L];P.position.setFromMatrixPosition(_.matrixWorld),P.position.applyMatrix4(O),K.identity(),$.copy(_.matrixWorld),$.premultiply(O),K.extractRotation($),P.halfWidth.set(_.width*0.5,0,0),P.halfHeight.set(0,_.height*0.5,0),P.halfWidth.applyMatrix4(K),P.halfHeight.applyMatrix4(K),L++}else if(_.isPointLight){let P=W.point[E];P.position.setFromMatrixPosition(_.matrixWorld),P.position.applyMatrix4(O),E++}else if(_.isHemisphereLight){let P=W.hemi[M];P.direction.setFromMatrixPosition(_.matrixWorld),P.direction.transformDirection(O),M++}}}return{setup:Y,setupView:U,state:W}}function E$(J){let Q=new MG(J),Z=[],W=[];function H(G){X.camera=G,Z.length=0,W.length=0}function $(G){Z.push(G)}function K(G){W.push(G)}function Y(){Q.setup(Z)}function U(G){Q.setupView(Z,G)}let X={lightsArray:Z,shadowsArray:W,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:H,state:X,setupLights:Y,setupLightsView:U,pushLight:$,pushShadow:K}}function LG(J){let Q=new WeakMap;function Z(H,$=0){let K=Q.get(H),Y;if(K===void 0)Y=new E$(J),Q.set(H,[Y]);else if($>=K.length)Y=new E$(J),K.push(Y);else Y=K[$];return Y}function W(){Q=new WeakMap}return{get:Z,dispose:W}}var VG=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kG=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function BG(J,Q,Z){let W=new W1,H=new J6,$=new J6,K=new L6,Y=new MZ({depthPacking:zH}),U=new LZ,X={},G=Z.maxTextureSize,N={[Y8]:p6,[p6]:Y8,[L7]:L7},E=new J7({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J6},radius:{value:4}},vertexShader:VG,fragmentShader:kG}),q=E.clone();q.defines.HORIZONTAL_PASS=1;let L=new c6;L.setAttribute("position",new w6(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new T6(L,E),O=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=LQ;let D=this.type;this.render=function(T,w,h){if(O.enabled===!1)return;if(O.autoUpdate===!1&&O.needsUpdate===!1)return;if(T.length===0)return;let V=J.getRenderTarget(),k=J.getActiveCubeFace(),I=J.getActiveMipmapLevel(),v=J.state;if(v.setBlending(e7),v.buffers.depth.getReversed()===!0)v.buffers.color.setClear(0,0,0,0);else v.buffers.color.setClear(1,1,1,1);v.buffers.depth.setTest(!0),v.setScissorTest(!1);let g=D!==M7&&this.type===M7,f=D===M7&&this.type!==M7;for(let x=0,c=T.length;x<c;x++){let a=T[x],n=a.shadow;if(n===void 0){console.warn("THREE.WebGLShadowMap:",a,"has no shadow.");continue}if(n.autoUpdate===!1&&n.needsUpdate===!1)continue;H.copy(n.mapSize);let W0=n.getFrameExtents();if(H.multiply(W0),$.copy(n.mapSize),H.x>G||H.y>G){if(H.x>G)$.x=Math.floor(G/W0.x),H.x=$.x*W0.x,n.mapSize.x=$.x;if(H.y>G)$.y=Math.floor(G/W0.y),H.y=$.y*W0.y,n.mapSize.y=$.y}if(n.map===null||g===!0||f===!0){let C0=this.type!==M7?{minFilter:G8,magFilter:G8}:{};if(n.map!==null)n.map.dispose();n.map=new h7(H.x,H.y,C0),n.map.texture.name=a.name+".shadowMap",n.camera.updateProjectionMatrix()}J.setRenderTarget(n.map),J.clear();let N0=n.getViewportCount();for(let C0=0;C0<N0;C0++){let v0=n.getViewport(C0);K.set($.x*v0.x,$.y*v0.y,$.x*v0.z,$.y*v0.w),v.viewport(K),n.updateMatrices(a,C0),W=n.getFrustum(),P(w,h,n.camera,a,this.type)}if(n.isPointLightShadow!==!0&&this.type===M7)z(n,h);n.needsUpdate=!1}D=this.type,O.needsUpdate=!1,J.setRenderTarget(V,k,I)};function z(T,w){let h=Q.update(M);if(E.defines.VSM_SAMPLES!==T.blurSamples)E.defines.VSM_SAMPLES=T.blurSamples,q.defines.VSM_SAMPLES=T.blurSamples,E.needsUpdate=!0,q.needsUpdate=!0;if(T.mapPass===null)T.mapPass=new h7(H.x,H.y);E.uniforms.shadow_pass.value=T.map.texture,E.uniforms.resolution.value=T.mapSize,E.uniforms.radius.value=T.radius,J.setRenderTarget(T.mapPass),J.clear(),J.renderBufferDirect(w,null,h,E,M,null),q.uniforms.shadow_pass.value=T.mapPass.texture,q.uniforms.resolution.value=T.mapSize,q.uniforms.radius.value=T.radius,J.setRenderTarget(T.map),J.clear(),J.renderBufferDirect(w,null,h,q,M,null)}function _(T,w,h,V){let k=null,I=h.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)k=I;else if(k=h.isPointLight===!0?U:Y,J.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let v=k.uuid,g=w.uuid,f=X[v];if(f===void 0)f={},X[v]=f;let x=f[g];if(x===void 0)x=k.clone(),f[g]=x,w.addEventListener("dispose",A);k=x}if(k.visible=w.visible,k.wireframe=w.wireframe,V===M7)k.side=w.shadowSide!==null?w.shadowSide:w.side;else k.side=w.shadowSide!==null?w.shadowSide:N[w.side];if(k.alphaMap=w.alphaMap,k.alphaTest=w.alphaToCoverage===!0?0.5:w.alphaTest,k.map=w.map,k.clipShadows=w.clipShadows,k.clippingPlanes=w.clippingPlanes,k.clipIntersection=w.clipIntersection,k.displacementMap=w.displacementMap,k.displacementScale=w.displacementScale,k.displacementBias=w.displacementBias,k.wireframeLinewidth=w.wireframeLinewidth,k.linewidth=w.linewidth,h.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let v=J.properties.get(k);v.light=h}return k}function P(T,w,h,V,k){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)){if((T.castShadow||T.receiveShadow&&k===M7)&&(!T.frustumCulled||W.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(h.matrixWorldInverse,T.matrixWorld);let g=Q.update(T),f=T.material;if(Array.isArray(f)){let x=g.groups;for(let c=0,a=x.length;c<a;c++){let n=x[c],W0=f[n.materialIndex];if(W0&&W0.visible){let N0=_(T,W0,V,k);T.onBeforeShadow(J,T,w,h,g,N0,n),J.renderBufferDirect(h,null,g,N0,T,n),T.onAfterShadow(J,T,w,h,g,N0,n)}}}else if(f.visible){let x=_(T,f,V,k);T.onBeforeShadow(J,T,w,h,g,x,null),J.renderBufferDirect(h,null,g,x,T,null),T.onAfterShadow(J,T,w,h,g,x,null)}}}let v=T.children;for(let g=0,f=v.length;g<f;g++)P(v[g],w,h,V,k)}function A(T){T.target.removeEventListener("dispose",A);for(let h in X){let V=X[h],k=T.target.uuid;if(k in V)V[k].dispose(),delete V[k]}}}var _G={[p1]:l1,[d1]:c1,[u1]:n1,[n8]:m1,[l1]:p1,[c1]:d1,[n1]:u1,[m1]:n8};function CG(J,Q){function Z(){let j=!1,V0=new L6,O0=null,I0=new L6(0,0,0,0);return{setMask:function(K0){if(O0!==K0&&!j)J.colorMask(K0,K0,K0,K0),O0=K0},setLocked:function(K0){j=K0},setClear:function(K0,e,S0,c0,N6){if(N6===!0)K0*=c0,e*=c0,S0*=c0;if(V0.set(K0,e,S0,c0),I0.equals(V0)===!1)J.clearColor(K0,e,S0,c0),I0.copy(V0)},reset:function(){j=!1,O0=null,I0.set(-1,0,0,0)}}}function W(){let j=!1,V0=!1,O0=null,I0=null,K0=null;return{setReversed:function(e){if(V0!==e){let S0=Q.get("EXT_clip_control");if(e)S0.clipControlEXT(S0.LOWER_LEFT_EXT,S0.ZERO_TO_ONE_EXT);else S0.clipControlEXT(S0.LOWER_LEFT_EXT,S0.NEGATIVE_ONE_TO_ONE_EXT);V0=e;let c0=K0;K0=null,this.setClear(c0)}},getReversed:function(){return V0},setTest:function(e){if(e)q0(J.DEPTH_TEST);else A0(J.DEPTH_TEST)},setMask:function(e){if(O0!==e&&!j)J.depthMask(e),O0=e},setFunc:function(e){if(V0)e=_G[e];if(I0!==e){switch(e){case p1:J.depthFunc(J.NEVER);break;case l1:J.depthFunc(J.ALWAYS);break;case d1:J.depthFunc(J.LESS);break;case n8:J.depthFunc(J.LEQUAL);break;case u1:J.depthFunc(J.EQUAL);break;case m1:J.depthFunc(J.GEQUAL);break;case c1:J.depthFunc(J.GREATER);break;case n1:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}I0=e}},setLocked:function(e){j=e},setClear:function(e){if(K0!==e){if(V0)e=1-e;J.clearDepth(e),K0=e}},reset:function(){j=!1,O0=null,I0=null,K0=null,V0=!1}}}function H(){let j=!1,V0=null,O0=null,I0=null,K0=null,e=null,S0=null,c0=null,N6=null;return{setTest:function(G6){if(!j)if(G6)q0(J.STENCIL_TEST);else A0(J.STENCIL_TEST)},setMask:function(G6){if(V0!==G6&&!j)J.stencilMask(G6),V0=G6},setFunc:function(G6,O7,F7){if(O0!==G6||I0!==O7||K0!==F7)J.stencilFunc(G6,O7,F7),O0=G6,I0=O7,K0=F7},setOp:function(G6,O7,F7){if(e!==G6||S0!==O7||c0!==F7)J.stencilOp(G6,O7,F7),e=G6,S0=O7,c0=F7},setLocked:function(G6){j=G6},setClear:function(G6){if(N6!==G6)J.clearStencil(G6),N6=G6},reset:function(){j=!1,V0=null,O0=null,I0=null,K0=null,e=null,S0=null,c0=null,N6=null}}}let $=new Z,K=new W,Y=new H,U=new WeakMap,X=new WeakMap,G={},N={},E=new WeakMap,q=[],L=null,M=!1,O=null,D=null,z=null,_=null,P=null,A=null,T=null,w=new r0(0,0,0),h=0,V=!1,k=null,I=null,v=null,g=null,f=null,x=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),c=!1,a=0,n=J.getParameter(J.VERSION);if(n.indexOf("WebGL")!==-1)a=parseFloat(/^WebGL (\d)/.exec(n)[1]),c=a>=1;else if(n.indexOf("OpenGL ES")!==-1)a=parseFloat(/^OpenGL ES (\d)/.exec(n)[1]),c=a>=2;let W0=null,N0={},C0=J.getParameter(J.SCISSOR_BOX),v0=J.getParameter(J.VIEWPORT),t0=new L6().fromArray(C0),m0=new L6().fromArray(v0);function t(j,V0,O0,I0){let K0=new Uint8Array(4),e=J.createTexture();J.bindTexture(j,e),J.texParameteri(j,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(j,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let S0=0;S0<O0;S0++)if(j===J.TEXTURE_3D||j===J.TEXTURE_2D_ARRAY)J.texImage3D(V0,0,J.RGBA,1,1,I0,0,J.RGBA,J.UNSIGNED_BYTE,K0);else J.texImage2D(V0+S0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,K0);return e}let U0={};U0[J.TEXTURE_2D]=t(J.TEXTURE_2D,J.TEXTURE_2D,1),U0[J.TEXTURE_CUBE_MAP]=t(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),U0[J.TEXTURE_2D_ARRAY]=t(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),U0[J.TEXTURE_3D]=t(J.TEXTURE_3D,J.TEXTURE_3D,1,1),$.setClear(0,0,0,1),K.setClear(1),Y.setClear(0),q0(J.DEPTH_TEST),K.setFunc(n8),Z0(!1),f0(MQ),q0(J.CULL_FACE),X0(e7);function q0(j){if(G[j]!==!0)J.enable(j),G[j]=!0}function A0(j){if(G[j]!==!1)J.disable(j),G[j]=!1}function g0(j,V0){if(N[j]!==V0){if(J.bindFramebuffer(j,V0),N[j]=V0,j===J.DRAW_FRAMEBUFFER)N[J.FRAMEBUFFER]=V0;if(j===J.FRAMEBUFFER)N[J.DRAW_FRAMEBUFFER]=V0;return!0}return!1}function r(j,V0){let O0=q,I0=!1;if(j){if(O0=E.get(V0),O0===void 0)O0=[],E.set(V0,O0);let K0=j.textures;if(O0.length!==K0.length||O0[0]!==J.COLOR_ATTACHMENT0){for(let e=0,S0=K0.length;e<S0;e++)O0[e]=J.COLOR_ATTACHMENT0+e;O0.length=K0.length,I0=!0}}else if(O0[0]!==J.BACK)O0[0]=J.BACK,I0=!0;if(I0)J.drawBuffers(O0)}function L0(j){if(L!==j)return J.useProgram(j),L=j,!0;return!1}let C={[X8]:J.FUNC_ADD,[bW]:J.FUNC_SUBTRACT,[gW]:J.FUNC_REVERSE_SUBTRACT};C[pW]=J.MIN,C[lW]=J.MAX;let Q0={[dW]:J.ZERO,[uW]:J.ONE,[mW]:J.SRC_COLOR,[nW]:J.SRC_ALPHA,[tW]:J.SRC_ALPHA_SATURATE,[aW]:J.DST_COLOR,[oW]:J.DST_ALPHA,[cW]:J.ONE_MINUS_SRC_COLOR,[sW]:J.ONE_MINUS_SRC_ALPHA,[rW]:J.ONE_MINUS_DST_COLOR,[iW]:J.ONE_MINUS_DST_ALPHA,[eW]:J.CONSTANT_COLOR,[JH]:J.ONE_MINUS_CONSTANT_COLOR,[QH]:J.CONSTANT_ALPHA,[ZH]:J.ONE_MINUS_CONSTANT_ALPHA};function X0(j,V0,O0,I0,K0,e,S0,c0,N6,G6){if(j===e7){if(M===!0)A0(J.BLEND),M=!1;return}if(M===!1)q0(J.BLEND),M=!0;if(j!==xW){if(j!==O||G6!==V){if(D!==X8||P!==X8)J.blendEquation(J.FUNC_ADD),D=X8,P=X8;if(G6)switch(j){case c8:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case VQ:J.blendFunc(J.ONE,J.ONE);break;case kQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case BQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case c8:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case VQ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case kQ:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case BQ:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}z=null,_=null,A=null,T=null,w.set(0,0,0),h=0,O=j,V=G6}return}if(K0=K0||V0,e=e||O0,S0=S0||I0,V0!==D||K0!==P)J.blendEquationSeparate(C[V0],C[K0]),D=V0,P=K0;if(O0!==z||I0!==_||e!==A||S0!==T)J.blendFuncSeparate(Q0[O0],Q0[I0],Q0[e],Q0[S0]),z=O0,_=I0,A=e,T=S0;if(c0.equals(w)===!1||N6!==h)J.blendColor(c0.r,c0.g,c0.b,N6),w.copy(c0),h=N6;O=j,V=!1}function J0(j,V0){j.side===L7?A0(J.CULL_FACE):q0(J.CULL_FACE);let O0=j.side===p6;if(V0)O0=!O0;Z0(O0),j.blending===c8&&j.transparent===!1?X0(e7):X0(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),K.setFunc(j.depthFunc),K.setTest(j.depthTest),K.setMask(j.depthWrite),$.setMask(j.colorWrite);let I0=j.stencilWrite;if(Y.setTest(I0),I0)Y.setMask(j.stencilWriteMask),Y.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),Y.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass);j0(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?q0(J.SAMPLE_ALPHA_TO_COVERAGE):A0(J.SAMPLE_ALPHA_TO_COVERAGE)}function Z0(j){if(k!==j){if(j)J.frontFace(J.CW);else J.frontFace(J.CCW);k=j}}function f0(j){if(j!==fW){if(q0(J.CULL_FACE),j!==I)if(j===MQ)J.cullFace(J.BACK);else if(j===yW)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else A0(J.CULL_FACE);I=j}function R0(j){if(j!==v){if(c)J.lineWidth(j);v=j}}function j0(j,V0,O0){if(j){if(q0(J.POLYGON_OFFSET_FILL),g!==V0||f!==O0)J.polygonOffset(V0,O0),g=V0,f=O0}else A0(J.POLYGON_OFFSET_FILL)}function V6(j){if(j)q0(J.SCISSOR_TEST);else A0(J.SCISSOR_TEST)}function S(j){if(j===void 0)j=J.TEXTURE0+x-1;if(W0!==j)J.activeTexture(j),W0=j}function b(j,V0,O0){if(O0===void 0)if(W0===null)O0=J.TEXTURE0+x-1;else O0=W0;let I0=N0[O0];if(I0===void 0)I0={type:void 0,texture:void 0},N0[O0]=I0;if(I0.type!==j||I0.texture!==V0){if(W0!==O0)J.activeTexture(O0),W0=O0;J.bindTexture(j,V0||U0[j]),I0.type=j,I0.texture=V0}}function R(){let j=N0[W0];if(j!==void 0&&j.type!==void 0)J.bindTexture(j.type,null),j.type=void 0,j.texture=void 0}function F(){try{J.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function y(){try{J.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function i(){try{J.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function u(){try{J.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function m(){try{J.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function G0(){try{J.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function H0(){try{J.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function z0(){try{J.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function p0(){try{J.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function $0(){try{J.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function M0(j){if(t0.equals(j)===!1)J.scissor(j.x,j.y,j.z,j.w),t0.copy(j)}function y0(j){if(m0.equals(j)===!1)J.viewport(j.x,j.y,j.z,j.w),m0.copy(j)}function h0(j,V0){let O0=X.get(V0);if(O0===void 0)O0=new WeakMap,X.set(V0,O0);let I0=O0.get(j);if(I0===void 0)I0=J.getUniformBlockIndex(V0,j.name),O0.set(j,I0)}function B0(j,V0){let I0=X.get(V0).get(j);if(U.get(V0)!==I0)J.uniformBlockBinding(V0,I0,j.__bindingPointIndex),U.set(V0,I0)}function o0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),K.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),G={},W0=null,N0={},N={},E=new WeakMap,q=[],L=null,M=!1,O=null,D=null,z=null,_=null,P=null,A=null,T=null,w=new r0(0,0,0),h=0,V=!1,k=null,I=null,v=null,g=null,f=null,t0.set(0,0,J.canvas.width,J.canvas.height),m0.set(0,0,J.canvas.width,J.canvas.height),$.reset(),K.reset(),Y.reset()}return{buffers:{color:$,depth:K,stencil:Y},enable:q0,disable:A0,bindFramebuffer:g0,drawBuffers:r,useProgram:L0,setBlending:X0,setMaterial:J0,setFlipSided:Z0,setCullFace:f0,setLineWidth:R0,setPolygonOffset:j0,setScissorTest:V6,activeTexture:S,bindTexture:b,unbindTexture:R,compressedTexImage2D:F,compressedTexImage3D:y,texImage2D:p0,texImage3D:$0,updateUBOMapping:h0,uniformBlockBinding:B0,texStorage2D:H0,texStorage3D:z0,texSubImage2D:i,texSubImage3D:u,compressedTexSubImage2D:m,compressedTexSubImage3D:G0,scissor:M0,viewport:y0,reset:o0}}function zG(J,Q,Z,W,H,$,K){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,U=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),X=new J6,G=new WeakMap,N,E=new WeakMap,q=!1;try{q=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function L(R,F){return q?new OffscreenCanvas(R,F):u8("canvas")}function M(R,F,y){let i=1,u=b(R);if(u.width>y||u.height>y)i=y/Math.max(u.width,u.height);if(i<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let m=Math.floor(i*u.width),G0=Math.floor(i*u.height);if(N===void 0)N=L(m,G0);let H0=F?L(m,G0):N;return H0.width=m,H0.height=G0,H0.getContext("2d").drawImage(R,0,0,m,G0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+u.width+"x"+u.height+") to ("+m+"x"+G0+")."),H0}else{if("data"in R)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+u.width+"x"+u.height+").");return R}return R}function O(R){return R.generateMipmaps}function D(R){J.generateMipmap(R)}function z(R){if(R.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(R.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function _(R,F,y,i,u=!1){if(R!==null){if(J[R]!==void 0)return J[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let m=F;if(F===J.RED){if(y===J.FLOAT)m=J.R32F;if(y===J.HALF_FLOAT)m=J.R16F;if(y===J.UNSIGNED_BYTE)m=J.R8}if(F===J.RED_INTEGER){if(y===J.UNSIGNED_BYTE)m=J.R8UI;if(y===J.UNSIGNED_SHORT)m=J.R16UI;if(y===J.UNSIGNED_INT)m=J.R32UI;if(y===J.BYTE)m=J.R8I;if(y===J.SHORT)m=J.R16I;if(y===J.INT)m=J.R32I}if(F===J.RG){if(y===J.FLOAT)m=J.RG32F;if(y===J.HALF_FLOAT)m=J.RG16F;if(y===J.UNSIGNED_BYTE)m=J.RG8}if(F===J.RG_INTEGER){if(y===J.UNSIGNED_BYTE)m=J.RG8UI;if(y===J.UNSIGNED_SHORT)m=J.RG16UI;if(y===J.UNSIGNED_INT)m=J.RG32UI;if(y===J.BYTE)m=J.RG8I;if(y===J.SHORT)m=J.RG16I;if(y===J.INT)m=J.RG32I}if(F===J.RGB_INTEGER){if(y===J.UNSIGNED_BYTE)m=J.RGB8UI;if(y===J.UNSIGNED_SHORT)m=J.RGB16UI;if(y===J.UNSIGNED_INT)m=J.RGB32UI;if(y===J.BYTE)m=J.RGB8I;if(y===J.SHORT)m=J.RGB16I;if(y===J.INT)m=J.RGB32I}if(F===J.RGBA_INTEGER){if(y===J.UNSIGNED_BYTE)m=J.RGBA8UI;if(y===J.UNSIGNED_SHORT)m=J.RGBA16UI;if(y===J.UNSIGNED_INT)m=J.RGBA32UI;if(y===J.BYTE)m=J.RGBA8I;if(y===J.SHORT)m=J.RGBA16I;if(y===J.INT)m=J.RGBA32I}if(F===J.RGB){if(y===J.UNSIGNED_INT_5_9_9_9_REV)m=J.RGB9_E5;if(y===J.UNSIGNED_INT_10F_11F_11F_REV)m=J.R11F_G11F_B10F}if(F===J.RGBA){let G0=u?WZ:Q6.getTransfer(i);if(y===J.FLOAT)m=J.RGBA32F;if(y===J.HALF_FLOAT)m=J.RGBA16F;if(y===J.UNSIGNED_BYTE)m=G0===D6?J.SRGB8_ALPHA8:J.RGBA8;if(y===J.UNSIGNED_SHORT_4_4_4_4)m=J.RGBA4;if(y===J.UNSIGNED_SHORT_5_5_5_1)m=J.RGB5_A1}if(m===J.R16F||m===J.R32F||m===J.RG16F||m===J.RG32F||m===J.RGBA16F||m===J.RGBA32F)Q.get("EXT_color_buffer_float");return m}function P(R,F){let y;if(R){if(F===null||F===N8||F===q8)y=J.DEPTH24_STENCIL8;else if(F===Q9)y=J.DEPTH32F_STENCIL8;else if(F===i8)y=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(F===null||F===N8||F===q8)y=J.DEPTH_COMPONENT24;else if(F===Q9)y=J.DEPTH_COMPONENT32F;else if(F===i8)y=J.DEPTH_COMPONENT16;return y}function A(R,F){if(O(R)===!0||R.isFramebufferTexture&&R.minFilter!==G8&&R.minFilter!==V9)return Math.log2(Math.max(F.width,F.height))+1;else if(R.mipmaps!==void 0&&R.mipmaps.length>0)return R.mipmaps.length;else if(R.isCompressedTexture&&Array.isArray(R.image))return F.mipmaps.length;else return 1}function T(R){let F=R.target;if(F.removeEventListener("dispose",T),h(F),F.isVideoTexture)G.delete(F)}function w(R){let F=R.target;F.removeEventListener("dispose",w),k(F)}function h(R){let F=W.get(R);if(F.__webglInit===void 0)return;let y=R.source,i=E.get(y);if(i){let u=i[F.__cacheKey];if(u.usedTimes--,u.usedTimes===0)V(R);if(Object.keys(i).length===0)E.delete(y)}W.remove(R)}function V(R){let F=W.get(R);J.deleteTexture(F.__webglTexture);let y=R.source,i=E.get(y);delete i[F.__cacheKey],K.memory.textures--}function k(R){let F=W.get(R);if(R.depthTexture)R.depthTexture.dispose(),W.remove(R.depthTexture);if(R.isWebGLCubeRenderTarget)for(let i=0;i<6;i++){if(Array.isArray(F.__webglFramebuffer[i]))for(let u=0;u<F.__webglFramebuffer[i].length;u++)J.deleteFramebuffer(F.__webglFramebuffer[i][u]);else J.deleteFramebuffer(F.__webglFramebuffer[i]);if(F.__webglDepthbuffer)J.deleteRenderbuffer(F.__webglDepthbuffer[i])}else{if(Array.isArray(F.__webglFramebuffer))for(let i=0;i<F.__webglFramebuffer.length;i++)J.deleteFramebuffer(F.__webglFramebuffer[i]);else J.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer)J.deleteRenderbuffer(F.__webglDepthbuffer);if(F.__webglMultisampledFramebuffer)J.deleteFramebuffer(F.__webglMultisampledFramebuffer);if(F.__webglColorRenderbuffer){for(let i=0;i<F.__webglColorRenderbuffer.length;i++)if(F.__webglColorRenderbuffer[i])J.deleteRenderbuffer(F.__webglColorRenderbuffer[i])}if(F.__webglDepthRenderbuffer)J.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let y=R.textures;for(let i=0,u=y.length;i<u;i++){let m=W.get(y[i]);if(m.__webglTexture)J.deleteTexture(m.__webglTexture),K.memory.textures--;W.remove(y[i])}W.remove(R)}let I=0;function v(){I=0}function g(){let R=I;if(R>=H.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+H.maxTextures);return I+=1,R}function f(R){let F=[];return F.push(R.wrapS),F.push(R.wrapT),F.push(R.wrapR||0),F.push(R.magFilter),F.push(R.minFilter),F.push(R.anisotropy),F.push(R.internalFormat),F.push(R.format),F.push(R.type),F.push(R.generateMipmaps),F.push(R.premultiplyAlpha),F.push(R.flipY),F.push(R.unpackAlignment),F.push(R.colorSpace),F.join()}function x(R,F){let y=W.get(R);if(R.isVideoTexture)V6(R);if(R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&y.__version!==R.version){let i=R.image;if(i===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(i.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U0(y,R,F);return}}else if(R.isExternalTexture)y.__webglTexture=R.sourceTexture?R.sourceTexture:null;Z.bindTexture(J.TEXTURE_2D,y.__webglTexture,J.TEXTURE0+F)}function c(R,F){let y=W.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&y.__version!==R.version){U0(y,R,F);return}Z.bindTexture(J.TEXTURE_2D_ARRAY,y.__webglTexture,J.TEXTURE0+F)}function a(R,F){let y=W.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&y.__version!==R.version){U0(y,R,F);return}Z.bindTexture(J.TEXTURE_3D,y.__webglTexture,J.TEXTURE0+F)}function n(R,F){let y=W.get(R);if(R.version>0&&y.__version!==R.version){q0(y,R,F);return}Z.bindTexture(J.TEXTURE_CUBE_MAP,y.__webglTexture,J.TEXTURE0+F)}let W0={[qH]:J.REPEAT,[DH]:J.CLAMP_TO_EDGE,[OH]:J.MIRRORED_REPEAT},N0={[G8]:J.NEAREST,[FH]:J.NEAREST_MIPMAP_NEAREST,[o8]:J.NEAREST_MIPMAP_LINEAR,[V9]:J.LINEAR,[i1]:J.LINEAR_MIPMAP_NEAREST,[E8]:J.LINEAR_MIPMAP_LINEAR},C0={[TH]:J.NEVER,[yH]:J.ALWAYS,[AH]:J.LESS,[HZ]:J.LEQUAL,[SH]:J.EQUAL,[fH]:J.GEQUAL,[jH]:J.GREATER,[vH]:J.NOTEQUAL};function v0(R,F){if(F.type===Q9&&Q.has("OES_texture_float_linear")===!1&&(F.magFilter===V9||F.magFilter===i1||F.magFilter===o8||F.magFilter===E8||F.minFilter===V9||F.minFilter===i1||F.minFilter===o8||F.minFilter===E8))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(R,J.TEXTURE_WRAP_S,W0[F.wrapS]),J.texParameteri(R,J.TEXTURE_WRAP_T,W0[F.wrapT]),R===J.TEXTURE_3D||R===J.TEXTURE_2D_ARRAY)J.texParameteri(R,J.TEXTURE_WRAP_R,W0[F.wrapR]);if(J.texParameteri(R,J.TEXTURE_MAG_FILTER,N0[F.magFilter]),J.texParameteri(R,J.TEXTURE_MIN_FILTER,N0[F.minFilter]),F.compareFunction)J.texParameteri(R,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(R,J.TEXTURE_COMPARE_FUNC,C0[F.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(F.magFilter===G8)return;if(F.minFilter!==o8&&F.minFilter!==E8)return;if(F.type===Q9&&Q.has("OES_texture_float_linear")===!1)return;if(F.anisotropy>1||W.get(F).__currentAnisotropy){let y=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(R,y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(F.anisotropy,H.getMaxAnisotropy())),W.get(F).__currentAnisotropy=F.anisotropy}}}function t0(R,F){let y=!1;if(R.__webglInit===void 0)R.__webglInit=!0,F.addEventListener("dispose",T);let i=F.source,u=E.get(i);if(u===void 0)u={},E.set(i,u);let m=f(F);if(m!==R.__cacheKey){if(u[m]===void 0)u[m]={texture:J.createTexture(),usedTimes:0},K.memory.textures++,y=!0;u[m].usedTimes++;let G0=u[R.__cacheKey];if(G0!==void 0){if(u[R.__cacheKey].usedTimes--,G0.usedTimes===0)V(F)}R.__cacheKey=m,R.__webglTexture=u[m].texture}return y}function m0(R,F,y){return Math.floor(Math.floor(R/y)/F)}function t(R,F,y,i){let m=R.updateRanges;if(m.length===0)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,F.width,F.height,y,i,F.data);else{m.sort(($0,M0)=>$0.start-M0.start);let G0=0;for(let $0=1;$0<m.length;$0++){let M0=m[G0],y0=m[$0],h0=M0.start+M0.count,B0=m0(y0.start,F.width,4),o0=m0(M0.start,F.width,4);if(y0.start<=h0+1&&B0===o0&&m0(y0.start+y0.count-1,F.width,4)===B0)M0.count=Math.max(M0.count,y0.start+y0.count-M0.start);else++G0,m[G0]=y0}m.length=G0+1;let H0=J.getParameter(J.UNPACK_ROW_LENGTH),z0=J.getParameter(J.UNPACK_SKIP_PIXELS),p0=J.getParameter(J.UNPACK_SKIP_ROWS);J.pixelStorei(J.UNPACK_ROW_LENGTH,F.width);for(let $0=0,M0=m.length;$0<M0;$0++){let y0=m[$0],h0=Math.floor(y0.start/4),B0=Math.ceil(y0.count/4),o0=h0%F.width,j=Math.floor(h0/F.width),V0=B0,O0=1;J.pixelStorei(J.UNPACK_SKIP_PIXELS,o0),J.pixelStorei(J.UNPACK_SKIP_ROWS,j),Z.texSubImage2D(J.TEXTURE_2D,0,o0,j,V0,1,y,i,F.data)}R.clearUpdateRanges(),J.pixelStorei(J.UNPACK_ROW_LENGTH,H0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,z0),J.pixelStorei(J.UNPACK_SKIP_ROWS,p0)}}function U0(R,F,y){let i=J.TEXTURE_2D;if(F.isDataArrayTexture||F.isCompressedArrayTexture)i=J.TEXTURE_2D_ARRAY;if(F.isData3DTexture)i=J.TEXTURE_3D;let u=t0(R,F),m=F.source;Z.bindTexture(i,R.__webglTexture,J.TEXTURE0+y);let G0=W.get(m);if(m.version!==G0.__version||u===!0){Z.activeTexture(J.TEXTURE0+y);let H0=Q6.getPrimaries(Q6.workingColorSpace),z0=F.colorSpace===k9?null:Q6.getPrimaries(F.colorSpace),p0=F.colorSpace===k9||H0===z0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,F.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,F.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,p0);let $0=M(F.image,!1,H.maxTextureSize);$0=S(F,$0);let M0=$.convert(F.format,F.colorSpace),y0=$.convert(F.type),h0=_(F.internalFormat,M0,y0,F.colorSpace,F.isVideoTexture);v0(i,F);let B0,o0=F.mipmaps,j=F.isVideoTexture!==!0,V0=G0.__version===void 0||u===!0,O0=m.dataReady,I0=A(F,$0);if(F.isDepthTexture){if(h0=P(F.format===r8,F.type),V0)if(j)Z.texStorage2D(J.TEXTURE_2D,1,h0,$0.width,$0.height);else Z.texImage2D(J.TEXTURE_2D,0,h0,$0.width,$0.height,0,M0,y0,null)}else if(F.isDataTexture)if(o0.length>0){if(j&&V0)Z.texStorage2D(J.TEXTURE_2D,I0,h0,o0[0].width,o0[0].height);for(let K0=0,e=o0.length;K0<e;K0++)if(B0=o0[K0],j){if(O0)Z.texSubImage2D(J.TEXTURE_2D,K0,0,0,B0.width,B0.height,M0,y0,B0.data)}else Z.texImage2D(J.TEXTURE_2D,K0,h0,B0.width,B0.height,0,M0,y0,B0.data);F.generateMipmaps=!1}else if(j){if(V0)Z.texStorage2D(J.TEXTURE_2D,I0,h0,$0.width,$0.height);if(O0)t(F,$0,M0,y0)}else Z.texImage2D(J.TEXTURE_2D,0,h0,$0.width,$0.height,0,M0,y0,$0.data);else if(F.isCompressedTexture)if(F.isCompressedArrayTexture){if(j&&V0)Z.texStorage3D(J.TEXTURE_2D_ARRAY,I0,h0,o0[0].width,o0[0].height,$0.depth);for(let K0=0,e=o0.length;K0<e;K0++)if(B0=o0[K0],F.format!==V7)if(M0!==null)if(j){if(O0)if(F.layerUpdates.size>0){let S0=jZ(B0.width,B0.height,F.format,F.type);for(let c0 of F.layerUpdates){let N6=B0.data.subarray(c0*S0/B0.data.BYTES_PER_ELEMENT,(c0+1)*S0/B0.data.BYTES_PER_ELEMENT);Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,K0,0,0,c0,B0.width,B0.height,1,M0,N6)}F.clearLayerUpdates()}else Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,K0,0,0,0,B0.width,B0.height,$0.depth,M0,B0.data)}else Z.compressedTexImage3D(J.TEXTURE_2D_ARRAY,K0,h0,B0.width,B0.height,$0.depth,0,B0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(j){if(O0)Z.texSubImage3D(J.TEXTURE_2D_ARRAY,K0,0,0,0,B0.width,B0.height,$0.depth,M0,y0,B0.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,K0,h0,B0.width,B0.height,$0.depth,0,M0,y0,B0.data)}else{if(j&&V0)Z.texStorage2D(J.TEXTURE_2D,I0,h0,o0[0].width,o0[0].height);for(let K0=0,e=o0.length;K0<e;K0++)if(B0=o0[K0],F.format!==V7)if(M0!==null)if(j){if(O0)Z.compressedTexSubImage2D(J.TEXTURE_2D,K0,0,0,B0.width,B0.height,M0,B0.data)}else Z.compressedTexImage2D(J.TEXTURE_2D,K0,h0,B0.width,B0.height,0,B0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(j){if(O0)Z.texSubImage2D(J.TEXTURE_2D,K0,0,0,B0.width,B0.height,M0,y0,B0.data)}else Z.texImage2D(J.TEXTURE_2D,K0,h0,B0.width,B0.height,0,M0,y0,B0.data)}else if(F.isDataArrayTexture)if(j){if(V0)Z.texStorage3D(J.TEXTURE_2D_ARRAY,I0,h0,$0.width,$0.height,$0.depth);if(O0)if(F.layerUpdates.size>0){let K0=jZ($0.width,$0.height,F.format,F.type);for(let e of F.layerUpdates){let S0=$0.data.subarray(e*K0/$0.data.BYTES_PER_ELEMENT,(e+1)*K0/$0.data.BYTES_PER_ELEMENT);Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,e,$0.width,$0.height,1,M0,y0,S0)}F.clearLayerUpdates()}else Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,$0.width,$0.height,$0.depth,M0,y0,$0.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,0,h0,$0.width,$0.height,$0.depth,0,M0,y0,$0.data);else if(F.isData3DTexture)if(j){if(V0)Z.texStorage3D(J.TEXTURE_3D,I0,h0,$0.width,$0.height,$0.depth);if(O0)Z.texSubImage3D(J.TEXTURE_3D,0,0,0,0,$0.width,$0.height,$0.depth,M0,y0,$0.data)}else Z.texImage3D(J.TEXTURE_3D,0,h0,$0.width,$0.height,$0.depth,0,M0,y0,$0.data);else if(F.isFramebufferTexture){if(V0)if(j)Z.texStorage2D(J.TEXTURE_2D,I0,h0,$0.width,$0.height);else{let{width:K0,height:e}=$0;for(let S0=0;S0<I0;S0++)Z.texImage2D(J.TEXTURE_2D,S0,h0,K0,e,0,M0,y0,null),K0>>=1,e>>=1}}else if(o0.length>0){if(j&&V0){let K0=b(o0[0]);Z.texStorage2D(J.TEXTURE_2D,I0,h0,K0.width,K0.height)}for(let K0=0,e=o0.length;K0<e;K0++)if(B0=o0[K0],j){if(O0)Z.texSubImage2D(J.TEXTURE_2D,K0,0,0,M0,y0,B0)}else Z.texImage2D(J.TEXTURE_2D,K0,h0,M0,y0,B0);F.generateMipmaps=!1}else if(j){if(V0){let K0=b($0);Z.texStorage2D(J.TEXTURE_2D,I0,h0,K0.width,K0.height)}if(O0)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,M0,y0,$0)}else Z.texImage2D(J.TEXTURE_2D,0,h0,M0,y0,$0);if(O(F))D(i);if(G0.__version=m.version,F.onUpdate)F.onUpdate(F)}R.__version=F.version}function q0(R,F,y){if(F.image.length!==6)return;let i=t0(R,F),u=F.source;Z.bindTexture(J.TEXTURE_CUBE_MAP,R.__webglTexture,J.TEXTURE0+y);let m=W.get(u);if(u.version!==m.__version||i===!0){Z.activeTexture(J.TEXTURE0+y);let G0=Q6.getPrimaries(Q6.workingColorSpace),H0=F.colorSpace===k9?null:Q6.getPrimaries(F.colorSpace),z0=F.colorSpace===k9||G0===H0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,F.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,F.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,z0);let p0=F.isCompressedTexture||F.image[0].isCompressedTexture,$0=F.image[0]&&F.image[0].isDataTexture,M0=[];for(let e=0;e<6;e++){if(!p0&&!$0)M0[e]=M(F.image[e],!0,H.maxCubemapSize);else M0[e]=$0?F.image[e].image:F.image[e];M0[e]=S(F,M0[e])}let y0=M0[0],h0=$.convert(F.format,F.colorSpace),B0=$.convert(F.type),o0=_(F.internalFormat,h0,B0,F.colorSpace),j=F.isVideoTexture!==!0,V0=m.__version===void 0||i===!0,O0=u.dataReady,I0=A(F,y0);v0(J.TEXTURE_CUBE_MAP,F);let K0;if(p0){if(j&&V0)Z.texStorage2D(J.TEXTURE_CUBE_MAP,I0,o0,y0.width,y0.height);for(let e=0;e<6;e++){K0=M0[e].mipmaps;for(let S0=0;S0<K0.length;S0++){let c0=K0[S0];if(F.format!==V7)if(h0!==null)if(j){if(O0)Z.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,S0,0,0,c0.width,c0.height,h0,c0.data)}else Z.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,S0,o0,c0.width,c0.height,0,c0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(j){if(O0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,S0,0,0,c0.width,c0.height,h0,B0,c0.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,S0,o0,c0.width,c0.height,0,h0,B0,c0.data)}}}else{if(K0=F.mipmaps,j&&V0){if(K0.length>0)I0++;let e=b(M0[0]);Z.texStorage2D(J.TEXTURE_CUBE_MAP,I0,o0,e.width,e.height)}for(let e=0;e<6;e++)if($0){if(j){if(O0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,M0[e].width,M0[e].height,h0,B0,M0[e].data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,o0,M0[e].width,M0[e].height,0,h0,B0,M0[e].data);for(let S0=0;S0<K0.length;S0++){let N6=K0[S0].image[e].image;if(j){if(O0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,S0+1,0,0,N6.width,N6.height,h0,B0,N6.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,S0+1,o0,N6.width,N6.height,0,h0,B0,N6.data)}}else{if(j){if(O0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,h0,B0,M0[e])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,o0,h0,B0,M0[e]);for(let S0=0;S0<K0.length;S0++){let c0=K0[S0];if(j){if(O0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,S0+1,0,0,h0,B0,c0.image[e])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,S0+1,o0,h0,B0,c0.image[e])}}}if(O(F))D(J.TEXTURE_CUBE_MAP);if(m.__version=u.version,F.onUpdate)F.onUpdate(F)}R.__version=F.version}function A0(R,F,y,i,u,m){let G0=$.convert(y.format,y.colorSpace),H0=$.convert(y.type),z0=_(y.internalFormat,G0,H0,y.colorSpace),p0=W.get(F),$0=W.get(y);if($0.__renderTarget=F,!p0.__hasExternalTextures){let M0=Math.max(1,F.width>>m),y0=Math.max(1,F.height>>m);if(u===J.TEXTURE_3D||u===J.TEXTURE_2D_ARRAY)Z.texImage3D(u,m,z0,M0,y0,F.depth,0,G0,H0,null);else Z.texImage2D(u,m,z0,M0,y0,0,G0,H0,null)}if(Z.bindFramebuffer(J.FRAMEBUFFER,R),j0(F))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,i,u,$0.__webglTexture,0,R0(F));else if(u===J.TEXTURE_2D||u>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&u<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,i,u,$0.__webglTexture,m);Z.bindFramebuffer(J.FRAMEBUFFER,null)}function g0(R,F,y){if(J.bindRenderbuffer(J.RENDERBUFFER,R),F.depthBuffer){let i=F.depthTexture,u=i&&i.isDepthTexture?i.type:null,m=P(F.stencilBuffer,u),G0=F.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,H0=R0(F);if(j0(F))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,H0,m,F.width,F.height);else if(y)J.renderbufferStorageMultisample(J.RENDERBUFFER,H0,m,F.width,F.height);else J.renderbufferStorage(J.RENDERBUFFER,m,F.width,F.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,G0,J.RENDERBUFFER,R)}else{let i=F.textures;for(let u=0;u<i.length;u++){let m=i[u],G0=$.convert(m.format,m.colorSpace),H0=$.convert(m.type),z0=_(m.internalFormat,G0,H0,m.colorSpace),p0=R0(F);if(y&&j0(F)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,p0,z0,F.width,F.height);else if(j0(F))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,p0,z0,F.width,F.height);else J.renderbufferStorage(J.RENDERBUFFER,z0,F.width,F.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function r(R,F){if(F&&F.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(Z.bindFramebuffer(J.FRAMEBUFFER,R),!(F.depthTexture&&F.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let i=W.get(F.depthTexture);if(i.__renderTarget=F,!i.__webglTexture||F.depthTexture.image.width!==F.width||F.depthTexture.image.height!==F.height)F.depthTexture.image.width=F.width,F.depthTexture.image.height=F.height,F.depthTexture.needsUpdate=!0;x(F.depthTexture,0);let u=i.__webglTexture,m=R0(F);if(F.depthTexture.format===a1)if(j0(F))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,u,0,m);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,u,0);else if(F.depthTexture.format===r8)if(j0(F))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,u,0,m);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,u,0);else throw Error("Unknown depthTexture format")}function L0(R){let F=W.get(R),y=R.isWebGLCubeRenderTarget===!0;if(F.__boundDepthTexture!==R.depthTexture){let i=R.depthTexture;if(F.__depthDisposeCallback)F.__depthDisposeCallback();if(i){let u=()=>{delete F.__boundDepthTexture,delete F.__depthDisposeCallback,i.removeEventListener("dispose",u)};i.addEventListener("dispose",u),F.__depthDisposeCallback=u}F.__boundDepthTexture=i}if(R.depthTexture&&!F.__autoAllocateDepthBuffer){if(y)throw Error("target.depthTexture not supported in Cube render targets");let i=R.texture.mipmaps;if(i&&i.length>0)r(F.__webglFramebuffer[0],R);else r(F.__webglFramebuffer,R)}else if(y){F.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(Z.bindFramebuffer(J.FRAMEBUFFER,F.__webglFramebuffer[i]),F.__webglDepthbuffer[i]===void 0)F.__webglDepthbuffer[i]=J.createRenderbuffer(),g0(F.__webglDepthbuffer[i],R,!1);else{let u=R.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,m=F.__webglDepthbuffer[i];J.bindRenderbuffer(J.RENDERBUFFER,m),J.framebufferRenderbuffer(J.FRAMEBUFFER,u,J.RENDERBUFFER,m)}}else{let i=R.texture.mipmaps;if(i&&i.length>0)Z.bindFramebuffer(J.FRAMEBUFFER,F.__webglFramebuffer[0]);else Z.bindFramebuffer(J.FRAMEBUFFER,F.__webglFramebuffer);if(F.__webglDepthbuffer===void 0)F.__webglDepthbuffer=J.createRenderbuffer(),g0(F.__webglDepthbuffer,R,!1);else{let u=R.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,m=F.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,m),J.framebufferRenderbuffer(J.FRAMEBUFFER,u,J.RENDERBUFFER,m)}}Z.bindFramebuffer(J.FRAMEBUFFER,null)}function C(R,F,y){let i=W.get(R);if(F!==void 0)A0(i.__webglFramebuffer,R,R.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(y!==void 0)L0(R)}function Q0(R){let F=R.texture,y=W.get(R),i=W.get(F);R.addEventListener("dispose",w);let u=R.textures,m=R.isWebGLCubeRenderTarget===!0,G0=u.length>1;if(!G0){if(i.__webglTexture===void 0)i.__webglTexture=J.createTexture();i.__version=F.version,K.memory.textures++}if(m){y.__webglFramebuffer=[];for(let H0=0;H0<6;H0++)if(F.mipmaps&&F.mipmaps.length>0){y.__webglFramebuffer[H0]=[];for(let z0=0;z0<F.mipmaps.length;z0++)y.__webglFramebuffer[H0][z0]=J.createFramebuffer()}else y.__webglFramebuffer[H0]=J.createFramebuffer()}else{if(F.mipmaps&&F.mipmaps.length>0){y.__webglFramebuffer=[];for(let H0=0;H0<F.mipmaps.length;H0++)y.__webglFramebuffer[H0]=J.createFramebuffer()}else y.__webglFramebuffer=J.createFramebuffer();if(G0)for(let H0=0,z0=u.length;H0<z0;H0++){let p0=W.get(u[H0]);if(p0.__webglTexture===void 0)p0.__webglTexture=J.createTexture(),K.memory.textures++}if(R.samples>0&&j0(R)===!1){y.__webglMultisampledFramebuffer=J.createFramebuffer(),y.__webglColorRenderbuffer=[],Z.bindFramebuffer(J.FRAMEBUFFER,y.__webglMultisampledFramebuffer);for(let H0=0;H0<u.length;H0++){let z0=u[H0];y.__webglColorRenderbuffer[H0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,y.__webglColorRenderbuffer[H0]);let p0=$.convert(z0.format,z0.colorSpace),$0=$.convert(z0.type),M0=_(z0.internalFormat,p0,$0,z0.colorSpace,R.isXRRenderTarget===!0),y0=R0(R);J.renderbufferStorageMultisample(J.RENDERBUFFER,y0,M0,R.width,R.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+H0,J.RENDERBUFFER,y.__webglColorRenderbuffer[H0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),R.depthBuffer)y.__webglDepthRenderbuffer=J.createRenderbuffer(),g0(y.__webglDepthRenderbuffer,R,!0);Z.bindFramebuffer(J.FRAMEBUFFER,null)}}if(m){Z.bindTexture(J.TEXTURE_CUBE_MAP,i.__webglTexture),v0(J.TEXTURE_CUBE_MAP,F);for(let H0=0;H0<6;H0++)if(F.mipmaps&&F.mipmaps.length>0)for(let z0=0;z0<F.mipmaps.length;z0++)A0(y.__webglFramebuffer[H0][z0],R,F,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+H0,z0);else A0(y.__webglFramebuffer[H0],R,F,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+H0,0);if(O(F))D(J.TEXTURE_CUBE_MAP);Z.unbindTexture()}else if(G0){for(let H0=0,z0=u.length;H0<z0;H0++){let p0=u[H0],$0=W.get(p0),M0=J.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)M0=R.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(M0,$0.__webglTexture),v0(M0,p0),A0(y.__webglFramebuffer,R,p0,J.COLOR_ATTACHMENT0+H0,M0,0),O(p0))D(M0)}Z.unbindTexture()}else{let H0=J.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)H0=R.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(H0,i.__webglTexture),v0(H0,F),F.mipmaps&&F.mipmaps.length>0)for(let z0=0;z0<F.mipmaps.length;z0++)A0(y.__webglFramebuffer[z0],R,F,J.COLOR_ATTACHMENT0,H0,z0);else A0(y.__webglFramebuffer,R,F,J.COLOR_ATTACHMENT0,H0,0);if(O(F))D(H0);Z.unbindTexture()}if(R.depthBuffer)L0(R)}function X0(R){let F=R.textures;for(let y=0,i=F.length;y<i;y++){let u=F[y];if(O(u)){let m=z(R),G0=W.get(u).__webglTexture;Z.bindTexture(m,G0),D(m),Z.unbindTexture()}}}let J0=[],Z0=[];function f0(R){if(R.samples>0){if(j0(R)===!1){let{textures:F,width:y,height:i}=R,u=J.COLOR_BUFFER_BIT,m=R.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,G0=W.get(R),H0=F.length>1;if(H0)for(let p0=0;p0<F.length;p0++)Z.bindFramebuffer(J.FRAMEBUFFER,G0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+p0,J.RENDERBUFFER,null),Z.bindFramebuffer(J.FRAMEBUFFER,G0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+p0,J.TEXTURE_2D,null,0);Z.bindFramebuffer(J.READ_FRAMEBUFFER,G0.__webglMultisampledFramebuffer);let z0=R.texture.mipmaps;if(z0&&z0.length>0)Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,G0.__webglFramebuffer[0]);else Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,G0.__webglFramebuffer);for(let p0=0;p0<F.length;p0++){if(R.resolveDepthBuffer){if(R.depthBuffer)u|=J.DEPTH_BUFFER_BIT;if(R.stencilBuffer&&R.resolveStencilBuffer)u|=J.STENCIL_BUFFER_BIT}if(H0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,G0.__webglColorRenderbuffer[p0]);let $0=W.get(F[p0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,$0,0)}if(J.blitFramebuffer(0,0,y,i,0,0,y,i,u,J.NEAREST),U===!0){if(J0.length=0,Z0.length=0,J0.push(J.COLOR_ATTACHMENT0+p0),R.depthBuffer&&R.resolveDepthBuffer===!1)J0.push(m),Z0.push(m),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,Z0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,J0)}}if(Z.bindFramebuffer(J.READ_FRAMEBUFFER,null),Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),H0)for(let p0=0;p0<F.length;p0++){Z.bindFramebuffer(J.FRAMEBUFFER,G0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+p0,J.RENDERBUFFER,G0.__webglColorRenderbuffer[p0]);let $0=W.get(F[p0]).__webglTexture;Z.bindFramebuffer(J.FRAMEBUFFER,G0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+p0,J.TEXTURE_2D,$0,0)}Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,G0.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&U){let F=R.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[F])}}}function R0(R){return Math.min(H.maxSamples,R.samples)}function j0(R){let F=W.get(R);return R.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&F.__useRenderToTexture!==!1}function V6(R){let F=K.render.frame;if(G.get(R)!==F)G.set(R,F),R.update()}function S(R,F){let{colorSpace:y,format:i,type:u}=R;if(R.isCompressedTexture===!0||R.isVideoTexture===!0)return F;if(y!==t8&&y!==k9)if(Q6.getTransfer(y)===D6){if(i!==V7||u!==J9)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",y);return F}function b(R){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement)X.width=R.naturalWidth||R.width,X.height=R.naturalHeight||R.height;else if(typeof VideoFrame<"u"&&R instanceof VideoFrame)X.width=R.displayWidth,X.height=R.displayHeight;else X.width=R.width,X.height=R.height;return X}this.allocateTextureUnit=g,this.resetTextureUnits=v,this.setTexture2D=x,this.setTexture2DArray=c,this.setTexture3D=a,this.setTextureCube=n,this.rebindTextures=C,this.setupRenderTarget=Q0,this.updateRenderTargetMipmap=X0,this.updateMultisampleRenderTarget=f0,this.setupDepthRenderbuffer=L0,this.setupFrameBufferTexture=A0,this.useMultisampledRTT=j0}function PG(J,Q){function Z(W,H=k9){let $,K=Q6.getTransfer(H);if(W===J9)return J.UNSIGNED_BYTE;if(W===CQ)return J.UNSIGNED_SHORT_4_4_4_4;if(W===zQ)return J.UNSIGNED_SHORT_5_5_5_1;if(W===LH)return J.UNSIGNED_INT_5_9_9_9_REV;if(W===VH)return J.UNSIGNED_INT_10F_11F_11F_REV;if(W===RH)return J.BYTE;if(W===MH)return J.SHORT;if(W===i8)return J.UNSIGNED_SHORT;if(W===_Q)return J.INT;if(W===N8)return J.UNSIGNED_INT;if(W===Q9)return J.FLOAT;if(W===a8)return J.HALF_FLOAT;if(W===kH)return J.ALPHA;if(W===BH)return J.RGB;if(W===V7)return J.RGBA;if(W===a1)return J.DEPTH_COMPONENT;if(W===r8)return J.DEPTH_STENCIL;if(W===_H)return J.RED;if(W===PQ)return J.RED_INTEGER;if(W===CH)return J.RG;if(W===IQ)return J.RG_INTEGER;if(W===wQ)return J.RGBA_INTEGER;if(W===r1||W===t1||W===e1||W===JJ)if(K===D6)if($=Q.get("WEBGL_compressed_texture_s3tc_srgb"),$!==null){if(W===r1)return $.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(W===t1)return $.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(W===e1)return $.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(W===JJ)return $.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if($=Q.get("WEBGL_compressed_texture_s3tc"),$!==null){if(W===r1)return $.COMPRESSED_RGB_S3TC_DXT1_EXT;if(W===t1)return $.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(W===e1)return $.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(W===JJ)return $.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(W===TQ||W===AQ||W===SQ||W===jQ)if($=Q.get("WEBGL_compressed_texture_pvrtc"),$!==null){if(W===TQ)return $.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(W===AQ)return $.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(W===SQ)return $.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(W===jQ)return $.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(W===vQ||W===fQ||W===yQ)if($=Q.get("WEBGL_compressed_texture_etc"),$!==null){if(W===vQ||W===fQ)return K===D6?$.COMPRESSED_SRGB8_ETC2:$.COMPRESSED_RGB8_ETC2;if(W===yQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:$.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(W===hQ||W===xQ||W===bQ||W===gQ||W===pQ||W===lQ||W===dQ||W===uQ||W===mQ||W===cQ||W===nQ||W===sQ||W===oQ||W===iQ)if($=Q.get("WEBGL_compressed_texture_astc"),$!==null){if(W===hQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:$.COMPRESSED_RGBA_ASTC_4x4_KHR;if(W===xQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:$.COMPRESSED_RGBA_ASTC_5x4_KHR;if(W===bQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:$.COMPRESSED_RGBA_ASTC_5x5_KHR;if(W===gQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:$.COMPRESSED_RGBA_ASTC_6x5_KHR;if(W===pQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:$.COMPRESSED_RGBA_ASTC_6x6_KHR;if(W===lQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:$.COMPRESSED_RGBA_ASTC_8x5_KHR;if(W===dQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:$.COMPRESSED_RGBA_ASTC_8x6_KHR;if(W===uQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:$.COMPRESSED_RGBA_ASTC_8x8_KHR;if(W===mQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:$.COMPRESSED_RGBA_ASTC_10x5_KHR;if(W===cQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:$.COMPRESSED_RGBA_ASTC_10x6_KHR;if(W===nQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:$.COMPRESSED_RGBA_ASTC_10x8_KHR;if(W===sQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:$.COMPRESSED_RGBA_ASTC_10x10_KHR;if(W===oQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:$.COMPRESSED_RGBA_ASTC_12x10_KHR;if(W===iQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:$.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(W===aQ||W===rQ||W===tQ)if($=Q.get("EXT_texture_compression_bptc"),$!==null){if(W===aQ)return K===D6?$.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:$.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(W===rQ)return $.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(W===tQ)return $.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(W===eQ||W===JZ||W===QZ||W===ZZ)if($=Q.get("EXT_texture_compression_rgtc"),$!==null){if(W===eQ)return $.COMPRESSED_RED_RGTC1_EXT;if(W===JZ)return $.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(W===QZ)return $.COMPRESSED_RED_GREEN_RGTC2_EXT;if(W===ZZ)return $.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(W===q8)return J.UNSIGNED_INT_24_8;return J[W]!==void 0?J[W]:null}return{convert:Z}}var IG=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wG=`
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

}`;class B${constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let Z=new NJ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=Z}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,Z=new J7({vertexShader:IG,fragmentShader:wG,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new T6(new H1(20,20),Z)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _$ extends Z9{constructor(J,Q){super();let Z=this,W=null,H=1,$=null,K="local-floor",Y=1,U=null,X=null,G=null,N=null,E=null,q=null,L=typeof XRWebGLBinding<"u",M=new B$,O={},D=Q.getContextAttributes(),z=null,_=null,P=[],A=[],T=new J6,w=null,h=new g6;h.viewport=new L6;let V=new g6;V.viewport=new L6;let k=[h,V],I=new TZ,v=null,g=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(t){let U0=P[t];if(U0===void 0)U0=new Q1,P[t]=U0;return U0.getTargetRaySpace()},this.getControllerGrip=function(t){let U0=P[t];if(U0===void 0)U0=new Q1,P[t]=U0;return U0.getGripSpace()},this.getHand=function(t){let U0=P[t];if(U0===void 0)U0=new Q1,P[t]=U0;return U0.getHandSpace()};function f(t){let U0=A.indexOf(t.inputSource);if(U0===-1)return;let q0=P[U0];if(q0!==void 0)q0.update(t.inputSource,t.frame,U||$),q0.dispatchEvent({type:t.type,data:t.inputSource})}function x(){W.removeEventListener("select",f),W.removeEventListener("selectstart",f),W.removeEventListener("selectend",f),W.removeEventListener("squeeze",f),W.removeEventListener("squeezestart",f),W.removeEventListener("squeezeend",f),W.removeEventListener("end",x),W.removeEventListener("inputsourceschange",c);for(let t=0;t<P.length;t++){let U0=A[t];if(U0===null)continue;A[t]=null,P[t].disconnect(U0)}v=null,g=null,M.reset();for(let t in O)delete O[t];J.setRenderTarget(z),E=null,N=null,G=null,W=null,_=null,m0.stop(),Z.isPresenting=!1,J.setPixelRatio(w),J.setSize(T.width,T.height,!1),Z.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(t){if(H=t,Z.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(t){if(K=t,Z.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return U||$},this.setReferenceSpace=function(t){U=t},this.getBaseLayer=function(){return N!==null?N:E},this.getBinding=function(){if(G===null&&L)G=new XRWebGLBinding(W,Q);return G},this.getFrame=function(){return q},this.getSession=function(){return W},this.setSession=async function(t){if(W=t,W!==null){if(z=J.getRenderTarget(),W.addEventListener("select",f),W.addEventListener("selectstart",f),W.addEventListener("selectend",f),W.addEventListener("squeeze",f),W.addEventListener("squeezestart",f),W.addEventListener("squeezeend",f),W.addEventListener("end",x),W.addEventListener("inputsourceschange",c),D.xrCompatible!==!0)await Q.makeXRCompatible();if(w=J.getPixelRatio(),J.getSize(T),!(L&&("createProjectionLayer"in XRWebGLBinding.prototype))){let q0={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:H};E=new XRWebGLLayer(W,Q,q0),W.updateRenderState({baseLayer:E}),J.setPixelRatio(1),J.setSize(E.framebufferWidth,E.framebufferHeight,!1),_=new h7(E.framebufferWidth,E.framebufferHeight,{format:V7,type:J9,colorSpace:J.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1})}else{let q0=null,A0=null,g0=null;if(D.depth)g0=D.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,q0=D.stencil?r8:a1,A0=D.stencil?q8:N8;let r={colorFormat:Q.RGBA8,depthFormat:g0,scaleFactor:H};G=this.getBinding(),N=G.createProjectionLayer(r),W.updateRenderState({layers:[N]}),J.setPixelRatio(1),J.setSize(N.textureWidth,N.textureHeight,!1),_=new h7(N.textureWidth,N.textureHeight,{format:V7,type:J9,depthTexture:new EJ(N.textureWidth,N.textureHeight,A0,void 0,void 0,void 0,void 0,void 0,void 0,q0),stencilBuffer:D.stencil,colorSpace:J.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(Y),U=null,$=await W.requestReferenceSpace(K),m0.setContext(W),m0.start(),Z.isPresenting=!0,Z.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(W!==null)return W.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function c(t){for(let U0=0;U0<t.removed.length;U0++){let q0=t.removed[U0],A0=A.indexOf(q0);if(A0>=0)A[A0]=null,P[A0].disconnect(q0)}for(let U0=0;U0<t.added.length;U0++){let q0=t.added[U0],A0=A.indexOf(q0);if(A0===-1){for(let r=0;r<P.length;r++)if(r>=A.length){A.push(q0),A0=r;break}else if(A[r]===null){A[r]=q0,A0=r;break}if(A0===-1)break}let g0=P[A0];if(g0)g0.connect(q0)}}let a=new p,n=new p;function W0(t,U0,q0){a.setFromMatrixPosition(U0.matrixWorld),n.setFromMatrixPosition(q0.matrixWorld);let A0=a.distanceTo(n),g0=U0.projectionMatrix.elements,r=q0.projectionMatrix.elements,L0=g0[14]/(g0[10]-1),C=g0[14]/(g0[10]+1),Q0=(g0[9]+1)/g0[5],X0=(g0[9]-1)/g0[5],J0=(g0[8]-1)/g0[0],Z0=(r[8]+1)/r[0],f0=L0*J0,R0=L0*Z0,j0=A0/(-J0+Z0),V6=j0*-J0;if(U0.matrixWorld.decompose(t.position,t.quaternion,t.scale),t.translateX(V6),t.translateZ(j0),t.matrixWorld.compose(t.position,t.quaternion,t.scale),t.matrixWorldInverse.copy(t.matrixWorld).invert(),g0[10]===-1)t.projectionMatrix.copy(U0.projectionMatrix),t.projectionMatrixInverse.copy(U0.projectionMatrixInverse);else{let S=L0+j0,b=C+j0,R=f0-V6,F=R0+(A0-V6),y=Q0*C/b*S,i=X0*C/b*S;t.projectionMatrix.makePerspective(R,F,y,i,S,b),t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}}function N0(t,U0){if(U0===null)t.matrixWorld.copy(t.matrix);else t.matrixWorld.multiplyMatrices(U0.matrixWorld,t.matrix);t.matrixWorldInverse.copy(t.matrixWorld).invert()}this.updateCamera=function(t){if(W===null)return;let{near:U0,far:q0}=t;if(M.texture!==null){if(M.depthNear>0)U0=M.depthNear;if(M.depthFar>0)q0=M.depthFar}if(I.near=V.near=h.near=U0,I.far=V.far=h.far=q0,v!==I.near||g!==I.far)W.updateRenderState({depthNear:I.near,depthFar:I.far}),v=I.near,g=I.far;I.layers.mask=t.layers.mask|6,h.layers.mask=I.layers.mask&3,V.layers.mask=I.layers.mask&5;let A0=t.parent,g0=I.cameras;N0(I,A0);for(let r=0;r<g0.length;r++)N0(g0[r],A0);if(g0.length===2)W0(I,h,V);else I.projectionMatrix.copy(h.projectionMatrix);C0(t,I,A0)};function C0(t,U0,q0){if(q0===null)t.matrix.copy(U0.matrixWorld);else t.matrix.copy(q0.matrixWorld),t.matrix.invert(),t.matrix.multiply(U0.matrixWorld);if(t.matrix.decompose(t.position,t.quaternion,t.scale),t.updateMatrixWorld(!0),t.projectionMatrix.copy(U0.projectionMatrix),t.projectionMatrixInverse.copy(U0.projectionMatrixInverse),t.isPerspectiveCamera)t.fov=g1*2*Math.atan(1/t.projectionMatrix.elements[5]),t.zoom=1}this.getCamera=function(){return I},this.getFoveation=function(){if(N===null&&E===null)return;return Y},this.setFoveation=function(t){if(Y=t,N!==null)N.fixedFoveation=t;if(E!==null&&E.fixedFoveation!==void 0)E.fixedFoveation=t},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(I)},this.getCameraTexture=function(t){return O[t]};let v0=null;function t0(t,U0){if(X=U0.getViewerPose(U||$),q=U0,X!==null){let q0=X.views;if(E!==null)J.setRenderTargetFramebuffer(_,E.framebuffer),J.setRenderTarget(_);let A0=!1;if(q0.length!==I.cameras.length)I.cameras.length=0,A0=!0;for(let C=0;C<q0.length;C++){let Q0=q0[C],X0=null;if(E!==null)X0=E.getViewport(Q0);else{let Z0=G.getViewSubImage(N,Q0);if(X0=Z0.viewport,C===0)J.setRenderTargetTextures(_,Z0.colorTexture,Z0.depthStencilTexture),J.setRenderTarget(_)}let J0=k[C];if(J0===void 0)J0=new g6,J0.layers.enable(C),J0.viewport=new L6,k[C]=J0;if(J0.matrix.fromArray(Q0.transform.matrix),J0.matrix.decompose(J0.position,J0.quaternion,J0.scale),J0.projectionMatrix.fromArray(Q0.projectionMatrix),J0.projectionMatrixInverse.copy(J0.projectionMatrix).invert(),J0.viewport.set(X0.x,X0.y,X0.width,X0.height),C===0)I.matrix.copy(J0.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale);if(A0===!0)I.cameras.push(J0)}let g0=W.enabledFeatures;if(g0&&g0.includes("depth-sensing")&&W.depthUsage=="gpu-optimized"&&L){G=Z.getBinding();let C=G.getDepthInformation(q0[0]);if(C&&C.isValid&&C.texture)M.init(C,W.renderState)}if(g0&&g0.includes("camera-access")&&L){J.state.unbindTexture(),G=Z.getBinding();for(let C=0;C<q0.length;C++){let Q0=q0[C].camera;if(Q0){let X0=O[Q0];if(!X0)X0=new NJ,O[Q0]=X0;let J0=G.getCameraImage(Q0);X0.sourceTexture=J0}}}}for(let q0=0;q0<P.length;q0++){let A0=A[q0],g0=P[q0];if(A0!==null&&g0!==void 0)g0.update(A0,U0,U||$)}if(v0)v0(t,U0);if(U0.detectedPlanes)Z.dispatchEvent({type:"planesdetected",data:U0});q=null}let m0=new N$;m0.setAnimationLoop(t0),this.setAnimationLoop=function(t){v0=t},this.dispose=function(){}}}var I9=new R7,TG=new H6;function AG(J,Q){function Z(O,D){if(O.matrixAutoUpdate===!0)O.updateMatrix();D.value.copy(O.matrix)}function W(O,D){if(D.color.getRGB(O.fogColor.value,NZ(J)),D.isFog)O.fogNear.value=D.near,O.fogFar.value=D.far;else if(D.isFogExp2)O.fogDensity.value=D.density}function H(O,D,z,_,P){if(D.isMeshBasicMaterial)$(O,D);else if(D.isMeshLambertMaterial)$(O,D);else if(D.isMeshToonMaterial)$(O,D),N(O,D);else if(D.isMeshPhongMaterial)$(O,D),G(O,D);else if(D.isMeshStandardMaterial){if($(O,D),E(O,D),D.isMeshPhysicalMaterial)q(O,D,P)}else if(D.isMeshMatcapMaterial)$(O,D),L(O,D);else if(D.isMeshDepthMaterial)$(O,D);else if(D.isMeshDistanceMaterial)$(O,D),M(O,D);else if(D.isMeshNormalMaterial)$(O,D);else if(D.isLineBasicMaterial){if(K(O,D),D.isLineDashedMaterial)Y(O,D)}else if(D.isPointsMaterial)U(O,D,z,_);else if(D.isSpriteMaterial)X(O,D);else if(D.isShadowMaterial)O.color.value.copy(D.color),O.opacity.value=D.opacity;else if(D.isShaderMaterial)D.uniformsNeedUpdate=!1}function $(O,D){if(O.opacity.value=D.opacity,D.color)O.diffuse.value.copy(D.color);if(D.emissive)O.emissive.value.copy(D.emissive).multiplyScalar(D.emissiveIntensity);if(D.map)O.map.value=D.map,Z(D.map,O.mapTransform);if(D.alphaMap)O.alphaMap.value=D.alphaMap,Z(D.alphaMap,O.alphaMapTransform);if(D.bumpMap){if(O.bumpMap.value=D.bumpMap,Z(D.bumpMap,O.bumpMapTransform),O.bumpScale.value=D.bumpScale,D.side===p6)O.bumpScale.value*=-1}if(D.normalMap){if(O.normalMap.value=D.normalMap,Z(D.normalMap,O.normalMapTransform),O.normalScale.value.copy(D.normalScale),D.side===p6)O.normalScale.value.negate()}if(D.displacementMap)O.displacementMap.value=D.displacementMap,Z(D.displacementMap,O.displacementMapTransform),O.displacementScale.value=D.displacementScale,O.displacementBias.value=D.displacementBias;if(D.emissiveMap)O.emissiveMap.value=D.emissiveMap,Z(D.emissiveMap,O.emissiveMapTransform);if(D.specularMap)O.specularMap.value=D.specularMap,Z(D.specularMap,O.specularMapTransform);if(D.alphaTest>0)O.alphaTest.value=D.alphaTest;let z=Q.get(D),_=z.envMap,P=z.envMapRotation;if(_){if(O.envMap.value=_,I9.copy(P),I9.x*=-1,I9.y*=-1,I9.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1)I9.y*=-1,I9.z*=-1;O.envMapRotation.value.setFromMatrix4(TG.makeRotationFromEuler(I9)),O.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,O.reflectivity.value=D.reflectivity,O.ior.value=D.ior,O.refractionRatio.value=D.refractionRatio}if(D.lightMap)O.lightMap.value=D.lightMap,O.lightMapIntensity.value=D.lightMapIntensity,Z(D.lightMap,O.lightMapTransform);if(D.aoMap)O.aoMap.value=D.aoMap,O.aoMapIntensity.value=D.aoMapIntensity,Z(D.aoMap,O.aoMapTransform)}function K(O,D){if(O.diffuse.value.copy(D.color),O.opacity.value=D.opacity,D.map)O.map.value=D.map,Z(D.map,O.mapTransform)}function Y(O,D){O.dashSize.value=D.dashSize,O.totalSize.value=D.dashSize+D.gapSize,O.scale.value=D.scale}function U(O,D,z,_){if(O.diffuse.value.copy(D.color),O.opacity.value=D.opacity,O.size.value=D.size*z,O.scale.value=_*0.5,D.map)O.map.value=D.map,Z(D.map,O.uvTransform);if(D.alphaMap)O.alphaMap.value=D.alphaMap,Z(D.alphaMap,O.alphaMapTransform);if(D.alphaTest>0)O.alphaTest.value=D.alphaTest}function X(O,D){if(O.diffuse.value.copy(D.color),O.opacity.value=D.opacity,O.rotation.value=D.rotation,D.map)O.map.value=D.map,Z(D.map,O.mapTransform);if(D.alphaMap)O.alphaMap.value=D.alphaMap,Z(D.alphaMap,O.alphaMapTransform);if(D.alphaTest>0)O.alphaTest.value=D.alphaTest}function G(O,D){O.specular.value.copy(D.specular),O.shininess.value=Math.max(D.shininess,0.0001)}function N(O,D){if(D.gradientMap)O.gradientMap.value=D.gradientMap}function E(O,D){if(O.metalness.value=D.metalness,D.metalnessMap)O.metalnessMap.value=D.metalnessMap,Z(D.metalnessMap,O.metalnessMapTransform);if(O.roughness.value=D.roughness,D.roughnessMap)O.roughnessMap.value=D.roughnessMap,Z(D.roughnessMap,O.roughnessMapTransform);if(D.envMap)O.envMapIntensity.value=D.envMapIntensity}function q(O,D,z){if(O.ior.value=D.ior,D.sheen>0){if(O.sheenColor.value.copy(D.sheenColor).multiplyScalar(D.sheen),O.sheenRoughness.value=D.sheenRoughness,D.sheenColorMap)O.sheenColorMap.value=D.sheenColorMap,Z(D.sheenColorMap,O.sheenColorMapTransform);if(D.sheenRoughnessMap)O.sheenRoughnessMap.value=D.sheenRoughnessMap,Z(D.sheenRoughnessMap,O.sheenRoughnessMapTransform)}if(D.clearcoat>0){if(O.clearcoat.value=D.clearcoat,O.clearcoatRoughness.value=D.clearcoatRoughness,D.clearcoatMap)O.clearcoatMap.value=D.clearcoatMap,Z(D.clearcoatMap,O.clearcoatMapTransform);if(D.clearcoatRoughnessMap)O.clearcoatRoughnessMap.value=D.clearcoatRoughnessMap,Z(D.clearcoatRoughnessMap,O.clearcoatRoughnessMapTransform);if(D.clearcoatNormalMap){if(O.clearcoatNormalMap.value=D.clearcoatNormalMap,Z(D.clearcoatNormalMap,O.clearcoatNormalMapTransform),O.clearcoatNormalScale.value.copy(D.clearcoatNormalScale),D.side===p6)O.clearcoatNormalScale.value.negate()}}if(D.dispersion>0)O.dispersion.value=D.dispersion;if(D.iridescence>0){if(O.iridescence.value=D.iridescence,O.iridescenceIOR.value=D.iridescenceIOR,O.iridescenceThicknessMinimum.value=D.iridescenceThicknessRange[0],O.iridescenceThicknessMaximum.value=D.iridescenceThicknessRange[1],D.iridescenceMap)O.iridescenceMap.value=D.iridescenceMap,Z(D.iridescenceMap,O.iridescenceMapTransform);if(D.iridescenceThicknessMap)O.iridescenceThicknessMap.value=D.iridescenceThicknessMap,Z(D.iridescenceThicknessMap,O.iridescenceThicknessMapTransform)}if(D.transmission>0){if(O.transmission.value=D.transmission,O.transmissionSamplerMap.value=z.texture,O.transmissionSamplerSize.value.set(z.width,z.height),D.transmissionMap)O.transmissionMap.value=D.transmissionMap,Z(D.transmissionMap,O.transmissionMapTransform);if(O.thickness.value=D.thickness,D.thicknessMap)O.thicknessMap.value=D.thicknessMap,Z(D.thicknessMap,O.thicknessMapTransform);O.attenuationDistance.value=D.attenuationDistance,O.attenuationColor.value.copy(D.attenuationColor)}if(D.anisotropy>0){if(O.anisotropyVector.value.set(D.anisotropy*Math.cos(D.anisotropyRotation),D.anisotropy*Math.sin(D.anisotropyRotation)),D.anisotropyMap)O.anisotropyMap.value=D.anisotropyMap,Z(D.anisotropyMap,O.anisotropyMapTransform)}if(O.specularIntensity.value=D.specularIntensity,O.specularColor.value.copy(D.specularColor),D.specularColorMap)O.specularColorMap.value=D.specularColorMap,Z(D.specularColorMap,O.specularColorMapTransform);if(D.specularIntensityMap)O.specularIntensityMap.value=D.specularIntensityMap,Z(D.specularIntensityMap,O.specularIntensityMapTransform)}function L(O,D){if(D.matcap)O.matcap.value=D.matcap}function M(O,D){let z=Q.get(D).light;O.referencePosition.value.setFromMatrixPosition(z.matrixWorld),O.nearDistance.value=z.shadow.camera.near,O.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:W,refreshMaterialUniforms:H}}function SG(J,Q,Z,W){let H={},$={},K=[],Y=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function U(z,_){let P=_.program;W.uniformBlockBinding(z,P)}function X(z,_){let P=H[z.id];if(P===void 0)L(z),P=G(z),H[z.id]=P,z.addEventListener("dispose",O);let A=_.program;W.updateUBOMapping(z,A);let T=Q.render.frame;if($[z.id]!==T)E(z),$[z.id]=T}function G(z){let _=N();z.__bindingPointIndex=_;let P=J.createBuffer(),A=z.__size,T=z.usage;return J.bindBuffer(J.UNIFORM_BUFFER,P),J.bufferData(J.UNIFORM_BUFFER,A,T),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,_,P),P}function N(){for(let z=0;z<Y;z++)if(K.indexOf(z)===-1)return K.push(z),z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function E(z){let _=H[z.id],P=z.uniforms,A=z.__cache;J.bindBuffer(J.UNIFORM_BUFFER,_);for(let T=0,w=P.length;T<w;T++){let h=Array.isArray(P[T])?P[T]:[P[T]];for(let V=0,k=h.length;V<k;V++){let I=h[V];if(q(I,T,V,A)===!0){let v=I.__offset,g=Array.isArray(I.value)?I.value:[I.value],f=0;for(let x=0;x<g.length;x++){let c=g[x],a=M(c);if(typeof c==="number"||typeof c==="boolean")I.__data[0]=c,J.bufferSubData(J.UNIFORM_BUFFER,v+f,I.__data);else if(c.isMatrix3)I.__data[0]=c.elements[0],I.__data[1]=c.elements[1],I.__data[2]=c.elements[2],I.__data[3]=0,I.__data[4]=c.elements[3],I.__data[5]=c.elements[4],I.__data[6]=c.elements[5],I.__data[7]=0,I.__data[8]=c.elements[6],I.__data[9]=c.elements[7],I.__data[10]=c.elements[8],I.__data[11]=0;else c.toArray(I.__data,f),f+=a.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,v,I.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function q(z,_,P,A){let T=z.value,w=_+"_"+P;if(A[w]===void 0){if(typeof T==="number"||typeof T==="boolean")A[w]=T;else A[w]=T.clone();return!0}else{let h=A[w];if(typeof T==="number"||typeof T==="boolean"){if(h!==T)return A[w]=T,!0}else if(h.equals(T)===!1)return h.copy(T),!0}return!1}function L(z){let _=z.uniforms,P=0,A=16;for(let w=0,h=_.length;w<h;w++){let V=Array.isArray(_[w])?_[w]:[_[w]];for(let k=0,I=V.length;k<I;k++){let v=V[k],g=Array.isArray(v.value)?v.value:[v.value];for(let f=0,x=g.length;f<x;f++){let c=g[f],a=M(c),n=P%A,W0=n%a.boundary,N0=n+W0;if(P+=W0,N0!==0&&A-N0<a.storage)P+=A-N0;v.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),v.__offset=P,P+=a.storage}}}let T=P%A;if(T>0)P+=A-T;return z.__size=P,z.__cache={},this}function M(z){let _={boundary:0,storage:0};if(typeof z==="number"||typeof z==="boolean")_.boundary=4,_.storage=4;else if(z.isVector2)_.boundary=8,_.storage=8;else if(z.isVector3||z.isColor)_.boundary=16,_.storage=12;else if(z.isVector4)_.boundary=16,_.storage=16;else if(z.isMatrix3)_.boundary=48,_.storage=48;else if(z.isMatrix4)_.boundary=64,_.storage=64;else if(z.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",z);return _}function O(z){let _=z.target;_.removeEventListener("dispose",O);let P=K.indexOf(_.__bindingPointIndex);K.splice(P,1),J.deleteBuffer(H[_.id]),delete H[_.id],delete $[_.id]}function D(){for(let z in H)J.deleteBuffer(H[z]);K=[],H={},$={}}return{bind:U,update:X,dispose:D}}class dZ{constructor(J={}){let{canvas:Q=hH(),context:Z=null,depth:W=!0,stencil:H=!1,alpha:$=!1,antialias:K=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:U=!1,powerPreference:X="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:N=!1}=J;this.isWebGLRenderer=!0;let E;if(Z!==null){if(typeof WebGLRenderingContext<"u"&&Z instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=Z.getContextAttributes().alpha}else E=$;let q=new Uint32Array(4),L=new Int32Array(4),M=null,O=null,D=[],z=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=y7,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,P=!1;this._outputColorSpace=wH;let A=0,T=0,w=null,h=-1,V=null,k=new L6,I=new L6,v=null,g=new r0(0),f=0,x=Q.width,c=Q.height,a=1,n=null,W0=null,N0=new L6(0,0,x,c),C0=new L6(0,0,x,c),v0=!1,t0=new W1,m0=!1,t=!1,U0=new H6,q0=new p,A0=new L6,g0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},r=!1;function L0(){return w===null?a:1}let C=Z;function Q0(B,l){return Q.getContext(B,l)}try{let B={alpha:!0,depth:W,stencil:H,antialias:K,premultipliedAlpha:Y,preserveDrawingBuffer:U,powerPreference:X,failIfMajorPerformanceCaveat:G};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${vW}`);if(Q.addEventListener("webglcontextlost",V0,!1),Q.addEventListener("webglcontextrestored",O0,!1),Q.addEventListener("webglcontextcreationerror",I0,!1),C===null){if(C=Q0("webgl2",B),C===null)if(Q0("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let X0,J0,Z0,f0,R0,j0,V6,S,b,R,F,y,i,u,m,G0,H0,z0,p0,$0,M0,y0,h0,B0;function o0(){if(X0=new iU(C),X0.init(),y0=new PG(C,X0),J0=new dU(C,X0,J,y0),Z0=new CG(C,X0),J0.reversedDepthBuffer&&N)Z0.buffers.depth.setReversed(!0);f0=new tU(C),R0=new EG,j0=new zG(C,X0,Z0,R0,J0,y0,f0),V6=new mU(_),S=new oU(_),b=new HY(C),h0=new pU(C,b),R=new aU(C,b,f0,h0),F=new J5(C,R,b,f0),p0=new eU(C,J0,j0),G0=new uU(R0),y=new GG(_,V6,S,X0,J0,h0,G0),i=new AG(_,R0),u=new qG,m=new LG(X0),z0=new gU(_,V6,S,Z0,F,E,Y),H0=new BG(_,F,J0),B0=new SG(C,f0,J0,Z0),$0=new lU(C,X0,f0),M0=new rU(C,X0,f0),f0.programs=y.programs,_.capabilities=J0,_.extensions=X0,_.properties=R0,_.renderLists=u,_.shadowMap=H0,_.state=Z0,_.info=f0}o0();let j=new _$(_,C);this.xr=j,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let B=X0.get("WEBGL_lose_context");if(B)B.loseContext()},this.forceContextRestore=function(){let B=X0.get("WEBGL_lose_context");if(B)B.restoreContext()},this.getPixelRatio=function(){return a},this.setPixelRatio=function(B){if(B===void 0)return;a=B,this.setSize(x,c,!1)},this.getSize=function(B){return B.set(x,c)},this.setSize=function(B,l,s=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(x=B,c=l,Q.width=Math.floor(B*a),Q.height=Math.floor(l*a),s===!0)Q.style.width=B+"px",Q.style.height=l+"px";this.setViewport(0,0,B,l)},this.getDrawingBufferSize=function(B){return B.set(x*a,c*a).floor()},this.setDrawingBufferSize=function(B,l,s){x=B,c=l,a=s,Q.width=Math.floor(B*s),Q.height=Math.floor(l*s),this.setViewport(0,0,B,l)},this.getCurrentViewport=function(B){return B.copy(k)},this.getViewport=function(B){return B.copy(N0)},this.setViewport=function(B,l,s,o){if(B.isVector4)N0.set(B.x,B.y,B.z,B.w);else N0.set(B,l,s,o);Z0.viewport(k.copy(N0).multiplyScalar(a).round())},this.getScissor=function(B){return B.copy(C0)},this.setScissor=function(B,l,s,o){if(B.isVector4)C0.set(B.x,B.y,B.z,B.w);else C0.set(B,l,s,o);Z0.scissor(I.copy(C0).multiplyScalar(a).round())},this.getScissorTest=function(){return v0},this.setScissorTest=function(B){Z0.setScissorTest(v0=B)},this.setOpaqueSort=function(B){n=B},this.setTransparentSort=function(B){W0=B},this.getClearColor=function(B){return B.copy(z0.getClearColor())},this.setClearColor=function(){z0.setClearColor(...arguments)},this.getClearAlpha=function(){return z0.getClearAlpha()},this.setClearAlpha=function(){z0.setClearAlpha(...arguments)},this.clear=function(B=!0,l=!0,s=!0){let o=0;if(B){let d=!1;if(w!==null){let Y0=w.texture.format;d=Y0===wQ||Y0===IQ||Y0===PQ}if(d){let Y0=w.texture.type,k0=Y0===J9||Y0===N8||Y0===i8||Y0===q8||Y0===CQ||Y0===zQ,T0=z0.getClearColor(),P0=z0.getClearAlpha(),l0=T0.r,u0=T0.g,x0=T0.b;if(k0)q[0]=l0,q[1]=u0,q[2]=x0,q[3]=P0,C.clearBufferuiv(C.COLOR,0,q);else L[0]=l0,L[1]=u0,L[2]=x0,L[3]=P0,C.clearBufferiv(C.COLOR,0,L)}else o|=C.COLOR_BUFFER_BIT}if(l)o|=C.DEPTH_BUFFER_BIT;if(s)o|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);C.clear(o)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",V0,!1),Q.removeEventListener("webglcontextrestored",O0,!1),Q.removeEventListener("webglcontextcreationerror",I0,!1),z0.dispose(),u.dispose(),m.dispose(),R0.dispose(),V6.dispose(),S.dispose(),F.dispose(),h0.dispose(),B0.dispose(),y.dispose(),j.dispose(),j.removeEventListener("sessionstart",O7),j.removeEventListener("sessionend",F7),q9.stop()};function V0(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function O0(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let B=f0.autoReset,l=H0.enabled,s=H0.autoUpdate,o=H0.needsUpdate,d=H0.type;o0(),f0.autoReset=B,H0.enabled=l,H0.autoUpdate=s,H0.needsUpdate=o,H0.type=d}function I0(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function K0(B){let l=B.target;l.removeEventListener("dispose",K0),e(l)}function e(B){S0(B),R0.remove(B)}function S0(B){let l=R0.get(B).programs;if(l!==void 0){if(l.forEach(function(s){y.releaseProgram(s)}),B.isShaderMaterial)y.releaseShaderCache(B)}}this.renderBufferDirect=function(B,l,s,o,d,Y0){if(l===null)l=g0;let k0=d.isMesh&&d.matrixWorld.determinant()<0,T0=DK(B,l,s,o,d);Z0.setMaterial(o,k0);let P0=s.index,l0=1;if(o.wireframe===!0){if(P0=R.getWireframeAttribute(s),P0===void 0)return;l0=2}let u0=s.drawRange,x0=s.attributes.position,e0=u0.start*l0,E6=(u0.start+u0.count)*l0;if(Y0!==null)e0=Math.max(e0,Y0.start*l0),E6=Math.min(E6,(Y0.start+Y0.count)*l0);if(P0!==null)e0=Math.max(e0,0),E6=Math.min(E6,P0.count);else if(x0!==void 0&&x0!==null)e0=Math.max(e0,0),E6=Math.min(E6,x0.count);let k6=E6-e0;if(k6<0||k6===1/0)return;h0.setup(d,o,T0,s,P0);let O6,q6=$0;if(P0!==null)O6=b.get(P0),q6=M0,q6.setIndex(O6);if(d.isMesh)if(o.wireframe===!0)Z0.setLineWidth(o.wireframeLinewidth*L0()),q6.setMode(C.LINES);else q6.setMode(C.TRIANGLES);else if(d.isLine){let b0=o.linewidth;if(b0===void 0)b0=1;if(Z0.setLineWidth(b0*L0()),d.isLineSegments)q6.setMode(C.LINES);else if(d.isLineLoop)q6.setMode(C.LINE_LOOP);else q6.setMode(C.LINE_STRIP)}else if(d.isPoints)q6.setMode(C.POINTS);else if(d.isSprite)q6.setMode(C.TRIANGLES);if(d.isBatchedMesh)if(d._multiDrawInstances!==null)K8("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),q6.renderMultiDrawInstances(d._multiDrawStarts,d._multiDrawCounts,d._multiDrawCount,d._multiDrawInstances);else if(!X0.get("WEBGL_multi_draw")){let{_multiDrawStarts:b0,_multiDrawCounts:R6,_multiDrawCount:Z6}=d,a6=P0?b.get(P0).bytesPerElement:1,c9=R0.get(o).currentProgram.getUniforms();for(let r6=0;r6<Z6;r6++)c9.setValue(C,"_gl_DrawID",r6),q6.render(b0[r6]/a6,R6[r6])}else q6.renderMultiDraw(d._multiDrawStarts,d._multiDrawCounts,d._multiDrawCount);else if(d.isInstancedMesh)q6.renderInstances(e0,k6,d.count);else if(s.isInstancedBufferGeometry){let b0=s._maxInstanceCount!==void 0?s._maxInstanceCount:1/0,R6=Math.min(s.instanceCount,b0);q6.renderInstances(e0,k6,R6)}else q6.render(e0,k6)};function c0(B,l,s){if(B.transparent===!0&&B.side===L7&&B.forceSinglePass===!1)B.side=p6,B.needsUpdate=!0,M1(B,l,s),B.side=Y8,B.needsUpdate=!0,M1(B,l,s),B.side=L7;else M1(B,l,s)}this.compile=function(B,l,s=null){if(s===null)s=B;if(O=m.get(s),O.init(l),z.push(O),s.traverseVisible(function(d){if(d.isLight&&d.layers.test(l.layers)){if(O.pushLight(d),d.castShadow)O.pushShadow(d)}}),B!==s)B.traverseVisible(function(d){if(d.isLight&&d.layers.test(l.layers)){if(O.pushLight(d),d.castShadow)O.pushShadow(d)}});O.setupLights();let o=new Set;return B.traverse(function(d){if(!(d.isMesh||d.isPoints||d.isLine||d.isSprite))return;let Y0=d.material;if(Y0)if(Array.isArray(Y0))for(let k0=0;k0<Y0.length;k0++){let T0=Y0[k0];c0(T0,s,d),o.add(T0)}else c0(Y0,s,d),o.add(Y0)}),O=z.pop(),o},this.compileAsync=function(B,l,s=null){let o=this.compile(B,l,s);return new Promise((d)=>{function Y0(){if(o.forEach(function(k0){if(R0.get(k0).currentProgram.isReady())o.delete(k0)}),o.size===0){d(B);return}setTimeout(Y0,10)}if(X0.get("KHR_parallel_shader_compile")!==null)Y0();else setTimeout(Y0,10)})};let N6=null;function G6(B){if(N6)N6(B)}function O7(){q9.stop()}function F7(){q9.start()}let q9=new N$;if(q9.setAnimationLoop(G6),typeof self<"u")q9.setContext(self);this.setAnimationLoop=function(B){N6=B,j.setAnimationLoop(B),B===null?q9.stop():q9.start()},j.addEventListener("sessionstart",O7),j.addEventListener("sessionend",F7),this.render=function(B,l){if(l!==void 0&&l.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(B.matrixWorldAutoUpdate===!0)B.updateMatrixWorld();if(l.parent===null&&l.matrixWorldAutoUpdate===!0)l.updateMatrixWorld();if(j.enabled===!0&&j.isPresenting===!0){if(j.cameraAutoUpdate===!0)j.updateCamera(l);l=j.getCamera()}if(B.isScene===!0)B.onBeforeRender(_,B,l,w);if(O=m.get(B,z.length),O.init(l),z.push(O),U0.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),t0.setFromProjectionMatrix(U0,KZ,l.reversedDepth),t=this.localClippingEnabled,m0=G0.init(this.clippingPlanes,t),M=u.get(B,D.length),M.init(),D.push(M),j.enabled===!0&&j.isPresenting===!0){let Y0=_.xr.getDepthSensingMesh();if(Y0!==null)uJ(Y0,l,-1/0,_.sortObjects)}if(uJ(B,l,0,_.sortObjects),M.finish(),_.sortObjects===!0)M.sort(n,W0);if(r=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,r)z0.addToRenderList(M,B);if(this.info.render.frame++,m0===!0)G0.beginShadows();let s=O.state.shadowsArray;if(H0.render(s,B,l),m0===!0)G0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:o,transmissive:d}=M;if(O.setupLights(),l.isArrayCamera){let Y0=l.cameras;if(d.length>0)for(let k0=0,T0=Y0.length;k0<T0;k0++){let P0=Y0[k0];XW(o,d,B,P0)}if(r)z0.render(B);for(let k0=0,T0=Y0.length;k0<T0;k0++){let P0=Y0[k0];YW(M,B,P0,P0.viewport)}}else{if(d.length>0)XW(o,d,B,l);if(r)z0.render(B);YW(M,B,l)}if(w!==null&&T===0)j0.updateMultisampleRenderTarget(w),j0.updateRenderTargetMipmap(w);if(B.isScene===!0)B.onAfterRender(_,B,l);if(h0.resetDefaultState(),h=-1,V=null,z.pop(),z.length>0){if(O=z[z.length-1],m0===!0)G0.setGlobalState(_.clippingPlanes,O.state.camera)}else O=null;if(D.pop(),D.length>0)M=D[D.length-1];else M=null};function uJ(B,l,s,o){if(B.visible===!1)return;if(B.layers.test(l.layers)){if(B.isGroup)s=B.renderOrder;else if(B.isLOD){if(B.autoUpdate===!0)B.update(l)}else if(B.isLight){if(O.pushLight(B),B.castShadow)O.pushShadow(B)}else if(B.isSprite){if(!B.frustumCulled||t0.intersectsSprite(B)){if(o)A0.setFromMatrixPosition(B.matrixWorld).applyMatrix4(U0);let k0=F.update(B),T0=B.material;if(T0.visible)M.push(B,k0,T0,s,A0.z,null)}}else if(B.isMesh||B.isLine||B.isPoints){if(!B.frustumCulled||t0.intersectsObject(B)){let k0=F.update(B),T0=B.material;if(o){if(B.boundingSphere!==void 0){if(B.boundingSphere===null)B.computeBoundingSphere();A0.copy(B.boundingSphere.center)}else{if(k0.boundingSphere===null)k0.computeBoundingSphere();A0.copy(k0.boundingSphere.center)}A0.applyMatrix4(B.matrixWorld).applyMatrix4(U0)}if(Array.isArray(T0)){let P0=k0.groups;for(let l0=0,u0=P0.length;l0<u0;l0++){let x0=P0[l0],e0=T0[x0.materialIndex];if(e0&&e0.visible)M.push(B,k0,e0,s,A0.z,x0)}}else if(T0.visible)M.push(B,k0,T0,s,A0.z,null)}}}let Y0=B.children;for(let k0=0,T0=Y0.length;k0<T0;k0++)uJ(Y0[k0],l,s,o)}function YW(B,l,s,o){let{opaque:d,transmissive:Y0,transparent:k0}=B;if(O.setupLightsView(s),m0===!0)G0.setGlobalState(_.clippingPlanes,s);if(o)Z0.viewport(k.copy(o));if(d.length>0)R1(d,l,s);if(Y0.length>0)R1(Y0,l,s);if(k0.length>0)R1(k0,l,s);Z0.buffers.depth.setTest(!0),Z0.buffers.depth.setMask(!0),Z0.buffers.color.setMask(!0),Z0.setPolygonOffset(!1)}function XW(B,l,s,o){if((s.isScene===!0?s.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[o.id]===void 0)O.state.transmissionRenderTarget[o.id]=new h7(1,1,{generateMipmaps:!0,type:X0.has("EXT_color_buffer_half_float")||X0.has("EXT_color_buffer_float")?a8:J9,minFilter:E8,samples:4,stencilBuffer:H,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Q6.workingColorSpace});let Y0=O.state.transmissionRenderTarget[o.id],k0=o.viewport||k;Y0.setSize(k0.z*_.transmissionResolutionScale,k0.w*_.transmissionResolutionScale);let T0=_.getRenderTarget(),P0=_.getActiveCubeFace(),l0=_.getActiveMipmapLevel();if(_.setRenderTarget(Y0),_.getClearColor(g),f=_.getClearAlpha(),f<1)_.setClearColor(16777215,0.5);if(_.clear(),r)z0.render(s);let u0=_.toneMapping;_.toneMapping=y7;let x0=o.viewport;if(o.viewport!==void 0)o.viewport=void 0;if(O.setupLightsView(o),m0===!0)G0.setGlobalState(_.clippingPlanes,o);if(R1(B,s,o),j0.updateMultisampleRenderTarget(Y0),j0.updateRenderTargetMipmap(Y0),X0.has("WEBGL_multisampled_render_to_texture")===!1){let e0=!1;for(let E6=0,k6=l.length;E6<k6;E6++){let O6=l[E6],q6=O6.object,b0=O6.geometry,R6=O6.material,Z6=O6.group;if(R6.side===L7&&q6.layers.test(o.layers)){let a6=R6.side;R6.side=p6,R6.needsUpdate=!0,UW(q6,s,o,b0,R6,Z6),R6.side=a6,R6.needsUpdate=!0,e0=!0}}if(e0===!0)j0.updateMultisampleRenderTarget(Y0),j0.updateRenderTargetMipmap(Y0)}if(_.setRenderTarget(T0,P0,l0),_.setClearColor(g,f),x0!==void 0)o.viewport=x0;_.toneMapping=u0}function R1(B,l,s){let o=l.isScene===!0?l.overrideMaterial:null;for(let d=0,Y0=B.length;d<Y0;d++){let k0=B[d],T0=k0.object,P0=k0.geometry,l0=k0.group,u0=k0.material;if(u0.allowOverride===!0&&o!==null)u0=o;if(T0.layers.test(s.layers))UW(T0,l,s,P0,u0,l0)}}function UW(B,l,s,o,d,Y0){if(B.onBeforeRender(_,l,s,o,d,Y0),B.modelViewMatrix.multiplyMatrices(s.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),d.onBeforeRender(_,l,s,o,B,Y0),d.transparent===!0&&d.side===L7&&d.forceSinglePass===!1)d.side=p6,d.needsUpdate=!0,_.renderBufferDirect(s,l,o,d,B,Y0),d.side=Y8,d.needsUpdate=!0,_.renderBufferDirect(s,l,o,d,B,Y0),d.side=L7;else _.renderBufferDirect(s,l,o,d,B,Y0);B.onAfterRender(_,l,s,o,d,Y0)}function M1(B,l,s){if(l.isScene!==!0)l=g0;let o=R0.get(B),d=O.state.lights,Y0=O.state.shadowsArray,k0=d.state.version,T0=y.getParameters(B,d.state,Y0,l,s),P0=y.getProgramCacheKey(T0),l0=o.programs;if(o.environment=B.isMeshStandardMaterial?l.environment:null,o.fog=l.fog,o.envMap=(B.isMeshStandardMaterial?S:V6).get(B.envMap||o.environment),o.envMapRotation=o.environment!==null&&B.envMap===null?l.environmentRotation:B.envMapRotation,l0===void 0)B.addEventListener("dispose",K0),l0=new Map,o.programs=l0;let u0=l0.get(P0);if(u0!==void 0){if(o.currentProgram===u0&&o.lightsStateVersion===k0)return EW(B,T0),u0}else T0.uniforms=y.getUniforms(B),B.onBeforeCompile(T0,_),u0=y.acquireProgram(T0,P0),l0.set(P0,u0),o.uniforms=T0.uniforms;let x0=o.uniforms;if(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)x0.clippingPlanes=G0.uniform;if(EW(B,T0),o.needsLights=FK(B),o.lightsStateVersion=k0,o.needsLights)x0.ambientLightColor.value=d.state.ambient,x0.lightProbe.value=d.state.probe,x0.directionalLights.value=d.state.directional,x0.directionalLightShadows.value=d.state.directionalShadow,x0.spotLights.value=d.state.spot,x0.spotLightShadows.value=d.state.spotShadow,x0.rectAreaLights.value=d.state.rectArea,x0.ltc_1.value=d.state.rectAreaLTC1,x0.ltc_2.value=d.state.rectAreaLTC2,x0.pointLights.value=d.state.point,x0.pointLightShadows.value=d.state.pointShadow,x0.hemisphereLights.value=d.state.hemi,x0.directionalShadowMap.value=d.state.directionalShadowMap,x0.directionalShadowMatrix.value=d.state.directionalShadowMatrix,x0.spotShadowMap.value=d.state.spotShadowMap,x0.spotLightMatrix.value=d.state.spotLightMatrix,x0.spotLightMap.value=d.state.spotLightMap,x0.pointShadowMap.value=d.state.pointShadowMap,x0.pointShadowMatrix.value=d.state.pointShadowMatrix;return o.currentProgram=u0,o.uniformsList=null,u0}function GW(B){if(B.uniformsList===null){let l=B.currentProgram.getUniforms();B.uniformsList=K1.seqWithValue(l.seq,B.uniforms)}return B.uniformsList}function EW(B,l){let s=R0.get(B);s.outputColorSpace=l.outputColorSpace,s.batching=l.batching,s.batchingColor=l.batchingColor,s.instancing=l.instancing,s.instancingColor=l.instancingColor,s.instancingMorph=l.instancingMorph,s.skinning=l.skinning,s.morphTargets=l.morphTargets,s.morphNormals=l.morphNormals,s.morphColors=l.morphColors,s.morphTargetsCount=l.morphTargetsCount,s.numClippingPlanes=l.numClippingPlanes,s.numIntersection=l.numClipIntersection,s.vertexAlphas=l.vertexAlphas,s.vertexTangents=l.vertexTangents,s.toneMapping=l.toneMapping}function DK(B,l,s,o,d){if(l.isScene!==!0)l=g0;j0.resetTextureUnits();let Y0=l.fog,k0=o.isMeshStandardMaterial?l.environment:null,T0=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:t8,P0=(o.isMeshStandardMaterial?S:V6).get(o.envMap||k0),l0=o.vertexColors===!0&&!!s.attributes.color&&s.attributes.color.itemSize===4,u0=!!s.attributes.tangent&&(!!o.normalMap||o.anisotropy>0),x0=!!s.morphAttributes.position,e0=!!s.morphAttributes.normal,E6=!!s.morphAttributes.color,k6=y7;if(o.toneMapped){if(w===null||w.isXRRenderTarget===!0)k6=_.toneMapping}let O6=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,q6=O6!==void 0?O6.length:0,b0=R0.get(o),R6=O.state.lights;if(m0===!0){if(t===!0||B!==V){let b6=B===V&&o.id===h;G0.setState(o,B,b6)}}let Z6=!1;if(o.version===b0.__version){if(b0.needsLights&&b0.lightsStateVersion!==R6.state.version)Z6=!0;else if(b0.outputColorSpace!==T0)Z6=!0;else if(d.isBatchedMesh&&b0.batching===!1)Z6=!0;else if(!d.isBatchedMesh&&b0.batching===!0)Z6=!0;else if(d.isBatchedMesh&&b0.batchingColor===!0&&d.colorTexture===null)Z6=!0;else if(d.isBatchedMesh&&b0.batchingColor===!1&&d.colorTexture!==null)Z6=!0;else if(d.isInstancedMesh&&b0.instancing===!1)Z6=!0;else if(!d.isInstancedMesh&&b0.instancing===!0)Z6=!0;else if(d.isSkinnedMesh&&b0.skinning===!1)Z6=!0;else if(!d.isSkinnedMesh&&b0.skinning===!0)Z6=!0;else if(d.isInstancedMesh&&b0.instancingColor===!0&&d.instanceColor===null)Z6=!0;else if(d.isInstancedMesh&&b0.instancingColor===!1&&d.instanceColor!==null)Z6=!0;else if(d.isInstancedMesh&&b0.instancingMorph===!0&&d.morphTexture===null)Z6=!0;else if(d.isInstancedMesh&&b0.instancingMorph===!1&&d.morphTexture!==null)Z6=!0;else if(b0.envMap!==P0)Z6=!0;else if(o.fog===!0&&b0.fog!==Y0)Z6=!0;else if(b0.numClippingPlanes!==void 0&&(b0.numClippingPlanes!==G0.numPlanes||b0.numIntersection!==G0.numIntersection))Z6=!0;else if(b0.vertexAlphas!==l0)Z6=!0;else if(b0.vertexTangents!==u0)Z6=!0;else if(b0.morphTargets!==x0)Z6=!0;else if(b0.morphNormals!==e0)Z6=!0;else if(b0.morphColors!==E6)Z6=!0;else if(b0.toneMapping!==k6)Z6=!0;else if(b0.morphTargetsCount!==q6)Z6=!0}else Z6=!0,b0.__version=o.version;let a6=b0.currentProgram;if(Z6===!0)a6=M1(o,l,d);let c9=!1,r6=!1,y8=!1,M6=a6.getUniforms(),W7=b0.uniforms;if(Z0.useProgram(a6.program))c9=!0,r6=!0,y8=!0;if(o.id!==h)h=o.id,r6=!0;if(c9||V!==B){if(Z0.buffers.depth.getReversed()&&B.reversedDepth!==!0)B._reversedDepth=!0,B.updateProjectionMatrix();M6.setValue(C,"projectionMatrix",B.projectionMatrix),M6.setValue(C,"viewMatrix",B.matrixWorldInverse);let u6=M6.map.cameraPosition;if(u6!==void 0)u6.setValue(C,q0.setFromMatrixPosition(B.matrixWorld));if(J0.logarithmicDepthBuffer)M6.setValue(C,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2));if(o.isMeshPhongMaterial||o.isMeshToonMaterial||o.isMeshLambertMaterial||o.isMeshBasicMaterial||o.isMeshStandardMaterial||o.isShaderMaterial)M6.setValue(C,"isOrthographic",B.isOrthographicCamera===!0);if(V!==B)V=B,r6=!0,y8=!0}if(d.isSkinnedMesh){M6.setOptional(C,d,"bindMatrix"),M6.setOptional(C,d,"bindMatrixInverse");let b6=d.skeleton;if(b6){if(b6.boneTexture===null)b6.computeBoneTexture();M6.setValue(C,"boneTexture",b6.boneTexture,j0)}}if(d.isBatchedMesh){if(M6.setOptional(C,d,"batchingTexture"),M6.setValue(C,"batchingTexture",d._matricesTexture,j0),M6.setOptional(C,d,"batchingIdTexture"),M6.setValue(C,"batchingIdTexture",d._indirectTexture,j0),M6.setOptional(C,d,"batchingColorTexture"),d._colorsTexture!==null)M6.setValue(C,"batchingColorTexture",d._colorsTexture,j0)}let H7=s.morphAttributes;if(H7.position!==void 0||H7.normal!==void 0||H7.color!==void 0)p0.update(d,s,a6);if(r6||b0.receiveShadow!==d.receiveShadow)b0.receiveShadow=d.receiveShadow,M6.setValue(C,"receiveShadow",d.receiveShadow);if(o.isMeshGouraudMaterial&&o.envMap!==null)W7.envMap.value=P0,W7.flipEnvMap.value=P0.isCubeTexture&&P0.isRenderTargetTexture===!1?-1:1;if(o.isMeshStandardMaterial&&o.envMap===null&&l.environment!==null)W7.envMapIntensity.value=l.environmentIntensity;if(r6){if(M6.setValue(C,"toneMappingExposure",_.toneMappingExposure),b0.needsLights)OK(W7,y8);if(Y0&&o.fog===!0)i.refreshFogUniforms(W7,Y0);i.refreshMaterialUniforms(W7,o,a,c,O.state.transmissionRenderTarget[B.id]),K1.upload(C,GW(b0),W7,j0)}if(o.isShaderMaterial&&o.uniformsNeedUpdate===!0)K1.upload(C,GW(b0),W7,j0),o.uniformsNeedUpdate=!1;if(o.isSpriteMaterial)M6.setValue(C,"center",d.center);if(M6.setValue(C,"modelViewMatrix",d.modelViewMatrix),M6.setValue(C,"normalMatrix",d.normalMatrix),M6.setValue(C,"modelMatrix",d.matrixWorld),o.isShaderMaterial||o.isRawShaderMaterial){let b6=o.uniformsGroups;for(let u6=0,mJ=b6.length;u6<mJ;u6++){let D9=b6[u6];B0.update(D9,a6),B0.bind(D9,a6)}}return a6}function OK(B,l){B.ambientLightColor.needsUpdate=l,B.lightProbe.needsUpdate=l,B.directionalLights.needsUpdate=l,B.directionalLightShadows.needsUpdate=l,B.pointLights.needsUpdate=l,B.pointLightShadows.needsUpdate=l,B.spotLights.needsUpdate=l,B.spotLightShadows.needsUpdate=l,B.rectAreaLights.needsUpdate=l,B.hemisphereLights.needsUpdate=l}function FK(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(B,l,s){let o=R0.get(B);if(o.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,o.__autoAllocateDepthBuffer===!1)o.__useRenderToTexture=!1;R0.get(B.texture).__webglTexture=l,R0.get(B.depthTexture).__webglTexture=o.__autoAllocateDepthBuffer?void 0:s,o.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,l){let s=R0.get(B);s.__webglFramebuffer=l,s.__useDefaultFramebuffer=l===void 0};let RK=C.createFramebuffer();this.setRenderTarget=function(B,l=0,s=0){w=B,A=l,T=s;let o=!0,d=null,Y0=!1,k0=!1;if(B){let P0=R0.get(B);if(P0.__useDefaultFramebuffer!==void 0)Z0.bindFramebuffer(C.FRAMEBUFFER,null),o=!1;else if(P0.__webglFramebuffer===void 0)j0.setupRenderTarget(B);else if(P0.__hasExternalTextures)j0.rebindTextures(B,R0.get(B.texture).__webglTexture,R0.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let x0=B.depthTexture;if(P0.__boundDepthTexture!==x0){if(x0!==null&&R0.has(x0)&&(B.width!==x0.image.width||B.height!==x0.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");j0.setupDepthRenderbuffer(B)}}let l0=B.texture;if(l0.isData3DTexture||l0.isDataArrayTexture||l0.isCompressedArrayTexture)k0=!0;let u0=R0.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget){if(Array.isArray(u0[l]))d=u0[l][s];else d=u0[l];Y0=!0}else if(B.samples>0&&j0.useMultisampledRTT(B)===!1)d=R0.get(B).__webglMultisampledFramebuffer;else if(Array.isArray(u0))d=u0[s];else d=u0;k.copy(B.viewport),I.copy(B.scissor),v=B.scissorTest}else k.copy(N0).multiplyScalar(a).floor(),I.copy(C0).multiplyScalar(a).floor(),v=v0;if(s!==0)d=RK;if(Z0.bindFramebuffer(C.FRAMEBUFFER,d)&&o)Z0.drawBuffers(B,d);if(Z0.viewport(k),Z0.scissor(I),Z0.setScissorTest(v),Y0){let P0=R0.get(B.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+l,P0.__webglTexture,s)}else if(k0){let P0=l;for(let l0=0;l0<B.textures.length;l0++){let u0=R0.get(B.textures[l0]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+l0,u0.__webglTexture,s,P0)}}else if(B!==null&&s!==0){let P0=R0.get(B.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,P0.__webglTexture,s)}h=-1},this.readRenderTargetPixels=function(B,l,s,o,d,Y0,k0,T0=0){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let P0=R0.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&k0!==void 0)P0=P0[k0];if(P0){Z0.bindFramebuffer(C.FRAMEBUFFER,P0);try{let l0=B.textures[T0],u0=l0.format,x0=l0.type;if(!J0.textureFormatReadable(u0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J0.textureTypeReadable(x0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(l>=0&&l<=B.width-o&&(s>=0&&s<=B.height-d)){if(B.textures.length>1)C.readBuffer(C.COLOR_ATTACHMENT0+T0);C.readPixels(l,s,o,d,y0.convert(u0),y0.convert(x0),Y0)}}finally{let l0=w!==null?R0.get(w).__webglFramebuffer:null;Z0.bindFramebuffer(C.FRAMEBUFFER,l0)}}},this.readRenderTargetPixelsAsync=async function(B,l,s,o,d,Y0,k0,T0=0){if(!(B&&B.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let P0=R0.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&k0!==void 0)P0=P0[k0];if(P0)if(l>=0&&l<=B.width-o&&(s>=0&&s<=B.height-d)){Z0.bindFramebuffer(C.FRAMEBUFFER,P0);let l0=B.textures[T0],u0=l0.format,x0=l0.type;if(!J0.textureFormatReadable(u0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J0.textureTypeReadable(x0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let e0=C.createBuffer();if(C.bindBuffer(C.PIXEL_PACK_BUFFER,e0),C.bufferData(C.PIXEL_PACK_BUFFER,Y0.byteLength,C.STREAM_READ),B.textures.length>1)C.readBuffer(C.COLOR_ATTACHMENT0+T0);C.readPixels(l,s,o,d,y0.convert(u0),y0.convert(x0),0);let E6=w!==null?R0.get(w).__webglFramebuffer:null;Z0.bindFramebuffer(C.FRAMEBUFFER,E6);let k6=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await xH(C,k6,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,e0),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Y0),C.deleteBuffer(e0),C.deleteSync(k6),Y0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,l=null,s=0){let o=Math.pow(2,-s),d=Math.floor(B.image.width*o),Y0=Math.floor(B.image.height*o),k0=l!==null?l.x:0,T0=l!==null?l.y:0;j0.setTexture2D(B,0),C.copyTexSubImage2D(C.TEXTURE_2D,s,0,0,k0,T0,d,Y0),Z0.unbindTexture()};let MK=C.createFramebuffer(),LK=C.createFramebuffer();if(this.copyTextureToTexture=function(B,l,s=null,o=null,d=0,Y0=null){if(Y0===null)if(d!==0)K8("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Y0=d,d=0;else Y0=0;let k0,T0,P0,l0,u0,x0,e0,E6,k6,O6=B.isCompressedTexture?B.mipmaps[Y0]:B.image;if(s!==null)k0=s.max.x-s.min.x,T0=s.max.y-s.min.y,P0=s.isBox3?s.max.z-s.min.z:1,l0=s.min.x,u0=s.min.y,x0=s.isBox3?s.min.z:0;else{let H7=Math.pow(2,-d);if(k0=Math.floor(O6.width*H7),T0=Math.floor(O6.height*H7),B.isDataArrayTexture)P0=O6.depth;else if(B.isData3DTexture)P0=Math.floor(O6.depth*H7);else P0=1;l0=0,u0=0,x0=0}if(o!==null)e0=o.x,E6=o.y,k6=o.z;else e0=0,E6=0,k6=0;let q6=y0.convert(l.format),b0=y0.convert(l.type),R6;if(l.isData3DTexture)j0.setTexture3D(l,0),R6=C.TEXTURE_3D;else if(l.isDataArrayTexture||l.isCompressedArrayTexture)j0.setTexture2DArray(l,0),R6=C.TEXTURE_2D_ARRAY;else j0.setTexture2D(l,0),R6=C.TEXTURE_2D;C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,l.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,l.unpackAlignment);let Z6=C.getParameter(C.UNPACK_ROW_LENGTH),a6=C.getParameter(C.UNPACK_IMAGE_HEIGHT),c9=C.getParameter(C.UNPACK_SKIP_PIXELS),r6=C.getParameter(C.UNPACK_SKIP_ROWS),y8=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,O6.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,O6.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,l0),C.pixelStorei(C.UNPACK_SKIP_ROWS,u0),C.pixelStorei(C.UNPACK_SKIP_IMAGES,x0);let M6=B.isDataArrayTexture||B.isData3DTexture,W7=l.isDataArrayTexture||l.isData3DTexture;if(B.isDepthTexture){let H7=R0.get(B),b6=R0.get(l),u6=R0.get(H7.__renderTarget),mJ=R0.get(b6.__renderTarget);Z0.bindFramebuffer(C.READ_FRAMEBUFFER,u6.__webglFramebuffer),Z0.bindFramebuffer(C.DRAW_FRAMEBUFFER,mJ.__webglFramebuffer);for(let D9=0;D9<P0;D9++){if(M6)C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,R0.get(B).__webglTexture,d,x0+D9),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,R0.get(l).__webglTexture,Y0,k6+D9);C.blitFramebuffer(l0,u0,k0,T0,e0,E6,k0,T0,C.DEPTH_BUFFER_BIT,C.NEAREST)}Z0.bindFramebuffer(C.READ_FRAMEBUFFER,null),Z0.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(d!==0||B.isRenderTargetTexture||R0.has(B)){let H7=R0.get(B),b6=R0.get(l);Z0.bindFramebuffer(C.READ_FRAMEBUFFER,MK),Z0.bindFramebuffer(C.DRAW_FRAMEBUFFER,LK);for(let u6=0;u6<P0;u6++){if(M6)C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,H7.__webglTexture,d,x0+u6);else C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,H7.__webglTexture,d);if(W7)C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,b6.__webglTexture,Y0,k6+u6);else C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,b6.__webglTexture,Y0);if(d!==0)C.blitFramebuffer(l0,u0,k0,T0,e0,E6,k0,T0,C.COLOR_BUFFER_BIT,C.NEAREST);else if(W7)C.copyTexSubImage3D(R6,Y0,e0,E6,k6+u6,l0,u0,k0,T0);else C.copyTexSubImage2D(R6,Y0,e0,E6,l0,u0,k0,T0)}Z0.bindFramebuffer(C.READ_FRAMEBUFFER,null),Z0.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(W7)if(B.isDataTexture||B.isData3DTexture)C.texSubImage3D(R6,Y0,e0,E6,k6,k0,T0,P0,q6,b0,O6.data);else if(l.isCompressedArrayTexture)C.compressedTexSubImage3D(R6,Y0,e0,E6,k6,k0,T0,P0,q6,O6.data);else C.texSubImage3D(R6,Y0,e0,E6,k6,k0,T0,P0,q6,b0,O6);else if(B.isDataTexture)C.texSubImage2D(C.TEXTURE_2D,Y0,e0,E6,k0,T0,q6,b0,O6.data);else if(B.isCompressedTexture)C.compressedTexSubImage2D(C.TEXTURE_2D,Y0,e0,E6,O6.width,O6.height,q6,O6.data);else C.texSubImage2D(C.TEXTURE_2D,Y0,e0,E6,k0,T0,q6,b0,O6);if(C.pixelStorei(C.UNPACK_ROW_LENGTH,Z6),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,a6),C.pixelStorei(C.UNPACK_SKIP_PIXELS,c9),C.pixelStorei(C.UNPACK_SKIP_ROWS,r6),C.pixelStorei(C.UNPACK_SKIP_IMAGES,y8),Y0===0&&l.generateMipmaps)C.generateMipmap(R6);Z0.unbindTexture()},this.initRenderTarget=function(B){if(R0.get(B).__webglFramebuffer===void 0)j0.setupRenderTarget(B)},this.initTexture=function(B){if(B.isCubeTexture)j0.setTextureCube(B,0);else if(B.isData3DTexture)j0.setTexture3D(B,0);else if(B.isDataArrayTexture||B.isCompressedArrayTexture)j0.setTexture2DArray(B,0);else j0.setTexture2D(B,0);Z0.unbindTexture()},this.resetState=function(){A=0,T=0,w=null,Z0.reset(),h0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return KZ}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=Q6._getDrawingBufferColorSpace(J),Q.unpackColorSpace=Q6._getUnpackColorSpace()}}var $6=(J,Q=0,Z=1)=>Math.max(Q,Math.min(Z,J)),l6=(J,Q,Z)=>J+(Q-J)*Z,A9=2*Math.PI,S9=(J)=>J.map(([Q,Z])=>[Math.round($6(Q)*1000)/1000,Math.round($6(Z)*1000)/1000]);function jG(J){let Q=2166136261;for(let Z of J)Q^=Z.charCodeAt(0),Q=Math.imul(Q,16777619);return(Q>>>0).toString(36)}function CJ(J){let Q=J;return()=>(Q=Q*1664525+1013904223>>>0)/4294967296}function H9(J=Date.now()){return new Date(J+28800000).toISOString().slice(0,10)}var _J=(J,Q,Z,W)=>Array.from({length:21},(H,$)=>{let K=A9*($/20-0.5);return[J-Z*Math.sin(K)+0.043*K/Math.PI,Q+W*Math.cos(K)]}),vG=[[0.01,0.12],[0.06,0.21],[0.2,0.97],[0.26,0.88],[0.4,0.14],..._J(0.565,0.355,0.111,0.26),[0.735,0.19],[0.845,0.43],[0.975,0.145],[0.99,0.14]],fG=[[0.01,0.14],[0.1,0.42],[0.22,0.94],[0.278,0.97],[0.36,0.1],[0.445,0.14],[0.58,0.51],[0.65,0.48],[0.77,0.15],[0.815,0.085],[0.91,0.27],[0.99,0.19]],yG=[[0.01,0.13],[0.055,0.15],[0.175,0.83],[0.235,0.87],[0.35,0.38],[0.49,0.08],[0.585,0.15],[0.69,0.5],[0.75,0.38],[0.845,0.105],[0.99,0.225]],hG=[[0.015,0.24],[0.075,0.42],[0.18,0.91],[0.29,0.14],..._J(0.429,0.348,0.085,0.207),[0.56,0.101],..._J(0.706,0.26,0.083,0.17),[0.835,0.114],[0.93,0.27],[0.985,0.22]],xG=[[0.015,0.15],[0.17,0.67],[0.24,0.71],[0.39,0.16],[0.47,0.14],[0.58,0.405],[0.66,0.36],[0.76,0.155],[0.84,0.148],[0.92,0.272],[0.99,0.25]],bG=[[0.01,0.135],[0.135,0.9],[0.22,0.92],[0.285,0.19],[0.4,0.065],[0.53,0.49],[0.63,0.48],[0.695,0.1],[0.78,0.18],[0.84,0.36],[0.99,0.125]],gG=[[0.01,0.145],[0.088,0.28],[0.23,0.875],[0.31,0.85],[0.465,0.12],..._J(0.65,0.31,0.13,0.22),[0.88,0.135],[0.99,0.26]],pG=[[0.015,0.21],[0.054,0.18],[0.2,0.83],[0.235,0.945],[0.28,0.935],[0.31,0.38],[0.43,0.14],[0.55,0.48],[0.6,0.62],[0.67,0.56],[0.755,0.05],[0.83,0.16],[0.965,0.33],[0.99,0.32]],uZ=[[0.01,0.156],[0.083,0.228],[0.199,0.941],[0.259,0.917],[0.382,0.187],[0.477,0.111]];for(let J=0;J<=31;J++){let Q=J/31*A9;uZ.push([0.544+0.078*Math.sin(Q),0.312-0.203*Math.cos(Q)])}uZ.push([0.66,0.166],[0.772,0.471],[0.899,0.19],[0.988,0.164]);var $9=[["island","海岛过山车","原版路线，坐上第一排，看看车厢怎样翻过回环。","island",uZ],["sky","云海大回环","翻过山峰，沿着湖面倒看一次天空。","alpine",vG],["amber","橘子海快线","落日前的最后一班车，记得看海。","sunset",fG],["star","星夜双环","两次翻转之后，整座山谷都亮了起来。","night",hG],["moss","薄荷森林","一段温柔的起伏，适合第一次坐车。","forest",xG],["blue","冰川来信","从积雪的山脊一路滑到冰湖边。","snow",yG],["sand","赤岩峡谷","钻进峡谷，再沿山脊冲上傍晚的云层。","desert",bG],["sea","海风邮局","单环航线。把一张车票寄给远方的朋友。","coast",gG],["plum","樱色山岚","冲过第二座山，赶在晚霞消失前到站。","bloom",pG]].map(([J,Q,Z,W,H],$)=>({id:J,name:Q,author:"Silent Star",official:!0,desc:Z,theme:W,points:S9(H),rides:0,stars:0,week:0,order:-$})),lG=new Set($9.map((J)=>J.theme)),dG=(J)=>2.65+23*J;function uG(J){return Array.isArray(J)&&J.length>=5&&J.length<=144&&J.every((Q)=>Array.isArray(Q)&&Q.length===2&&Q.every((Z)=>Number.isFinite(Z)&&Z>=0&&Z<=1))}function mG(J){let Q=0,Z=null;for(let W=1;W<J.length;W++){let H=J[W][0]-J[W-1][0];if(H<0&&Z===null)Z=J[W-1][0];if(H>=0&&Z!==null){if(Z-J[W-1][0]>0.054)Q++;Z=null}}return Q}class z$ extends qJ{constructor(J){super(J,!1,"centripetal");let Q=J.length-1;this.coefficients=new Float64Array(Q*9);let Z=new p,W=new p;for(let H=0;H<Q;H++){super.getPoint((H+0.3333333333333333)/Q,Z),super.getPoint((H+0.6666666666666666)/Q,W);for(let $=0;$<3;$++){let K=J[H].getComponent($),Y=Z.getComponent($)-K,U=W.getComponent($)-K,X=J[H+1].getComponent($)-K,G=H*9+$;this.coefficients[G]=9*Y-4.5*U+X,this.coefficients[G+3]=-22.5*Y+18*U-4.5*X,this.coefficients[G+6]=13.5*(Y-U)+4.5*X}}}getPoint(J,Q=new p){let Z=J*(this.points.length-1),W=Math.floor(Z),H=Z-W,$=this.points[W],K=this.coefficients,Y=W*9;if(!H)return Q.copy($);return Q.set($.x+H*(K[Y]+H*(K[Y+3]+H*K[Y+6])),$.y+H*(K[Y+1]+H*(K[Y+4]+H*K[Y+7])),$.z+H*(K[Y+2]+H*(K[Y+5]+H*K[Y+8])))}}var K9=1400;function zJ(J){if(!uG(J))throw Error("轨道点必须在画板内，数量为 5 至 144 个");let Q=S9(J),Z=Q.map(([x,c],a)=>new p((x-0.5)*68,dG(c),18*(a/(Q.length-1)-0.5)+4.86*Math.sin(x*A9))),W=new z$(Z),H=1500,$=new Float64Array(H+1),K=W.getPoint(0),Y=new p;for(let x=1;x<=H;x++)W.getPoint(x/H,Y),$[x]=$[x-1]+Y.distanceTo(K),K.copy(Y);let U=$[H],X=Math.min(K9,Math.ceil(U*5)),G=0,N=0,E=1,q=Array.from({length:X+1},(x,c)=>{let a=c/X*U;while(E<H&&$[E]<a)E++;let n=$[E-1],W0=$[E]-n,N0=(E-1+(W0>0?(a-n)/W0:0))/H,C0=W.getPoint(N0);W.getPoint(Math.max(0,N0-0.0001),Y);let v0=W.getPoint(Math.min(1,N0+0.0001)).sub(Y).normalize(),t0=new p(-v0.y,v0.x,0);if(t0.lengthSq()<0.0001)t0.set(0,1,0);t0.normalize();let m0=v0.clone().cross(t0).normalize();if(G=Math.max(G,C0.y),!N&&c>=2&&c<X&&C0.y>Z[0].y+1.5&&v0.y<0)N=c/X*U;return{point:C0,dir:v0,up:t0,side:m0}});N=N||Math.min(U*0.175,9);let L=(x)=>$6(x/U)*X,M=(x,c)=>{let a=L(x),n=Math.floor(a);return q[n][c].clone().lerp(q[Math.min(n+1,X)][c],a-n)},O=(x)=>({point:M(x,"point"),dir:M(x,"dir").normalize(),up:M(x,"up").normalize(),side:M(x,"side").normalize()}),D=0.008333333333333333,z=[],_=0,P=5,A=0,T=-1,w="timeout",h=0;for(let x=0;x<5400;x++){let c=L(_),a=Math.floor(c),n=q[a],W0=q[Math.min(a+1,X)],N0=l6(n.dir.y,W0.dir.y,c-a),C0=l6(n.point.y,W0.point.y,c-a);if(A=Math.max(A,P),h=Math.max(h,_),z.push({s:_,v:P,h:C0}),_>=U){w="finish";break}if(P<-0.16&&T<0)T=x;if(T>=0&&(_<=0||x-T>162)){w="rollback";break}if(_<N&&T<0)P=l6(P,8.43,0.190365);else P+=(-9.81*N0-0.00196*P*Math.abs(P)-0.033*P)*D;_=$6(_+P*D,0,U)}let V=(z.length-1)*D,k=(x)=>{let c=$6(x/D,0,z.length-1),a=Math.floor(c),n=z[a],W0=z[a+1]||n;return{s:l6(n.s,W0.s,c-a),v:l6(n.v,W0.v,c-a),h:l6(n.h,W0.h,c-a)}},I=U>=25&&U<=260&&Q.at(-1)[0]-Q[0][0]>0.44&&q.every((x)=>x.point.y>1),v=w==="finish"&&I,g=v&&V>=6.5,f=[0.27,0.55,0.83].map((x)=>Math.round(x*V*1000)/1000);return{ok:v,valid:I,photo:g,targets:f,lift:N,path:q,at:O,frame:k,duration:V,outcome:w,top:G,length:U,peak:Math.round(A*3.6),turn:T*D,far:h,loops:mG(Q),points:Q}}function P$(J){return Math.round(1000*$6(1-Math.abs(Math.round(J*1000))/850))}var mZ=6,C7=245,PJ=70;function k8(J=C7,Q=H9()){let Z=Math.floor(Date.parse(Q+"T00:00:00Z")/86400000)%5,W=S9([[0.015,0.13],[0.085,0.26],[0.205,0.82+0.032*Z],[0.27,0.8+0.032*Z],[0.375,0.136],[0.49,0.115],[0.66,(J/10-2.65)/23],[0.84,0.145],[0.945,0.096],[0.985,0.102]]);return W[mZ][1]=(J/10-2.65)/23,{id:"repair-"+Q,name:"救救第二个坡",author:"今日修轨",theme:["alpine","sunset","forest","coast","bloom"][Z],points:W,repair:J,day:Q}}function I$(J){let Q=PJ,Z=C7;while(Z-Q>1){let W=Q+Z>>1;if(zJ(k8(W,J).points).ok)Q=W;else Z=W}return Q}function b7(J){let Q=[1,J.name,J.theme,J.points.map(([W,H])=>[Math.round(W*1000),Math.round(H*1000)]),J.parent||""],Z=new TextEncoder().encode(JSON.stringify(Q));return"RIDE1-"+btoa(String.fromCharCode(...Z)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=/g,"")}function IJ(J,{repair:Q=!1}={}){let Z=J.trim();if(!/^RIDE1-[a-zA-Z0-9_-]{12,3000}$/.test(Z))throw Error("请输入以 RIDE1- 开头的完整地图码");let W,H,$,K,Y;try{let G=Uint8Array.from(atob(Z.slice(6).replace(/-/g,"+").replace(/_/g,"/")),(N)=>N.charCodeAt(0));[W,H,$,K,Y]=JSON.parse(new TextDecoder("utf8",{fatal:!0}).decode(G))}catch{throw Error("地图码不完整，请重新复制")}if(W!==1||typeof H!=="string"||!H.trim()||[...H].length>20||typeof Y!=="string"||Y.length>40||!lG.has($)||!Array.isArray(K)||K.length>144||K.length<5||!K.every((G)=>Array.isArray(G)&&G.length===2&&G.every((N)=>Number.isInteger(N)&&N>=0&&N<=1000)))throw Error("这份地图的版本或数据有误");let U=K.map((G)=>G.map((N)=>N/1000)),X=zJ(U);if(Q){if(!X.valid||X.ok)throw Error("这张求修图不需要维修或轨道不合法");return{name:H,theme:$,points:U,parent:Y,id:"help",help:!0}}if(!X.ok)throw Error("轨道没有通过试乘，请检查地图码");return{name:H,theme:$,points:U,parent:Y,id:"import-"+jG(JSON.stringify([U,H,$])),author:"地图码导入",imported:!0,desc:"从分享的地图码还原。作者身份未验证。",rides:0,stars:0,week:0,order:0}}var wJ={island:["海岛","#93d9e6","#fff2d2","#ffbe48","#a0cccd","#78a39f","#59877c","#34a4a6","#87d1bc","#437d53","#19524c","#fcf4d7"],alpine:["云海","#8ad7e1","#fff1c1","#ffba44","#a6cacc","#6cabb1","#39828a","#3c989a","#80c5af","#436f61","#185054","#f8f5de"],sunset:["落日","#ff9471","#ffe0a2","#ffeca6","#ed9672","#cf7159","#a45553","#ea8862","#ffbd83","#80505b","#432f45","#ffd293"],night:["星空","#182758","#736da0","#fff3ba","#6763a0","#484e8d","#364879","#365386","#649eb1","#244366","#132644","#9aa4d2"],forest:["青山","#8edcc9","#fff5c1","#fff5c4","#9fc695","#68a580","#448d68","#86ba8b","#b3db93","#2b7a5b","#135747","#eff6c2"],snow:["冰川","#83b9dc","#f4efe1","#fff4c3","#bcd8e7","#83b2cb","#4f809f","#6ca4b7","#cae4ea","#44778d","#1d516b","#fdf9ef"],desert:["赤岩","#76cbd9","#ffd694","#fff1bd","#eca468","#ce6d46","#ab5234","#b2764b","#f7b657","#93442b","#582f2d","#ffce92"],coast:["海风","#6dbedb","#fff3d0","#ffcf64","#98c9cf","#69aab6","#498496","#2d94ae","#61c2c7","#42796e","#185568","#ffefc9"],bloom:["晚樱","#ebabbb","#ffdab5","#ffefb3","#db939d","#b97b8b","#8b627c","#a77989","#f2abb0","#704c6f","#413354","#f9d7ca"]};function B8(J){let[Q,Z,W,H,$,K,Y,U,X,G,N,E]=wJ[J];return{label:Q,sky:Z,haze:W,sun:H,far:$,mid:K,near:Y,water:U,shore:X,green:G,ink:N,snow:E}}function cG(J){let Q=[J[0]];for(let Z=0;Z<J.length-1;Z++){let W=J[Z-1]||J[Z],H=J[Z],$=J[Z+1],K=J[Z+2]||$,Y=Math.ceil(Math.hypot($[0]-H[0],$[1]-H[1])/2)+2;for(let U=1;U<=Y;U++){let X=U/Y,G=X*X,N=G*X;Q.push([0,1].map((E)=>H[E]*(2*N-3*G+1)+$[E]*(-2*N+3*G)+0.435*(($[E]-W[E])*(N-2*G+X)+(K[E]-H[E])*(N-G))))}}return Q}function nG(J,Q=1.75){let Z=[J[0]],W=0;for(let H=1;H<J.length;H++){let $=J[H-1],K=J[H],Y=Math.hypot(K[0]-$[0],K[1]-$[1]);for(let U=Q-W;U<Y;U+=Q)Z.push([l6($[0],K[0],U/Y),l6($[1],K[1],U/Y)]);W=(W+Y)%Q}return Z}function _8(J,Q,Z="small",W=null){let H=J.clientWidth||J.width||900,$=J.clientHeight||J.height||420;if(H<10||$<10)return;let K=Math.max(1.25,Math.min(2.3,window.devicePixelRatio||1)),Y=Z==="hero",U=Y&&H/$<1.6;if(Z==="export")H=J.width,$=J.height,K=1;J.width=Math.round(H*K),J.height=Math.round($*K);let X=J.getContext("2d"),G=380,N=G*H/$;X.scale(J.width/N,J.height/G);let E=B8(Q.theme),q=Q.theme==="night",L=Q.theme==="coast",M=Q.theme==="desert",O=Q.theme==="forest",D=Q.theme==="snow",z=Q.theme==="sunset",_=Q.theme==="bloom",P=CJ(983+Object.keys(wJ).indexOf(Q.theme)*501),A=(S,b)=>l6(S,b,P()),T=q?"#d2e8f0":E.snow,w=(S,b,R,F,y)=>{X.fillStyle=S,X.fillRect(b,R,F,y)};function h(S,b,R,F,y=R){X.fillStyle=F,X.beginPath(),X.ellipse(S,b,R,y,0,0,A9),X.fill()}function V(S,b,R=1,F=!1){X.beginPath(),X.moveTo(...S[0]);for(let y=1;y<S.length;y++)X.lineTo(...S[y]);if(F)X.closePath(),X.fillStyle=b,X.fill();else X.strokeStyle=b,X.lineWidth=R,X.stroke()}let k=(S,b)=>V(S,b,0,!0),I=(S,b,R,F,y)=>{let i=X.createLinearGradient(S,b,R,F);return y.forEach(([u,m])=>i.addColorStop(u,m)),i},v=U?127:0,g=U?0.67:1,f=Y&&!U?N*0.32:0,x=N-f;X.save(),X.translate(0,v),X.scale(1,g),w(I(0,-5,0,245,[[0,E.sky],[1,E.haze]]),0,-220,N,700);let c=f+x*(Y?0.685:q?0.68:z?0.55:L?0.275:O?0.71:0.6),a=Y?91:q?94:z?124:100,n=Y?45:q?45:z?78:52;if(h(c,a,n*1.6,E.sun+"16"),h(c,a,n*1.25,E.sun+"1a"),h(c,a,n,E.sun),q){for(let S=0;S<134;S++){let b=A(0,N),R=A(0,185);h(b,R,A(0.45,1.8),"#fff8dab5")}for(let S=0;S<4;S++){let b=A(0,N-80),R=A(5,110);V([[b,R+33],[b+98,R]],I(b,R+33,b+98,R,[[0,"#fff3cc"],[1,"#fff3cc00"]]),1.6)}for(let S=0;S<9;S++)h(c+A(-24,23),a+A(-23,26),A(2,8),"#ebdba1aa")}function W0(S,b,R){X.save(),X.translate(S,b),X.scale(R,R),X.fillStyle=q?"#c6bdd534":"#fffce0e5",X.beginPath(),X.moveTo(-80,0),X.quadraticCurveTo(-71,-6,-49,-6),X.quadraticCurveTo(-42,-18,-26,-15),X.bezierCurveTo(-13,-41,11,-44,23,-19),X.quadraticCurveTo(36,-22,45,-9),X.quadraticCurveTo(62,-10,73,-1),X.closePath(),X.fill(),w(q?"#d4b9d127":"#fff9e7cd",43,5,62,2),w(q?"#d4b9d127":"#fff9e7b0",-91,7,71,2),X.restore()}for(let S=0;S<8;S++)W0(A(0,N),A(30,170),A(0.42,1.19));W0(f+0.42*x,71,Y?0.98:0.79),W0(f+0.88*x,123,0.61);function N0(S,b,R,F,y,i=!1){let u=R*A(0.85,1.43),m=275,G0=[[S-u,m],[S-u*0.64,b+R*0.65],[S-u*0.54,b+R*0.58],[S-u*0.27,b+R*0.225],[S-u*0.19,b+R*0.205],[S-u*0.055,b+R*0.028],[S,b]],H0=[[S+u*0.08,b+R*0.087],[S+u*0.12,b+R*0.089],[S+u*0.31,b+R*0.29],[S+u*0.38,b+R*0.31],[S+u*0.65,b+R*0.64],[S+u*1.05,m]];if(M){k([[S-u,m],[S-0.48*u,b+0.54*R],[S-0.405*u,b+R*0.48],[S-0.32*u,b+3],[S+0.055*u,b],[S+0.155*u,b+R*0.45],[S+0.23*u,b+R*0.52],[S+0.26*u,b+R*0.62],[S+u*0.83,m]],F),k([[S,b],[S+0.055*u,b],[S+0.155*u,b+0.45*R],[S+0.24*u,b+0.57*R],[S+0.83*u,m],[S+0.36*u,m],[S-0.018*u,b+0.6*R]],y);for(let z0=0;z0<9;z0++)w(y+"66",S+A(-0.31,0.036)*u,b+A(0.04,0.3)*R,A(2,6),A(0.14,0.29)*R);return}if(O||L||z||_){X.fillStyle=F,X.beginPath(),X.moveTo(S-u,m),X.bezierCurveTo(S-u*0.59,b+100,S-u*0.23,b-15,S+12,b+26),X.bezierCurveTo(S+u*0.43,b+42,S+u*0.65,m-14,S+u,m),X.fill();return}if(k([...G0,...H0],F),k([[S,b],...H0,[S+0.17*u,m],[S-0.045*u,b+R*0.43],[S+0.062*u,b+0.215*R]],y),k([[S-u*0.27,b+R*0.23],[S-u*0.24,b+R*0.44],[S-u*0.72,b+R*0.85]],y+"72"),i)k([...G0.slice(3),...H0.slice(0,3),[S+u*0.14,b+R*0.196],[S+u*0.17,b+R*0.31],[S+u*0.041,b+R*0.157],[S-u*0.06,b+0.34*R],[S-u*0.045,b+0.175*R],[S-u*0.185,b+0.29*R],[S-u*0.15,b+0.19*R]],E.snow),k([[S,b],[S+0.08*u,b+0.087*R],[S+0.12*u,b+0.089*R],[S+0.31*u,b+0.29*R],[S+0.14*u,b+0.196*R],[S+0.17*u,b+0.31*R],[S+0.041*u,b+0.157*R]],q?"#c3bfd9":D?"#d4e9f1":"#d6e6de")}for(let S=-1;S<10;S++){let b=A(102,185);N0(N*S/8,b,277-b,E.far,E.mid,!0)}N0(f+x*0.432,Y?80:121,196,E.mid,E.near,!0),N0(f+x*0.823,Y?50:77,220,E.mid,E.near,!0);for(let S=-1;S<10;S++){let b=A(150,222);N0(N*S/8+32,b,271-b,E.near,E.green,!1)}let C0=L||z?212:236;w(I(0,C0,0,G,[[0,E.shore],[1,E.water]]),0,C0,N,G);for(let S=0;S<N*0.27;S++){let b=A(0,N),R=A(C0,G),F=Math.abs(b-c)<(R-C0)*0.42+22;w(F?E.sun+"c0":E.snow+"92",b,R,A(3,31),A(0.6,2.4))}function v0(S,b,R,F){if(X.save(),X.translate(S,b),X.scale(R/80,R/80),w(F,-1.9,-32,3.8,33),M){w(F,-4,-77,8,77),h(0,-75,4,F);for(let y of[-1,1]){let i=y<0?-57:-46;V([[0,i+21],[14*y,i+17],[14*y,i]],F,7)}}else if(_)h(0,-38,20,F),h(17,-34,12,F),h(-14,-35,14,F),h(-9,-46,16,E.shore),h(7,-51,14,E.shore),h(12,-38,10,E.shore);else if(k([[-19,-10],[-11,-26],[-16,-24],[-7,-44],[-11,-42],[0,-80],[11,-42],[7,-44],[16,-24],[11,-26],[19,-10]],F),k([[0,-80],[11,-42],[7,-44],[16,-24],[11,-26],[19,-10],[1,-14]],"#122f391f"),D)k([[-11,-42],[0,-80],[11,-42],[3,-50],[0,-45],[-4,-53]],E.snow);X.restore()}function t0(S,b,R,F,y,i,u){let m=(b-S)/95,G0=[];for(let H0=0;H0<=95;H0++){let z0=H0/95,p0=S+m*H0,$0=Math.max(0,Math.sin(z0*Math.PI)),M0=R-F*(0.35+0.65*z0)*$0+Math.cos(z0*10)*$0*9+A(-2,2);if(G0.push([p0,M0]),P()<i)v0(p0,M0+3,A(7,31)*$0+0.7,u)}k([...G0,[b,R+1],[S,R+1]],y),w(E.snow+"a6",S,R+2,b-S,1.75)}t0(-50,f+x*0.32,C0+18,40,E.green,0.8,E.green),t0(f+x*0.687,N+124,C0+35,46,E.green,0.85,E.green);function m0(S,b,R){X.save(),X.translate(S,b),X.scale(R,R),k([[-15,0],[16,0],[10,5],[-10,5]],E.ink),V([[1,-30],[1,1]],E.ink,1.4),k([[0,-29],[-13,-3],[0,-3]],"#fff9e4"),k([[4,-22],[13,-3],[4,-3]],"#ffca77"),w("#fff9e499",-22,7,40,1.5),X.restore()}if(!M)m0(f+x*0.66,C0+36,0.64),m0(f+x*0.345,C0+11,0.37);function t(S,b,R){X.save(),X.translate(S,b),X.scale(R,R),X.fillStyle=q?"#ffca68":"#ec5333",X.beginPath(),X.moveTo(-5,13),X.bezierCurveTo(-31,-11,-21,-33,0,-33),X.bezierCurveTo(21,-33,31,-11,5,13),X.fill();for(let F of[-1,1])X.save(),X.scale(F,1),X.fillStyle="#ffefbb",X.beginPath(),X.moveTo(2,12),X.bezierCurveTo(9,0,11,-24,0,-33),X.bezierCurveTo(16,-30,18,-5,4,12),X.fill(),V([[5,12],[3,19]],E.ink,1.1),X.restore();w(E.ink,-4,18,8,6),w("#ffb346",-4,18,8,2),X.restore()}if(Y||O||_||M)t(f+x*0.475,42,Y?0.86:0.74);for(let S=0;S<6;S++){let b=f+x*0.58+A(-41,53),R=A(24,69);X.strokeStyle=E.ink,X.lineWidth=A(1.3,2.3),X.beginPath(),X.moveTo(b-7,R-3),X.quadraticCurveTo(b-1,R-3,b,R+1),X.quadraticCurveTo(b+1,R-3,b+7,R-4),X.stroke()}if(L||z){let S=f+x*0.79,b=C0+7;k([[S-10,b],[S-5,b-57],[S+5,b-57],[S+10,b]],"#fff5d7");for(let R=0;R<2;R++)w("#de4c30",S-8,b-19-R*22,16,9);w(E.ink,S-9,b-61,18,5),w("#ffe68f",S-6,b-74,12,13),k([[S-11,b-73],[S,b-84],[S+11,b-73]],E.ink)}let U0=(S)=>332+13*Math.sin(S*0.018)+7*Math.cos(S*0.032),q0=[];for(let S=0;S<=140;S++){let b=N*S/140;q0.push([b,U0(b)+A(-2,2)])}k([...q0,[N,390],[0,390]],E.green);for(let S=0;S<N/7;S++){let b=A(0,N);v0(b,U0(b)+A(0,12),A(12,67),S%3?E.green:E.near)}for(let S=0;S<7;S++){let b=f+x*(0.802+S*0.018),R=U0(b)-4-A(0,11);w(q?"#826e76":"#fff0b9",b,R,13,9),k([[b-3,R],[b+5,R-8],[b+16,R]],q?"#d48665":"#ae472f"),w(q?"#ffd67b":E.ink,b+4,R+2,4,5)}let A0=Y&&!U?N*0.276:-N*0.035,g0=Y&&!U?N*0.769:N*1.07,r=Y?284:Z==="live"?Math.min(260,N*0.68):260,L0=Y?320:Z==="live"?190+r*0.46:315,C=nG(cG(Q.points.map(([S,b])=>[A0+S*g0,L0-r*b]))),Q0=q?"#142442":M||z?"#60363b":"#164450";X.lineCap="round",X.lineJoin="round";let X0=null;for(let S=10;S<C.length-5;S+=3){let[b,R]=C[S],F=C[S+3][0]-C[S-3][0],y=C[S+3][1]-C[S-3][1];if(F<1.4||R>U0(b)-16||X0&&b<X0[0]+32)continue;if(Math.abs(y)>4&&X0&&b<X0[0]+49)continue;let i=U0(b)+9,u=(i-R)*0.07;if(X0&&b-X0[0]<69){let[m,G0]=X0;if(i-22>Math.max(R,G0))V([[b,R],[m,U0(m)+5]],Q0+"c9",1.8),V([[m,G0],[b,i]],Q0+"c9",1.8)}V([[b-u,i],[b,R+3],[b+u,i]],Q0,3.5),V([[b,R+4],[b,i]],Q0,2.15);for(let m=R+35;m<i;m+=36){let G0=(m-R)*0.07;V([[b-G0,m],[b+G0,m]],Q0,1.7)}w(Q0,b-u-4,i-4,u*2+8,6),X0=[b,R]}function J0(S){let b=C[Math.max(S-2,0)],R=C[Math.min(S+2,C.length-1)];return Math.atan2(R[1]-b[1],R[0]-b[0])}let Z0=(S,b)=>S.map(([R,F],y)=>[R-Math.sin(J0(y))*b,F+Math.cos(J0(y))*b]),f0=Z0(C,6),R0=Z0(C,-5);V(f0,Q0,5.5),V(f0,q?"#ff914c":"#cd3e20",3.2);for(let S=0;S<C.length;S+=5)V([f0[S],R0[S]],q?"#ffe895":"#9c3923",2.6);if(V(C,q?"#fc6938":"#ee4b23",5.5),V(R0,Q0,6),V(R0,"#ffb43f",3.9),V(R0,"#ffe18a",1.3),q)for(let S=0;S<C.length;S+=13)h(f0[S][0],f0[S][1],1.85,"#ffed9a");function j0(S){let b=S===null?C.findIndex(([F,y],i)=>i>10&&F>A0+g0*(q?0.252:M?0.266:0.305)&&y>93&&J0(i)>0.3):Math.floor(S*(C.length-1));if(b<0)b=Math.floor(C.length*0.28);let R=Y?1.04:1.07;for(let F=3;F>=0;F--){let y=b-Math.round(F*30*R/1.75);if(!C[y])continue;let[i,u]=C[y];X.save(),X.translate(i,u),X.rotate(J0(y)),X.translate(0,-6),X.scale(R,R);for(let m of[-1,1]){let G0=m*6.1,H0=["#178f8d","#fbd35c","#fff6df","#ee5834"][(F+m+1)%4];if(V([[G0,-17],[G0+m*6,-23],[G0+m*(F%2?7:11),-30]],Q0,2.5),h(G0+m*(F%2?7:11),-30,2.1,"#ffca84"),h(G0,-14,5.3,H0,8),h(G0,-24,5.4,Q0,5.8),h(G0+2,-23,4,"#ffbc76",4.2),h(G0+3.5,-24,0.85,Q0),(F+m+1)%3===0)w("#db3b20",G0-5,-29,12,3)}for(let m of[-8,8])h(m,-2.4,4.15,Q0),h(m,-2.4,1.7,"#fcdd95");k([[-15,-16],[16,-16],[13,-4],[-12,-4]],Q0),k([[-13,-15],[14,-15],[11,-6],[-10,-6]],F%2?"#ffc141":"#ed4d20"),w("#fff0bd",-14,-16,28,2),h(2,-10.6,2.9,"#fff2af"),X.restore()}}if(Z!=="live")j0(W);for(let S=0;S<N/16;S++){let b=A(0,N);v0(b,380+A(4,33),A(40,90),P()>0.75?E.green:E.ink)}for(let S=0;S<10;S++)v0(N-S*14+A(-4,4),410,Math.max(50,184-12*S+A(-22,21)),E.ink);if(!Y||U)for(let S=0;S<8;S++)v0(S*15,410,Math.max(49,140-11*S+A(-15,20)),E.ink);let V6=[];for(let S=0;S<=90;S++)V6.push([S*N/90,363+Math.cos(S*0.17)*9+A(-4,4)]);if(k([...V6,[N,410],[0,410]],E.ink),X.restore(),Y&&!U)w(I(0,0,N*0.5,0,[[0,"#fff4d8"],[0.275,"#fff4d8fa"],[0.54,"#fff4d8e8"],[0.8,"#fff4d845"],[1,"#fff4d800"]]),0,0,N,G);if(U)w(I(0,0,0,180,[[0,"#fff4d8"],[0.61,"#fff4d8f9"],[1,"#fff4d800"]]),0,0,N,G);if(Z==="live"){let S=document.createElement("canvas");S.width=J.width,S.height=J.height,S.getContext("2d").drawImage(J,0,0);let b=(R)=>{X.save(),X.resetTransform(),X.drawImage(S,0,0),X.restore(),j0(R)};return j0(W),b}if(Z!=="live"){let S=J.ownerDocument.createElement("canvas");S.width=160,S.height=160;let b=S.getContext("2d"),R=b.createImageData(160,160);for(let F=0;F<R.data.length;F+=4){let y=P()>0.5?0:255;R.data[F]=R.data[F+1]=R.data[F+2]=y,R.data[F+3]=A(0,Y?14:18)}b.putImageData(R,0,0),X.resetTransform(),X.fillStyle=X.createPattern(S,"repeat"),X.fillRect(0,0,J.width,J.height)}}var sG={logo:'<path d="M2 20C6 20 5 3 9 4s3.5 14 9 13c6.5-1.2 2-8-1.5-5.5C12 15 18 20 22 20M3 22h18M7 12v7M11 9v10M14 16v3"/>',grid:'<path d="m2 6 6-3 8 3 6-3v15l-6 3-8-3-6 3zM8 3v15M16 6v15"/>',compass:'<circle cx="12" cy="12" r="9.4"/><path d="m16 8-2.7 5.3L8 16l2.7-5.3z"/>',flag:'<path d="M5 21V4c4-4 9 3 15 0v10c-6 3-11-4-15 0"/>',cup:'<path d="M6 4h12v4c0 11-12 11-12 0zM6 6H2v1q0 5 5 5m11-6h4v1q0 5-5 5M12 16v4m-5 1h10"/>',ticket:'<path d="M4 5h16a2 2 0 0 1 2 2v2a3 3 0 0 0 0 6v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-2a3 3 0 0 0 0-6V7a2 2 0 0 1 2-2Zm11 0v2m0 4v2m0 4v2"/>',draw:'<path d="M3 21l1.1-5.5L16.7 3a2.2 2.2 0 0 1 3.2 0L21 4.1a2.2 2.2 0 0 1 0 3.2L8.5 19.9 3 21Zm11-15 4 4M4 16l4 4"/>',star:'<path d="m12 2 3.1 6.35L22 9.4l-5 4.9 1.17 6.9L12 18l-6.17 3.2L7 14.3 2 9.4l6.9-1.05z"/>',heart:'<path d="M20.7 5.75C18.4 3.3 14 3.5 12 6.7c-2-3.2-6.4-3.4-8.7-.95-3.7 4 .6 9.35 8.7 15 8.1-5.65 12.4-11 8.7-15Z"/>',play:'<path d="M6 4.9a1.45 1.45 0 0 1 2.2-1.25l12 7.1a1.45 1.45 0 0 1 0 2.5l-12 7.1A1.45 1.45 0 0 1 6 19.1Z" fill="currentColor" stroke="none"/>',pause:'<path d="M8 4v16m8-16v16" stroke-width="5"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',down:'<path d="m5 9 7 7 7-7"/>',back:'<path d="M20 12H4m7-7-7 7 7 7"/>',advance:'<path d="M4 12h16m-7-7 7 7-7 7"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',speed:'<path d="M4 19A10 10 0 1 1 20 19H4Zm8-5 5-6M4 12h1m14 0h1M12 6V5"/><circle cx="12" cy="14" r="1.5"/>',loop:'<path d="M1 19c7 0 18-2 18-9a7 7 0 1 0-14 0c0 7 11 9 18 9"/>',camera:'<path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/>',search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 10.5 6-4m-6 7 6 4"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',check:'<path d="m4 12 5 5L20 6"/>',repeat:'<path d="M3 5v6h6M3 11a9 9 0 1 1 .8 5"/>',save:'<path d="M12 3v11m-5-5 5 5 5-5M3 15v3a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-3"/>',add:'<path d="M12 4v16M4 12h16"/>',minus:'<path d="M4 12h16"/>',person:'<circle cx="12" cy="7.5" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',mountain:'<path d="M2 20 12 3l10 17zM8 10l2.5 2 2-2 3 1"/>',sparkle:'<path d="M10 4q.5 8 8 9-7.5 1-8 9-.5-8-8-9 7.5-1 8-9ZM19 2v6m-3-3h6"/>',eye:'<path d="M2 12S6 5 12 5s10 7 10 7-4 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',edit:'<path d="M3 6h6m5 0h7M3 18h12m4 0h2M3 12h3m4 0h11"/><circle cx="12" cy="6" r="2.25"/><circle cx="8" cy="12" r="2.25"/><circle cx="17" cy="18" r="2.25"/>',import:'<path d="M8 7V4h12v16H8v-3M2 12h13m-5-5 5 5-5 5"/>',redo:'<path d="M3 10h11c9 0 9 10 0 10h-2M9 4l-6 6 6 6"/>',trash:'<path d="M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-7 4v6m4-6v6"/>'},E0=(J,Q=19,Z=!1)=>`<svg class="ic ic-${J}" width="${Q}" height="${Q}" aria-hidden="true" viewBox="0 0 24 24" fill="${Z?"currentColor":"none"}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${sG[J]||""}</svg>`,i0=(J)=>String(J??"").replace(/[&<>"']/g,(Q)=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;","'":"&#39;"})[Q]),j9=(J)=>J.toLocaleString("zh-CN");function Y1(J,Q=26){let Z=[...J].reduce(($,K)=>$+K.codePointAt(0),0),W=["#FDC95F","#91D0BE","#FFC0A4","#9CB6E2","#EC9B7E","#BED09B","#DEB1CF","#A6D3D7"],H=["#263f3f","#995037","#483637","#d17e49","#243d51"][Z%5];return`<svg width="${Q}" height="${Q}" viewBox="0 0 40 40" aria-hidden="true" class="avatar"><circle cx="20" cy="20" r="20" fill="${W[Z%8]}"/><path d="M6 40q4-13 14-13t14 13" fill="${H}"/><ellipse cx="20" cy="20" rx="12" ry="12.2" fill="#ffe3bb"/><path d="${Z%3===0?"M7 21Q4 6 18 6Q36 4 33 23L26 13Q17 21 7 21":Z%3===1?"M7 22Q3 7 14 7Q30 1 33 19L25 15 24 18 19 14 17 17 10 16Z":"M7 22Q7 5 21 6Q33 6 33 22L28 20 26 13Q20 18 11 17L10 22Z"}" fill="${H}"/><g fill="#283435"><circle cx="15" cy="21" r="1.45"/><circle cx="25" cy="21" r="1.45"/></g><path d="M18 25q2 2 4 0" fill="none" stroke="#784132" stroke-width="1.4" stroke-linecap="round"/>${Z%2?'<path d="M9 14q0-10 11-10t12 10Z" fill="#c04930"/><path d="M7 14h25" stroke="#fff7d6" stroke-width="3" stroke-linecap="round"/>':""}</svg>`}var d6=7,w$=Array.from({length:d6},(J,Q)=>{let Z=Q*Math.PI*2/d6;return[Math.cos(Z),Math.sin(Z)]});function T$(J,Q,Z,W,H){let $=new Uint16Array(K9*d6*6);for(let h=0;h<K9*d6;h++){let V=(h+1)%d6?h+1:h+1-d6;$.set([h,h+d6,V,V,h+d6,V+d6],h*6)}let K=[-1,0,1].map((h)=>{let V=new c6;V.setIndex(new w6($,1));for(let I of["position","normal"]){let v=new Float32Array((K9+1)*d6*3);V.setAttribute(I,new w6(v,3).setUsage(QJ))}let k=new T6(V,h?Q:Z);return k.frustumCulled=!1,J.add(k),V}),Y=new W9(1,1,1,8);function U(h,V,k){let I=new O8(h,V,k);return I.instanceMatrix.setUsage(QJ),I.frustumCulled=!1,J.add(I),I}let X=U(Y,Z,3*Math.ceil(K9/4)),G=U(Y,W,2*Math.ceil(K9/28)),N=U(new B7,H,Math.ceil(K9/28)),E=new H6,q=new k7,L=new p(0,1,0),M=new p,O=new p,D=new p,z=new p,_=new p,P=new p,A=new p;function T(h,V,k,I){M.subVectors(k,V),D.set(I,M.length(),I),q.setFromUnitVectors(L,M.normalize()),O.lerpVectors(V,k,0.5),h.setMatrixAt(h.count++,E.compose(O,q,D))}function w(h,V){if(h.clearUpdateRanges(),V)h.addUpdateRange(0,V);h.needsUpdate=!0}return function(V){let k=V.length-1;X.count=G.count=N.count=0;for(let I=0;I<=k;I++){let{point:v,up:g,side:f}=V[I];for(let x=0;x<d6;x++){let c=w$[x][0],a=w$[x][1],n=c*f.x+a*g.x,W0=c*f.y+a*g.y,N0=c*f.z+a*g.z,C0=I*d6+x;for(let v0=0;v0<3;v0++){let t0=K[v0].attributes,m0=v0===1?0.119:0.073,t=(v0-1)*0.458,U0=v0===1?-0.35:0;t0.normal.setXYZ(C0,n,W0,N0),t0.position.setXYZ(C0,v.x+f.x*t+g.x*U0+n*m0,v.y+f.y*t+g.y*U0+W0*m0,v.z+f.z*t+g.z*U0+N0*m0)}}if(I===k||I%4)continue;if(z.copy(v).addScaledVector(f,-0.611),_.copy(v).addScaledVector(f,0.611),P.copy(v).addScaledVector(g,-0.35),T(X,z,P,0.066),T(X,P,_,0.066),T(X,z,_,0.04),I%28===0&&g.y>0.58&&v.y>2)A.set(v.x,0,v.z),T(G,P,A,0.143),A.z-=2,T(G,P,A,0.077),N.setMatrixAt(N.count++,E.makeScale(0.78,0.568,0.793).setPosition(v.x,0.279,v.z))}for(let I of K)I.setDrawRange(0,k*d6*6),w(I.attributes.position,(k+1)*d6*3),w(I.attributes.normal,(k+1)*d6*3);for(let I of[X,G,N])w(I.instanceMatrix,I.count*16)}}function S$(J,Q=!1){let Z=J[0].index!==null,W=new Set(Object.keys(J[0].attributes)),H=new Set(Object.keys(J[0].morphAttributes)),$={},K={},Y=J[0].morphTargetsRelative,U=new c6,X=0;for(let G=0;G<J.length;++G){let N=J[G],E=0;if(Z!==(N.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let q in N.attributes){if(!W.has(q))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have compatible attributes; make sure "'+q+'" attribute exists among all geometries, or in none of them.'),null;if($[q]===void 0)$[q]=[];$[q].push(N.attributes[q]),E++}if(E!==W.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of attributes."),null;if(Y!==N.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let q in N.morphAttributes){if(!H.has(q))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+".  .morphAttributes must be consistent throughout all geometries."),null;if(K[q]===void 0)K[q]=[];K[q].push(N.morphAttributes[q])}if(Q){let q;if(Z)q=N.index.count;else if(N.attributes.position!==void 0)q=N.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". The geometry must have either an index or a position attribute"),null;U.addGroup(X,q,G),X+=q}}if(Z){let G=0,N=[];for(let E=0;E<J.length;++E){let q=J[E].index;for(let L=0;L<q.count;++L)N.push(q.getX(L)+G);G+=J[E].attributes.position.count}U.setIndex(N)}for(let G in $){let N=A$($[G]);if(!N)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" attribute."),null;U.setAttribute(G,N)}for(let G in K){let N=K[G][0].length;if(N===0)break;U.morphAttributes=U.morphAttributes||{},U.morphAttributes[G]=[];for(let E=0;E<N;++E){let q=[];for(let M=0;M<K[G].length;++M)q.push(K[G][M][E]);let L=A$(q);if(!L)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" morphAttribute."),null;U.morphAttributes[G].push(L)}}return U}function A$(J){let Q,Z,W,H=-1,$=0;for(let X=0;X<J.length;++X){let G=J[X];if(Q===void 0)Q=G.array.constructor;if(Q!==G.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(Z===void 0)Z=G.itemSize;if(Z!==G.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(W===void 0)W=G.normalized;if(W!==G.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(H===-1)H=G.gpuType;if(H!==G.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;$+=G.count*Z}let K=new Q($),Y=new w6(K,Z,W),U=0;for(let X=0;X<J.length;++X){let G=J[X];if(G.isInterleavedBufferAttribute){let N=U/Z;for(let E=0,q=G.count;E<q;E++)for(let L=0;L<Z;L++){let M=G.getComponent(E,L);Y.setComponent(E+N,L,M)}}else K.set(G.array,U);U+=G.count*Z}if(H!==void 0)Y.gpuType=H;return Y}var{sin:AJ,cos:X1,PI:j$}=Math,n6=(...J)=>new p(...J),v$=(J)=>new r0(J),TJ=(J,Q=0,Z=0,W=0)=>{let H=new t7;return H.position.set(Q,Z,W),J.add(H),H};function oG(J){J.style.cursor="grab";let Q=new GJ,Z=new g6(56,1,0.019,780),W=new dZ({canvas:J,antialias:!0,alpha:!0}),H=new FJ(16775918,11648221,1.64),$=new MJ(16773331,2.21);$.position.set(-8,14,6);let K={el:J,scene:Q,cam:Z,gl:W,sun:$,hemi:H,render(){W.render(Q,Z)},pan:{az:0.601,el:0.484,z:1},zoom:1,yaw:0.601,pitch:0.484},Y=!1;function U(){let X=J.clientWidth||innerWidth,G=J.clientHeight||innerHeight,N=Math.min(devicePixelRatio,1.6,Math.sqrt(2100000/(X*G)));if(!Y&&X===K.w&&G===K.h&&N===K.ratio)return;Y=!1,K.ratio=N,W.setDrawingBufferSize(X,G,N),Z.aspect=X/G,Z.updateProjectionMatrix(),Object.assign(K,{w:X,h:G})}return U(),K.resize=U,K.photoSize=()=>{Y=!0,W.setDrawingBufferSize(Math.min(432,Math.round(560*Z.aspect)),Math.min(560,Math.round(432/Z.aspect)),1)},K.look=(X,G,N,E=n6(),q=35)=>{let L=1-Math.exp(-X*10);K.yaw=l6(K.yaw,K.pan.az,L),K.pitch=l6(K.pitch,K.pan.el,L),K.zoom=l6(K.zoom,K.pan.z,L);let{w:M,h:O,yaw:D,pitch:z,zoom:_}=K;Z.position.set(AJ(D)*X1(z),AJ(z),X1(D)*X1(z)).multiplyScalar(q/_).add(E),Z.lookAt(E),Z.updateProjectionMatrix(),Z.updateMatrixWorld()},K.orbit=(X,G=-0.235,N=1.493)=>{let E=new Map,q=null,L=0,M=(D)=>new J6(D.clientX,D.clientY),O=()=>[...E.values()][0].distanceTo([...E.values()][1]);J.onpointerdown=(D)=>{if(J.setPointerCapture(D.pointerId),E.set(D.pointerId,M(D)),q=E.size===1?M(D):null,E.size===2)L=O()},J.onpointermove=(D)=>{if(!E.has(D.pointerId))return;let z=M(D).sub(E.get(D.pointerId));if(E.set(D.pointerId,M(D)),E.size===2){let _=O();K.pan.z=$6(K.pan.z*_/Math.max(1,L),0.55,3.35),L=_}else K.pan.az-=z.x*0.008,K.pan.el=$6(K.pan.el+z.y*0.006,G,N)},J.onpointerup=(D)=>{if(q&&q.distanceTo(M(D))<6&&X)X(D);E.delete(D.pointerId)},J.onpointercancel=(D)=>E.delete(D.pointerId),J.onwheel=(D)=>{D.preventDefault(),K.pan.z=$6(K.pan.z*Math.exp(-$6(D.deltaY,-160,160)*0.00181),0.55,3.35)}},K}function SJ(J,Q,Z){if(!window.WebGL2RenderingContext||!J.getContext("webgl2",{antialias:!0,alpha:!0}))return iG(J,Q,Z);let W=new Map,H=new B7,$=new F8(1,16,10),K=new Map;function Y(r,L0){let C=r+"/"+L0;if(!K.has(C))K.set(C,new W9(L0,1,1,r));return K.get(C)}let U={value:1.64},X={value:2.21};function G(r,L0=0,C=0){return new J7({fog:!0,uniforms:{...YJ.clone(F0.fog),daylight:U,sunlight:X,tint:{value:v$(r)},glow:{value:v$(L0)},strength:{value:C},skyLight:{value:z.hemi.color},groundLight:{value:z.hemi.groundColor},sunColor:{value:z.sun.color},sunDir:{value:z.sun.position.clone().normalize()}},vertexShader:`
        uniform vec3 skyLight,groundLight,sunColor,sunDir,tint,glow;
        uniform float daylight,sunlight,strength;
        varying vec3 litColor;
        #include <fog_pars_vertex>
        void main(){
          vec4 pos=vec4(position,1.);
          vec3 n=normal;
          #ifdef USE_INSTANCING
            mat3 axes=mat3(instanceMatrix);
            vec3 scale2=vec3(dot(axes[0],axes[0]),dot(axes[1],axes[1]),dot(axes[2],axes[2]));
            n=axes*(n/max(scale2,vec3(1e-9)));
            pos=instanceMatrix*pos;
          #endif
          n=normalize(mat3(modelMatrix)*n);
          vec3 irradiance=daylight*mix(groundLight,skyLight,n.y*.5+.5)
             + sunlight*max(0.,dot(sunDir,n))*sunColor;
          litColor=tint*irradiance*.318309886+glow*strength;
          vec4 mvPosition=modelViewMatrix*pos;
          gl_Position=projectionMatrix*mvPosition;
          #include <fog_vertex>
        }`,fragmentShader:`
        varying vec3 litColor;
        #include <fog_pars_fragment>
        void main(){
          gl_FragColor=vec4(litColor,1.);
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`})}let N=(r)=>{if(r?.isMaterial)return r;if(!W.has(r))W.set(r,G(r));return W.get(r)};function E(r,L0,C,Q0=0,X0=0,J0=0){let Z0=new T6(L0,N(C));return Z0.position.set(Q0,X0,J0),r.add(Z0),Z0}function q(r,L0,C,Q0,X0,J0,Z0,f0){let R0=E(r,H,L0,C,Q0,X0);return R0.scale.set(J0,Z0,f0),R0}function L(r,L0,C,Q0,X0,J0,Z0=J0,f0=J0){let R0=E(r,$,L0,C,Q0,X0);return R0.scale.set(J0,Z0,f0),R0}function M(r,L0,C,Q0,X0,J0,Z0,f0=J0,R0=16){if(R0===8&&f0!==0&&f0!==J0)return E(r,new W9(f0,J0,Z0,R0),L0,C,Q0+Z0/2,X0);let j0=E(r,Y(R0,f0/J0),L0,C,Q0+Z0/2,X0);return j0.scale.set(J0,Z0,J0),j0}function O(r,L0,C,Q0,X0,J0=8){let Z0=Q0.clone().sub(C),f0=E(r,Y(J0,1),L0);return f0.scale.set(X0,Z0.length(),X0),f0.position.copy(C).lerp(Q0,0.5),f0.quaternion.setFromUnitVectors(n6(0,1,0),Z0.normalize()),f0}function D(r){r.updateWorldMatrix(!0,!0);let L0=r.matrixWorld.clone().invert(),C=new Map;r.traverse((Q0)=>{if(!Q0.isMesh)return;if(!C.has(Q0.material))C.set(Q0.material,new Map);let X0=C.get(Q0.material);if(!X0.has(Q0.geometry))X0.set(Q0.geometry,[]);X0.get(Q0.geometry).push(new H6().multiplyMatrices(L0,Q0.matrixWorld))}),r.clear();for(let[Q0,X0]of C){let J0=[];for(let[Z0,f0]of X0){if(f0.length===1){J0.push(Z0.clone().applyMatrix4(f0[0]));continue}let R0=new O8(Z0,Q0,f0.length);f0.forEach((j0,V6)=>R0.setMatrixAt(V6,j0)),r.add(R0)}if(J0.length===1)E(r,J0[0],Q0);if(J0.length>1)E(r,S$(J0),Q0),J0.forEach((Z0)=>Z0.dispose())}}let z=oG(J),{scene:_,cam:P,el:A}=z,T=CJ(4202),w=(r,L0)=>l6(r,L0,T()),h=(r)=>r[Math.floor(w(0,r.length))],V=B8(Q.theme),k=Q.theme==="island",I=Q.theme==="desert",v=Q.theme==="snow",g=Q.theme==="night";z.pan.az=z.yaw=0.206,z.pitch=z.pan.el=0.31,z.orbit(null,0.04,1.32);let f=new T6(new F8(443,24,18),new J7({side:p6,depthWrite:!1,uniforms:{n:{value:0},upper:{value:new r0(V.sky)},lower:{value:new r0(V.haze)}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 v;uniform float n;uniform vec3 upper;uniform vec3 lower;void main(){float x=clamp(normalize(v).y*1.66+.11,0.,1.);gl_FragColor=vec4(mix(mix(lower,upper,x),mix(vec3(.33,.26,.48),vec3(.02,.04,.14),x),n),1.);}"}));if(k)f.material.uniforms.upper.value.setRGB(0.27,0.72,0.93),f.material.uniforms.lower.value.setRGB(1,0.94,0.77);f.renderOrder=10,_.add(f),_.fog=new Z1(16115913,0.00821);let x=TJ(_);q(x,k?2662054:V.water,0,-2.33,0,530,4,530);for(let r=0;r<98;r++){let L0=w(0,A9),C=w(93,152);M(x,k?h([5866363,4026729,6721152]):h([V.mid,V.near,V.far]),C*AJ(L0),-3,C*X1(L0),w(12,34),w(11,39),w(0,6),8)}for(let r=0;r<490;r++){let L0=w(-130,130),C=w(-110,110);q(x,11859676,L0,-0.278,C,w(0.23,3.2),0.028,0.101)}for(let r=-3;r<=3;r++)for(let L0=-1;L0<=1;L0++){let C=r*10,Q0=L0*9;M(x,11635302,C,-1.41,Q0,8.8,1.408,8.5,9),M(x,k?h([8828226,10470472,9419848]):v?V.snow:I?V.far:V.shore,C,-0.148,Q0,8.55,0.448,8.3,9)}for(let r=0;r<200;r++){let L0=w(-34,34),C=w(-14,14),Q0=w(1.11,3.11);M(x,9852981,L0,0,C,0.145,Q0*0.63,0.114,6),M(x,k?h([3178064,4230731,2319965]):h([V.green,V.near,V.ink]),L0,Q0*0.245,C,Q0*0.317,Q0*0.827,0,7)}for(let r=0;r<22;r++){let L0=TJ(x,w(-84,84),w(27,53),w(-95,-24));for(let C=-2;C<=2;C++)L(L0,16776692,C*2.53,0,0,3.76,w(1.42,3.38),2.87)}if(!k)for(let[r,L0,C]of[[39,26,15],[-22,31,-29]]){let Q0=TJ(x,r,L0,C);L(Q0,15354157,0,0,0,3.5,4.6,3.5);for(let X0=0;X0<8;X0++){let J0=X0*j$/4,Z0=L(Q0,X0%2?16774607:16604208,1.21*X1(J0),0,1.21*AJ(J0),2.5,4.45,1.7);Z0.rotation.y=-J0}q(Q0,9130547,0,-6.2,0,1.65,1.2,1.65);for(let X0 of[-1,1])for(let J0 of[-1,1])O(Q0,6501674,n6(X0,-3.8,J0),n6(0.74*X0,-5.83,0.74*J0),0.045)}D(x);let c=G(16759875,15238421,0.22),a=G(14958100,14432528,0.135),n=Array.from({length:3},(r,L0)=>{let C=TJ(_);q(C,L0?16761905:15284249,0,0.373,0,1.114,0.512,1.329),q(C,2504519,0,0.705,0.38,0.931,0.744,0.221);for(let Q0 of[-1,1]){q(C,16073754,0.558*Q0,0.61,0,0.118,0.253,1.314);for(let X0 of[-0.433,0.436])L(C,1649720,Q0*0.474,0.082,X0,0.122,0.16,0.16)}return O(C,15979897,n6(-0.524,0.825,-0.451),n6(0.524,0.825,-0.451),0.056),D(C),C}),W0=T$(_,c,a,N(4286328),N(15655626));W0(Z.path);function N0(r){if(Z===r)return;W0(r.path),Z=r}let C0={point:n6(),dir:n6(),up:n6()},v0={point:n6(),dir:n6(),up:n6()},t0=n6();function m0(r,L0){let C=$6(r/Z.length)*(Z.path.length-1),Q0=Math.floor(C),X0=Z.path[Q0],J0=Z.path[Q0+1]||X0;return L0.point.lerpVectors(X0.point,J0.point,C-Q0),L0.dir.lerpVectors(X0.dir,J0.dir,C-Q0).normalize(),L0.up.lerpVectors(X0.up,J0.up,C-Q0).normalize(),L0}function t(r){g=r,f.material.uniforms.n.value=+g,U.value=g?0.45:1.64,X.value=g?0.413:2.21,_.fog.color.set(g?3748945:k?16115913:V.haze),c.uniforms.strength.value=g?2.14:0.22,a.uniforms.strength.value=g?0.911:0.135}t(g);function U0(r,L0,C=0.045){let Q0=[1,2,0][L0],X0=r.s;P.up.set(0,1,0);let J0=m0(X0,C0);if(_.fog.density=Q0?0.00651:Math.min(0.00635,0.0044*z.w/z.h),n.forEach((Z0,f0)=>{if(Z0.visible=(f0===0||X0>f0*1.43)&&!(f0===0&&Q0===1),!Z0.visible)return;let R0=f0===0?J0:m0(X0-f0*1.43,v0);Z0.position.copy(R0.point).addScaledVector(R0.up,0.119),Z0.up.copy(R0.up),Z0.lookAt(t0.copy(Z0.position).add(R0.dir)),Z0.rotateY(j$)}),Q0)P.position.copy(J0.point).addScaledVector(J0.up,Q0===1?1.156:3.344).addScaledVector(J0.dir,Q0===1?0.174:-7.61),P.up.copy(J0.up),P.lookAt(t0.copy(J0.point).addScaledVector(J0.dir,2.8).addScaledVector(J0.up,Q0===1?0.842:1.14));else z.look(C,1,1,n6(0,9,0),Math.max(53.6,78*z.h/z.w));z.render()}function q0(){let r=new Set;_.traverse((L0)=>{if(L0.isMesh){if(L0.isInstancedMesh)L0.dispose();r.add(L0.geometry),r.add(L0.material)}}),r.forEach((L0)=>L0.dispose()),_.clear(),W.clear(),z.gl.dispose(),z.gl.forceContextLoss()}function A0(){z.pan.az=z.yaw=0.206,z.pitch=z.pan.el=0.31,z.pan.z=z.zoom=1}function g0(){let r=Math.min(z.ratio,Math.sqrt(900000/(z.w*z.h)),1);if(r>=z.ratio*0.95)return;z.ratio=r,z.gl.setDrawingBufferSize(z.w,z.h,r)}return{draw:U0,close:q0,lowerResolution:g0,resize:z.resize,three:!0,photoSize:z.photoSize,setNight:t,reset:A0,updateTrack:N0}}function iG(J,Q,Z){let W=null;return{three:!1,updateTrack(H,$){Z=H,Q=$,W=null},draw(H){let $=H.s/Z.length;if(!W)W=_8(J,Q,"live",$);else W($)},resize(){W=null},setNight(){},reset(){},close(){W=null}}}var jJ=null,cZ=null,vJ=()=>jJ?.name||"";function nZ(J){jJ=J}async function sZ(J,Q="GET",Z){if(location.protocol==="file:")throw Error("离线文件不连接社区");let W=new AbortController,H=setTimeout(()=>W.abort(),7000);try{let $=await fetch("/api/ride/"+J,{method:Q,signal:W.signal,credentials:"same-origin",cache:"no-store",...Z!==void 0?{body:JSON.stringify(Z),headers:{"Content-Type":"application/json"}}:{}}),K=await $.json().catch(()=>null);if(!$.ok||!K)throw Object.assign(Error(K?.error||"地图社区没有响应"),{status:$.status});return K}catch($){if(!$.status)throw Error("网络暂时不可用，仍可本机游玩");throw $}finally{clearTimeout(H)}}async function aG(){if(jJ)return;cZ??=sZ("session","POST",{}).then((J)=>nZ(J.player)).finally(()=>cZ=null),await cZ}var U1=(J)=>sZ(J);async function v9(J,Q={},Z="POST"){await aG();try{return await sZ(J,Z,Z==="POST"?Q:void 0)}catch(W){if(W.status===401)jJ=null;throw W}}var f9;function C8(J=520,Q=0.152,Z=0.045,W="sine"){if(!window.AudioContext)return;if(f9??=new AudioContext,f9.state==="suspended")f9.resume().catch(()=>{});let H=f9.createOscillator(),$=f9.createGain(),K=f9.currentTime;H.type=W,H.frequency.value=J,$.gain.value=Z,$.gain.exponentialRampToValueAtTime(0.0001,K+Q),H.connect($).connect(f9.destination),H.start(),H.stop(K+Q+0.006)}var K6={sound:!1,slow:!1,night:!1};function f$({runFor:J,onRide:Q,onDraft:Z,onEditor:W,getDraft:H,notify:$}){let K=(v)=>document.getElementById(v),Y=K("sketch"),U=Y.getContext("2d"),X=$9[0],G=2,N=!1,E=null,q=null,L=0,M=0,O=0,D=0,z=[...K("readout").querySelectorAll("b")];function _(v,g,f){let x=[Math.round(Math.abs(v)*3.6),g.toFixed(1),Math.floor(f*100)+"%"];z.forEach((c,a)=>{if(c.textContent!==String(x[a]))c.textContent=x[a]})}function P(){U.clearRect(0,0,1040,426),U.lineWidth=2,U.strokeStyle="#17655d20",U.beginPath();for(let f=1;f<21;f++)U.moveTo(f*52,0),U.lineTo(f*52,426);for(let f=1;f<9;f++)U.moveTo(0,f*52),U.lineTo(1040,f*52);U.stroke();let v=(E?.points||X.points).map(([f,x])=>[21+f*998,402-x*373]);U.beginPath(),U.strokeStyle="#ea4621",U.lineJoin=U.lineCap="round",U.lineWidth=N?6:9,v.forEach(([f,x],c)=>c?U.lineTo(f,x):U.moveTo(f,x)),U.stroke();function g(f,x){U.beginPath(),U.fillStyle=x,U.arc(...f,13,0,Math.PI*2),U.fill()}if(v.length)g(v[0],"#154f56"),g(v.at(-1),"#ec4a27")}function A(){K("classic").classList.toggle("editing",N),K("classic").classList.toggle("night",K6.night),K("islandSketch").textContent=N?"完成绘制":"画轨道",K("islandView").textContent=["第一人称","追随","全景"][G],K("islandSlow").setAttribute("aria-pressed",K6.slow),K("islandNight").setAttribute("aria-pressed",K6.night),K("islandSound").setAttribute("aria-pressed",K6.sound),K("islandMore").textContent=X.id==="draft"?"精调轨道":"地图详情",K("islandRestore").hidden=!H()||X.id==="draft"||N,K("hint").textContent=N?"在方格内一笔画出轨道 · 可画回环，绿点为起点":X.id==="draft"?"试乘到站就能发布 · 拖动场景环视":"拖动背景环视 · 也可以去地图广场坐别人的车",P()}function T(v){if(L=0,!q||K("classic").hidden||document.body.classList.contains("inride"))return;if(q.draw(J(X).frame(O),G,M?$6((v-M)/1000,0.01,0.12):0.08),M=v,v<D)L=requestAnimationFrame(T)}function w(){if(D=performance.now()+470,!L)L=requestAnimationFrame(T)}function h(){if(cancelAnimationFrame(L),L=0,q)q.close(),q=null}function V(){if(!q){let f=document.createElement("canvas");f.className="islandScene",K("studio").querySelector(".islandScene")?.remove(),K("studio").prepend(f);try{q=SJ(f,X,J(X));for(let x of["pointerdown","pointermove","wheel","pointerup"])f.addEventListener(x,(c)=>{if(x!=="pointermove"||c.buttons||c.pointerType==="touch")w()})}catch(x){console.error("Island render unavailable",x.name),f.remove(),$("3D 暂不可用，可前往地图广场")}}if(q)q.setNight(K6.night),K("islandView").hidden=K("islandNight").hidden=!q.three,q.resize(),w();let v=J(X),g=v.frame(O);_(0,g.h,g.s/v.length),A()}function k(v){let g=J(v);if(q?.updateTrack(g,v),q?.reset(),X=v,O=0,G=2,!q||!N||v.id!=="draft"||!K("classic").classList.contains("editing")){V();return}_(0,g.frame(0).h,0),K("islandMore").textContent="精调轨道",K("islandView").textContent="全景",P(),w()}function I(v){let g=Y.getBoundingClientRect();return[$6(((v.clientX-g.left)/g.width*1040-21)/998),$6((402-(v.clientY-g.top)/g.height*426)/373)]}return Y.onpointerdown=(v)=>{if(v.button!==0||E)return;if(!N){N=!0,A();return}Y.setPointerCapture(v.pointerId),E={id:v.pointerId,points:[I(v)]},P()},Y.onpointermove=(v)=>{if(!E||E.id!==v.pointerId)return;let g=I(v),f=E.points.at(-1);if(Math.hypot(g[0]-f[0],g[1]-f[1])>0.012&&E.points.length<1400)E.points.push(g),P()},Y.onpointercancel=()=>{E=null,P()},Y.onpointerup=(v)=>{if(!E||v.pointerId!==E.id)return;let g=E.points;if(E=null,g.length<5){$("线条太短，已保留上一张图"),P();return}let x={id:"draft",theme:"island",name:"",author:"你",points:S9(g.length<=144?g:Array.from({length:144},(a,n)=>g[Math.round(n/143*(g.length-1))]))};if(J(x).length>260){$("轨道超过 260 米，请减少几处弯折"),P();return}Z(x),k(x)},K("islandSketch").onclick=()=>{N=!N,E=null,A()},K("islandStart").onclick=()=>{if(E)return;if(N)N=!1,A();Q(X)},K("islandMore").onclick=()=>W(X),K("islandRestore").onclick=()=>{let v=H();if(v)N=!0,k(v)},K("islandView").onclick=()=>{G=(G+1)%3,A(),w()},K("islandSlow").onclick=()=>{K6.slow=!K6.slow,A()},K("islandNight").onclick=()=>{K6.night=!K6.night,q?.setNight(K6.night),A(),w()},K("islandSound").onclick=()=>{if(K6.sound=!K6.sound,K6.sound)C8();A()},K("restart").onclick=()=>{E=null,N=!1,K6.night=K6.slow=!1,k($9[0]),$("已恢复预设轨道")},window.addEventListener("resize",()=>{if(q)q.resize(),w()}),{show:V,leave:h,borrow(v,g){if(!q||v.id!==X.id||v.theme!==X.theme)return null;cancelAnimationFrame(L),L=0;let f=K("studio").querySelector(".islandScene");return f.id="scene",g.replaceWith(f),{canvas:f,world:q}},restore(v){v.removeAttribute("id"),K("studio").prepend(v)},stats:_,arrive(v,g){if(v.id===X.id)O=g.duration,G=2,V(),K("msg").textContent=g.ok?"抵达终点":"动能不足，开始倒滑"},clear(){if(X.id==="draft")h(),X=$9[0],O=0,N=!1}}}var D0=(J)=>document.querySelector(J),s$=(J)=>[...document.querySelectorAll(J)],I7=D0("#app"),xJ=D0("#nav"),bJ=D0("#foot"),B6=D0("#modal"),d7=D0("#riding"),S6=location.protocol==="file:",y$=location.hostname==="127.0.0.1"&&document.documentElement.hasAttribute("data-local"),rG=document.documentElement.dataset.start||"";if(S6)document.documentElement.dataset.start="";var tG=S6?`<!doctype html>
`+document.documentElement.outerHTML:null,o$="silentstar.ride.v2",i$={favorites:[],pending:{},imports:[],tickets:[],photos:{},repairs:{},draft:null},E9=new Map($9.map((J)=>[J.id,{...J}])),z7="loading",E1=null,G1=null,g9=0,Q7=new Map,fJ=new Set,yJ=!0,_0=i$;try{_0={...i$,...JSON.parse(localStorage.getItem(o$)||"{}")}}catch{yJ=!1}var oZ;function W6(J){if(clearTimeout(oZ),B6.open){let Q=B6.querySelector(".dialogNotice");if(!Q)Q=document.createElement("span"),Q.setAttribute("role","status"),Q.className="dialogNotice",B6.append(Q);Q.textContent=J,oZ=setTimeout(()=>Q.remove(),3000);return}D0("#note").textContent=J,D0("#note").classList.add("show"),oZ=setTimeout(()=>D0("#note").classList.remove("show"),2700)}function s6(){try{localStorage.setItem(o$,JSON.stringify(_0)),yJ=!0}catch{yJ=!1,W6("无法写入本机存档，此次修改只在当前页面有效")}}var X6="home",X7="popular",p9="",u7="all",X9=0,g7="stars",U9="week",hJ="sky",I8=null,U6=null,d0=null,v8=null,D7=null,Z7=null,T8=H9(),z8=new Map,h$=new WeakMap;function c7(J){let Q=h$.get(J.points);if(!Q)Q=JSON.stringify(J.points),h$.set(J.points,Q);if(!z8.has(Q)){if(z8.size>30)z8.delete(z8.keys().next().value);z8.set(Q,zJ(J.points))}return z8.get(Q)}var x$={island:{peak:72,loops:1,duration:10.316666666666666,photo:!0,top:24.687822312770393},sky:{peak:73,loops:1,duration:10.725,photo:!0,top:25.05590514085105},amber:{peak:75,loops:0,duration:8.225,photo:!0,top:25.33534639818599},star:{peak:71,loops:2,duration:11.125,photo:!0,top:23.584159165859223},moss:{peak:63,loops:0,duration:7.375,photo:!0,top:19.278802038365974},blue:{peak:70,loops:0,duration:7.908333333333333,photo:!0,top:22.948079568112526},sand:{peak:74,loops:0,duration:8.558333333333334,photo:!0,top:24.541954639908933},sea:{peak:71,loops:1,duration:10.258333333333333,photo:!0,top:23.25091146859432},plum:{peak:71,loops:0,duration:8.658333333333333,photo:!0,top:24.693566320294124}},iZ=new WeakMap;function p7(J){if(J.official&&x$[J.id])return x$[J.id];if(!iZ.has(J)){let{peak:Q,loops:Z,duration:W,photo:H,top:$}=c7(J);iZ.set(J,{peak:Q,loops:Z,duration:W,photo:H,top:$})}return iZ.get(J)}var gJ=()=>[...E9.values(),..._0.imports],QW=()=>[...E9.values()].filter((J)=>!J.private),j6=(J)=>J==="help"?I8:E9.get(J)||_0.imports.find((Q)=>Q.id===J),P8=(J)=>_0.favorites.includes(J.id),q1=(J)=>J.stars,aZ=(J)=>J.week,a$=(J)=>J.rides,b$=(J)=>!S6&&!!J&&!J.imported&&!J.repair&&J.id!=="draft";function D1(J){E9.set(J.id,J);let Q=_0.pending[J.id]??J.liked;if(Q&&!_0.favorites.includes(J.id))_0.favorites.unshift(J.id);else if(!Q)_0.favorites=_0.favorites.filter((Z)=>Z!==J.id)}function l9(J=!1){if(S6){z7="offline",A8();return}if(G1)return G1;let Q=g9;return G1=U1("catalog"+(J&&E1?"?before="+encodeURIComponent(E1):"")).then((Z)=>{if(z7="online",Z.player)nZ(Z.player);if(Q!==g9){setTimeout(()=>l9(),0);return}E1=Z.more;let W=new Set(Z.tracks.map((H)=>H.id));if(!J){for(let[H,$]of E9)if(!$.official&&!W.has(H)&&(!E1||$.mine||$.liked)&&!(B6.open&&v8?.id===H)&&!_0.pending[H])E9.delete(H)}for(let H of Z.tracks)D1(H);if(X6==="home"&&!U6){let H=j6(d9[X9]),$=D0(".heroBtns .fav");if($)$.outerHTML=f8(H)}if(s6(),!U6&&["home","mine","board"].includes(X6))if(X6==="home")G9(),A8();else A6();for(let H of Object.keys(_0.pending))if(j6(H)&&!fJ.has(H))HW(j6(H),!0)}).catch(()=>{z7="offline",A8()}).finally(()=>{G1=null}),G1}function A8(){let J=D0("#network");if(J)J.textContent=z7==="online"?"刷新地图":z7==="offline"?"离线 · 重试":"正在连接",J.classList.toggle("offline",z7==="offline");let Q=D0("#playerTag");if(Q)Q.textContent=z7==="offline"?"社区暂不可用 · 可本机试乘":vJ()||"匿名游玩 · 无需注册"}var w0=(J,Q,Z="",W="")=>`<button type="button" class="${Z}" data-a="${J}" ${W}>${Q}</button>`,ZW=(J)=>`data-id="${J.id}"`,F6=(J,Q,Z,W="",H="")=>w0(J,Z,W,ZW(Q)+" "+H),U7=(J)=>`aria-label="${i0(J)}" title="${i0(J)}"`,o6=()=>w0("close",E0("x",21),"circle close",U7("关闭")),m9=(J,Q="small")=>`<canvas class="art" data-art="${J.id}" data-kind="${Q}" aria-label="${i0(J.name)}的轨道插画" role="img"></canvas>`,pJ=(J,Q,Z)=>Q.map(([W,H])=>w0(J,H,Z===W?"sel":"",`data-val="${W}" aria-pressed="${Z===W}"`)).join(""),w8=(J,Q,Z,W,H="ticket")=>`<section class="empty"><div>${E0(H,32)}</div><h3>${J}</h3><p>${Q}</p>${Z?w0(Z,W,"btn primary"):""}</section>`;function f8(J,Q=!1){return F6("fav",J,E0("star",Q?20:19,P8(J))+(Q?"":`<span>${P8(J)?"已收藏":"收藏"}</span>`),`${Q?"circle favbtn":"btn light"} fav ${P8(J)?"on":""}`,`aria-pressed="${P8(J)}" ${U7((P8(J)?"取消收藏":"收藏")+"《"+J.name+"》")}`)}var r$=(J)=>F6("share",J,E0("share",18)+"分享","btn light");function t$(J){let Q=p7(J);return Q.loops>0?Q.loops===1?"单回环":Q.loops+" 个回环":Q.peak>=70?"大落差":"轻松游"}var y9=new Map,S8=new Set,x9=0;function e$(){x9=0;let J=performance.now();for(let Q of S8){if(S8.delete(Q),!Q.isConnected||!Q.clientWidth)continue;let Z=j6(Q.dataset.art);if(!Z)continue;let W=[Z.id,Z.version??1,Z.theme,Q.clientWidth,Q.clientHeight,devicePixelRatio].join("/"),H=y9.get(W);if(y9.delete(W),H&&!H.isConnected)H.setAttribute("aria-label",Q.getAttribute("aria-label")),Q.replaceWith(H),y9.set(W,H);else{if(Q.dataset.coverKey!==W)_8(Q,Z,Q.dataset.kind),Q.dataset.coverKey=W;y9.set(W,Q)}if(y9.size>16)y9.delete(y9.keys().next().value);if(performance.now()-J>5)break}if(S8.size)x9=requestAnimationFrame(e$)}var WW=new IntersectionObserver((J)=>{for(let{target:Q,isIntersecting:Z}of J){if(!Z)continue;if(WW.unobserve(Q),Q.isConnected)S8.add(Q)}if(!x9&&S8.size)x9=requestAnimationFrame(e$)},{rootMargin:"150px 0px"});function JK(){if(WW.disconnect(),S8.clear(),x9)cancelAnimationFrame(x9);x9=0}function O1(J=document){for(let Q of J.querySelectorAll("[data-art]")){if(Q.closest(".mapCard")){WW.observe(Q);continue}let Z=j6(Q.dataset.art)||[v8,D7?.m,d0?.map,Z7].find((W)=>W&&W.id===Q.dataset.art);if(Z)_8(Q,Z,Q.dataset.kind)}}function i6(J,Q=""){if(D0("#note").classList.remove("show"),!B6.open)B6.showModal(),document.body.classList.add("lock");B6.className=Q,B6.innerHTML=J,B6.scrollTop=0,O1(B6);let Z=B6.querySelector("[autofocus],.primary,button");if(Z)Z.focus({preventScroll:!0})}function P7(){if(B6.open)B6.close();B6.innerHTML="",document.body.classList.remove("lock")}function q7(J,Q={}){if(U6)return;if(X6==="classic"&&J!=="classic")N9.leave(),b9=null,d7.replaceChildren();if(D0("#note").classList.remove("show"),P7(),X6=J,J==="board")U9=Q.board||"week",hJ=Q.id||"sky";if(J==="mine")g7=Q.tab||"stars";if(J==="repair"&&(!Z7||H9()!==T8||Q.reset))T8=H9(),Z7=k8(C7,T8);if(J==="home"&&!Q.keep)p9="",u7="all",X7="popular";let Z=new URL(location.href);if(Z.hash="",J==="classic")Z.searchParams.delete("view");else Z.searchParams.set("view",J==="home"?"discover":J);if(!S6)history.replaceState(null,"",Z);if(A6(),window.scrollTo({top:0,behavior:"instant"}),["home","mine","board"].includes(J))l9()}function eG(){let J=[["home","compass","地图广场"],["repair","flag","每日修轨"],["board","cup","排行榜"],["mine","ticket","我的票夹"]],Q=J.find((Z)=>Z[0]===X6)?.[2]||"画轨道";document.title=`${Q} · 手绘过山车`,xJ.innerHTML=`<div class="wrap navbox">
 ${w0("classic",`<span class="brandIcon">${E0("logo",30)}</span><span>手绘过山车<small>返回海岛</small></span>`,"brand",U7("返回海岛"))}
 <nav aria-label="主导航">${J.map(([Z,W,H])=>w0(Z,E0(W,19)+H,Z===X6?"current":"",Z===X6?'aria-current="page"':"")).join("")}</nav>
 <div class="navActions">${w0("import",E0("import",19)+"<span>导入地图码</span>","import-btn",U7("导入地图码"))}
 ${w0("new",E0("draw",18)+"画轨道","btn primary new")}</div></div>`,bJ.innerHTML=`<div class="wrap foot"><span>${E0("logo",21)} 手绘过山车 <i> / </i> <b>轨道乐园</b></span><span id="playerTag">${i0(vJ())||"匿名游玩 · 无需注册"}</span>${w0("info","玩法说明 "+E0("right",14),"link")}</div>`,I7.className="wrap "+X6}function A6(){JK();let J=X6==="classic";if(D0("#classic").hidden=!J,xJ.hidden=I7.hidden=bJ.hidden=J,document.body.classList.toggle("island",J),J){N9.show(),YK(),document.title="手绘过山车 · Silent Star";return}if(eG(),A8(),X6==="home")QE();else if(X6==="board")GE();else if(X6==="repair")DE();else if(X6==="mine")EE();else if(X6==="studio")OE();O1(I7)}var d9=["sky","amber","star"];function QK(){let J=j6(d9[X9]),Q=p7(J);return`<section id="feature" class="hero">
  ${m9(J,"hero")}
  <div class="heroCopy">
   <div class="kicker"><span class="recommend">${E0("sparkle",16)} 编辑精选</span><span class="dotted"></span> <span class="serial">NO. 0${X9+1}</span></div>
   <h1>${i0(J.name)}</h1>
   <div class="credit">${Y1(J.author,25)} <strong>${i0(J.author)}</strong><span>绘制</span><i></i>${t$(J)}</div>
   <div class="meta"><span>${E0("speed",17)} ${Q.peak} km/h</span><span>${E0("clock",17)} ${Q.duration.toFixed(1)} 秒</span><span>${E0("mountain",18)} ${Q.top.toFixed(1)} m</span></div>
   <div class="row heroBtns">${F6("ride",J,E0("play",21)+"开始乘坐","btn primary big")}${f8(J)}${F6("detail",J,"详情 "+E0("right",14),"link detailLink")}</div>
  </div>
  <div class="pager">${w0("prev",E0("left",17),"circle",U7("上一张精选地图"))}<span>${d9.map((Z,W)=>w0("pick","",W===X9?"chosen":"",`data-val="${W}" ${U7("精选地图 "+(W+1))}`)).join("")}</span>${w0("next",E0("right",17),"circle",U7("下一张精选地图"))}</div>
 </section>`}function JE(J){let Q=p7(J);return`<article class="mapCard">
  ${F6("detail",J,`<div class="cover">${m9(J)}<span class="chip">${E0(Q.loops?"loop":Q.peak>=70?"speed":"sun",15)} ${t$(J)}</span><span class="duration">${Q.duration.toFixed(1)} s</span></div>
  <div class="mapCopy"><div class="mapTitle"><h3>${i0(J.name)}</h3>${J.private?"<small>仅链接</small>":J.parent?"<small>改画</small>":""}</div>
  <div class="byline">${Y1(J.author,22)}<span>${i0(J.author)}</span>
   <div><span title="乘坐次数">${E0("play",15)}${j9(a$(J))}</span> <span title="收藏人数">${E0("star",15)}<em data-stars="${J.id}">${j9(q1(J))}</em></span></div></div></div>`,"cardOpen",U7("查看地图 "+J.name))}
  ${f8(J,!0)}
 </article>`}function ZK(J,Q="没找到匹配的地图",Z="试试其他地图名或作者昵称。",W="reset",H="查看全部"){return J.length?`<div class="cards">${J.map(JE).join("")}</div>`:w8(Q,Z,W,H,"compass")}var g$=new WeakMap;function G9(J=!0){let Q=QW().filter((H)=>[H.name,H.author,H.parent||""].join(" ").toLowerCase().includes(p9.trim().toLowerCase())&&(u7==="all"||(u7==="loop"?p7(H).loops:u7==="gentle"?p7(H).peak<70&&!p7(H).loops:p7(H).peak>=70&&!p7(H).loops)));if(X7==="latest")Q.sort((H,$)=>$.order-H.order);if(X7==="popular")Q.sort((H,$)=>aZ($)-aZ(H)||Number(H.official)-Number($.official)||(H.official?0:$.order-H.order));if(X7==="saved")Q.sort((H,$)=>q1($)-q1(H)||$.order-H.order);if(!p9&&u7==="all"&&X7==="popular")Q.sort((H,$)=>Number(H.id===d9[X9])-Number($.id===d9[X9]));let Z=D0("#gallery"),W=ZK(Q)+(E1?w0("more","加载更多地图","btn outline loadmore"):"");if(g$.get(Z)===W)return;if(JK(),g$.set(Z,W),Z.innerHTML=W,J)O1(D0("#gallery"))}function QE(){I7.innerHTML=QK()+`<div class="shelf">
 <h2>大家画的轨道<button id="network" data-a="refresh" class="demo">刷新地图</button></h2>
 <div id="sort" class="tabs texttabs">${pJ("sort",[["popular","本周热门"],["latest","最新发布"],["saved","收藏最多"]],X7)}</div>
 <div class="filters"><label class="search">${E0("search",17)}<input type="search" id="query" placeholder="搜索地图或作者" aria-label="搜索地图或作者" value="${i0(p9)}"></label>
 <label class="select">${E0("edit",16)}<select id="tag" aria-label="轨道类型">${[["all","全部类型"],["loop","有回环"],["fast","大落差"],["gentle","轻松游"]].map(([J,Q])=>`<option ${J===u7?"selected":""} value="${J}">${Q}</option>`).join("")}</select>${E0("down",14)}</label></div>
 </div><div id="gallery"></div>`,G9(!1),A8(),D0("#query").oninput=(J)=>{p9=J.target.value,G9()},D0("#tag").onchange=(J)=>{u7=J.target.value,G9()}}async function HW(J,Q=!1){if(fJ.has(J.id))return;fJ.add(J.id);let Z=_0.pending[J.id];try{let W=await v9("favorites/"+J.id,{},Z?"PUT":"DELETE");if(_0.pending[J.id]===Z)delete _0.pending[J.id];g9++,D1(W.track),z7="online";for(let H of s$(`[data-stars="${J.id}"]`))H.textContent=j9(q1(W.track));if(X6==="board"&&U9==="week")A6();if(X6==="home"&&X7==="saved")G9();if(!Q)W6(Z?"已放进「我的票夹 · 收藏」":"已取消收藏")}catch(W){if(W.status===404)delete _0.pending[J.id],E9.delete(J.id),_0.favorites=_0.favorites.filter((H)=>H!==J.id);if(!Q)W6(W.status===404?W.message:"已保留本机选择，联网后重试")}finally{if(s6(),fJ.delete(J.id),A8(),_0.pending[J.id]!==void 0&&_0.pending[J.id]!==Z)HW(J,!0)}}function ZE(J){let Q=P8(J);if(_0.favorites=Q?_0.favorites.filter((Z)=>Z!==J.id):[J.id,..._0.favorites],b$(J))_0.pending[J.id]=!Q;s6();for(let Z of s$(`.fav[data-id="${J.id}"]`))Z.outerHTML=f8(J,Z.classList.contains("favbtn"));if(X6==="mine"&&g7==="stars"||X6==="board"&&U9==="week")A6();if(b$(J))HW(J);else W6(Q?"已取消收藏":"已收藏在本机")}function WK(){i6(`<div class="pad">${o6()}<div class="over">DRAW YOUR RIDE · 玩法说明</div><h2>挑一张图，坐进画里</h2><div class="instructions">
 <p><b>自由乘坐</b>　试试切换第一人称、追随和全景。支持慢动作，抵达终点就能获得一张车票。</p>
 <p><b>抓拍挑战</b>　在地图详情选择挑战。指示点经过圆心时，点击快门或按空格键，一程共三次机会。</p>
 <p><b>每日修轨</b>　只改第二个坡，尽量保留它的高度。试着用比昨天更少的次数找到极限。</p>
 <p><b>画轨道</b>　从左到右画一笔，先高后低容易成功。也能从其他地图点「改画」，试乘通过后发布。</p>
 <p><b>游戏存档</b>　开始乘坐、收藏或发布时，服务器会为此浏览器分配匿名昵称和存档 Cookie。公开的作品和挑战成绩会显示昵称。草稿、照片和车票只存在本机，清除浏览器数据可能失去存档与作品管理权限。</p></div>${w0("close","知道了","btn primary full")}</div>`,"narrow")}function m7(J,Q="free"){v8=J;let Z=c7(J),W=Q==="photo"&&Z.photo,H=Q7.get("photo/"+J.id)?.rows[0];i6(`<div class="detailCover">${m9(J)}${o6()}</div><div class="pad detailPad">
 <div class="detailTitle"><h2>${i0(J.name)}</h2><div class="row">${f8(J)}${r$(J)}</div></div>
 <div class="credit">${Y1(J.author,25)}<b>${i0(J.author)}</b> <i></i> ${j9(a$(J))} 次乘坐 <i></i> <span data-stars="${J.id}">${j9(q1(J))}</span> 人收藏</div>
 <p class="description">${i0(J.desc)}${J.private?"仅链接地图 · 不在广场展示。":""}${J.mine&&!J.private?"已有 "+J.remixes+" 个公开改画":""}${J.parent?` <span>改画自《${i0(J.parent)}》</span>`:""}</p>
 <div class="stats">${lJ([["最高时速",Z.peak,"km/h"],["最高点",Z.top.toFixed(1),"m"],["全程用时",Z.duration.toFixed(1),"秒"],["回环",Z.loops,"个"]])}</div>
 <div class="two modes">
 ${F6("free",J,`${E0("play")}<span><b>自由乘坐</b><small>切视角、慢放看风景</small></span>`,W?"":"sel",`aria-pressed="${!W}"`)}
 ${F6("photo",J,`${E0("camera")}<span><b>抓拍挑战</b><small>${Z.photo?"三个瞬间，满分 3000":"全程不足 6.5 秒"}</small></span>`,W?"sel":"",Z.photo?`aria-pressed="${W}"`:"disabled")}
 </div>
 ${W?`<div class="helper">圆点进入取景圈后点快门，越靠中心分越高。${H?`<br>当前最高 ${H.value} 分 · ${i0(H.name)}`:""} ${J.imported||S6?"本机副本仅记录个人最佳。":F6("mapBoard",J,"查看本图榜单","link")}</div>`:""}
 <div class="row stretch">${J.private?"":F6("edit",J,E0("draw",17)+"改画一版","btn outline")}${F6(W?"shoot":"ride",J,E0(W?"camera":"play",19)+(W?"开始抓拍":"开始乘坐"),"btn primary big grow")}</div>
 ${J.mine||J.imported?F6("remove",J,E0("trash",15)+(J.mine?"收回我的地图":"移除导入地图"),"dangerlink"):J.official?"":F6("report",J,"举报此图","dangerlink")}
 </div>`,"detail")}function lJ(J){return J.map(([Q,Z,W])=>`<div><span>${Q}</span><b>${Z}<small> ${W||""}</small></b></div>`).join("")}function WE(J){let Q=new URL(location.href);return Q.search="",Q.hash="",Q.hash=J.imported?"code="+b7(J):"map="+J.id,Q.href}var rZ=null;function HK(J,Q=!1){if(!y$&&!S6)return"";return rZ={map:J,repair:Q},`<p class="description">${y$?"本机地址只在这台电脑有效。":""}发给其他设备时，下载可玩的 HTML 副本。副本可以再次转发，不含其他存档。</p>${w0("downloadRoute",E0("save")+"下载可玩网页","btn primary full")}`}async function HE(J){if(!rZ)return;let{map:Q,repair:Z}=rZ,W=b7(Q);if(!/^RIDE1-[A-Za-z0-9_-]{12,3000}$/.test(W)){W6("轨道数据无效");return}J.disabled=!0;try{let H=tG||await fetch("/ride-local-shell").then((Y)=>Y.text());if(!H.includes('data-start=""'))throw Error();let $=H.replace('data-start=""','data-start="'+(Z?"help=":"code=")+W+'"'),K=document.createElement("a");K.href=URL.createObjectURL(new Blob([$],{type:"text/html;charset=utf-8"})),K.download="过山车-"+(Z?"求修-":"")+Q.name.replace(/[^\p{L}\p{N}_-]/gu,"_")+".html",K.click(),setTimeout(()=>URL.revokeObjectURL(K.href),1e4)}catch{W6("无法生成副本，请重新打开本地游戏再试")}finally{J.disabled=!1}}function $E(J){v8=J,i6(`<div class="pad">${o6()}<div class="over">MAP PASS · 地图分享</div><h2>把这趟车送给朋友</h2>
 <div class="smallart">${m9(J)}</div><h3>${i0(J.name)}</h3>
 <p class="description">${S6?"仅在本地保存，未连接社区。":J.private?"仅链接地图不会出现在广场，拿到链接的人都可以乘坐或转发。":J.imported?"这是独立副本，好友打开链接就能乘坐。":"朋友打开链接，点一次就能坐到这条轨道。"}</p>
 ${HK(J)}
 <div class="copyrow" ${S6?"hidden":""}><input readonly id="linkbox"  aria-label="地图链接" type="text" value="${i0(WE(J))}">${w0("copyLink",E0("copy",17)+"复制链接","btn primary")}</div>
 <p class="description">也可以单独分享地图码。地图码包含这条轨道的副本，原作收回后仍然可用。</p>
 <textarea readonly aria-label="地图码" id="codebox" spellcheck="false">${b7(J)}</textarea>
 <div class="row stretch">${F6("detail",J,"返回地图","btn outline")}${w0("copy",E0("copy")+"复制地图码","btn dark grow")}</div></div>`,"narrow")}function KE(J){i6(`<div class="pad">${o6()}<h2>举报地图</h2><p class="description">《${i0(J.name)}》将提交给站主审核，举报人不会公开。</p><div class="reasons">
 ${[["title","名称不当"],["drawing","图形不当"],["copy","冒用原作"],["other","其他问题"]].map(([Q,Z])=>F6("sendReport",J,Z,"btn outline",`data-val="${Q}"`)).join("")}</div></div>`,"narrow")}async function YE(J,Q){try{await v9("tracks/"+J.id+"/report",{reason:Q}),P7(),W6("已提交给站主审核")}catch(Z){W6(Z.message)}}function XE(){i6(`<div class="pad">${o6()}<div class="over">MAP PASS · 地图码</div><h2>导入朋友的轨道</h2>
 <p class="description">粘贴 RIDE1- 开头的完整地图码。通过试乘检查后，地图会存进本机票夹。</p>
 <textarea autofocus aria-label="粘贴地图码" id="codebox" maxlength="3020" spellcheck="false" placeholder="RIDE1-…"></textarea>
 <p id="codeError" class="error" role="alert"></p>
 ${w0("restore",E0("import")+"导入地图","btn primary full")}</div>`,"narrow")}function UE(){try{let J=IJ(D0("#codebox").value),Q=gJ().find((Z)=>b7(Z)===b7(J));if(Q)J=Q;else _0.imports.unshift(J),s6();if(q7("mine",{tab:Q?J.mine?"maps":J.imported?"imports":"recent":"imports"}),Q&&!J.mine&&!J.imported)q7("home");m7(J),W6(Q?"已为你打开现有地图":"已导入到我的票夹")}catch(J){D0("#codeError").textContent=J.message}}async function p$(J=!1){let Q=D0(J?"#linkbox":"#codebox");try{await navigator.clipboard.writeText(Q.value),W6(J?"地图链接已复制":"地图码已复制")}catch{Q.focus(),Q.select();let Z=!1;try{Z=document.execCommand("copy")}catch{}W6(Z?"已复制":"已选中，请手动复制")}}var l$={};async function $K(J,Q=!1){let[Z,W]=J.split("/"),H=Q7.get(J);if(!Q&&H&&(H.pending||Date.now()-H.at<30000))return;let $=Z==="photo"?j6(W):null,K={rows:H?.rows||[],pending:!0,at:Date.now(),hidden:!0};Q7.set(J,K);try{if($?.imported)throw Error("本机地图没有公共榜单");let Y=await U1("boards?mode="+Z+(Z==="photo"?"&id="+encodeURIComponent(W):""));if(Q7.get(J)!==K)return;Q7.set(J,{...Y,at:Date.now()})}catch(Y){if(Q7.get(J)!==K)return;Q7.set(J,{rows:[],error:Y.message,at:Date.now(),hidden:!0})}if(X6==="board"&&!U6)A6()}function d$(J,Q){return Q.rank||J.findIndex((Z)=>Z.value===Q.value)+1}function GE(){let J=H9(),Q=U9==="week",Z=U9==="fix",W=gJ().filter((q)=>!q.imported&&p7(q).photo),H=W.find((q)=>q.id===hJ)||W.find((q)=>q.id==="sky"),$=Z?"fix/"+J:"photo/"+H.id;if(!Q)$K($);let K=Q7.get($)||{rows:[]},Y=Q?QW().map((q)=>({m:q,name:q.name,value:aZ(q)})).filter((q)=>q.value>0).sort((q,L)=>L.value-q.value||q.m.id.localeCompare(L.m.id)).slice(0,50):K.rows,U=Z&&K.hidden,X=Q?"本周有效收藏":Z?"第二坡高度":"抓拍得分",G=Q?w0("new",E0("draw",17)+"画一条轨道","btn primary"):Z?w0("repair",E0("flag",17)+"去修轨","btn primary"):F6("shoot",H,E0("camera",18)+"挑战本图","btn primary"),N=Q?"本周完整乘坐后仍收藏的独立乘客数。每人每图只计一次，作者本人不计入。":Z?`${J} · 顺利到站后按第二坡高度排名。${U?"为保留解题乐趣，修到极限后才显示别人的高度。":"已修到极限，全部高度解锁。"}`:"每个抓拍点最高 1000 分，取一趟内三次的总分。每张地图独立排名，只保留个人最佳。",E=Y.find((q)=>q.mine);if(I7.innerHTML=`<div class="heading"><div><h1>排行榜</h1><p>真实乘坐与挑战纪录 · 只保留个人最高分，同分并列。</p></div>${G}</div>
 <div class="panel"><div class="panelHead"><div class="tabs">${pJ("boardtab",[["week","地图周榜"],["fix","今日修轨"],["photo","单图抓拍"]],U9)}</div>
 ${Q||Z?`<span class="period">${E0("clock",16)} 北京时间 · ${Z?"每天":"每周一"} 00:00 更新</span>`:`<label class="select">${E0("grid",17)}<select id="boardMap" aria-label="选择抓拍地图">${W.map((q)=>`<option value="${q.id}" ${q.id===H.id?"selected":""}>${i0(q.name)}</option>`).join("")}</select>${E0("down",15)}</label>`}</div>
 <div class="rule">${N} 同分并列。${E?`<strong class="selfstat">你排第 ${d$(Y,E)} 名 · ${Z?(E.value/10).toFixed(1)+" m":E.value+" 分"}</strong>`:""}</div>
 <div class="ranking ${Q?"wide":""}"><div class="rankrow labels"><span>排名</span><span>${Q?"地图 / 创作者":"玩家"}</span><span>${X}</span>${Q?"<span>试乘</span>":""}</div>
 ${Y.map((q)=>{let L=d$(Y,q),M=q.m;return`<div class="rankrow ${q.mine?"self":""}">
 <div><span class="rank place${L}">${L}</span></div>
 ${Q?F6("detail",M,`<span class="tinyart">${m9(M)}</span><span><strong>${i0(M.name)}</strong><small>${i0(M.author)}</small></span>`,"rankTitle"):`<div class="rankTitle">${Y1(q.name,35)}<strong>${i0(q.name)}</strong>${q.mine?'<small class="local">个人最佳</small>':""}</div>`}
 <strong class="value">${U&&!q.mine?'<span class="masked">暂不揭晓</span>':Z?(q.value/10).toFixed(1)+" m":j9(q.value)+(Q?" 人":" 分")}</strong>
 ${Q?F6("ride",M,E0("play",17),"circle",U7("乘坐 "+M.name)):""}</div>`}).join("")}
 ${Y.length?"":Q?w8(z7==="offline"?"榜单暂不可用":"本周还没有有效收藏","坐完一条喜欢的路线，再点亮收藏星标。","home","去选地图","star"):K.pending?'<p class="description">正在读取成绩…</p>':K.error?w8("暂时读不到成绩",i0(K.error),"reloadBoard","重试"):Z?w8("今天还没人修通","调低第二个坡，成为今天第一位修好它的人。","repair","去修轨","flag"):w8("还没有抓拍成绩","精准按下快门，留下这张图的第一个成绩。","shootSelected","去抓拍","camera")}
 </div></div>`,D0("#boardMap"))D0("#boardMap").onchange=(q)=>{hJ=q.target.value,A6()}}function EE(){let J=_0.favorites.map(j6).filter(Boolean),Q=gJ().filter(($)=>$.mine).sort(($,K)=>K.order-$.order),Z=g7==="stars"?J:g7==="maps"?Q:_0.imports,W=Object.values(_0.tickets).filter(($)=>$.repair||j6($.id)),H="";if(g7==="recent")H=W.length?`<div class="tickets">${W.map(($)=>{let K=j6($.id);return`<div class="pass"><div class="row"><span>${E0("ticket",20)} ${$.repair?"修轨纪念票":$.photo?"抓拍纪念票":"乘车纪念票"}</span><small>${i0($.day)}</small></div><h3>${i0($.name)}</h3><p>${$.peak} km/h · ${$.duration} 秒 · ${$.repair?`第二坡 ${($.repair/10).toFixed(1)} m`:$.photo?`抓拍 ${$.score} 分`:"顺利到站"}</p><div class="passstub">${$.repair?w0("repair","今日修轨 "+E0("right",16),"link"):F6("detail",K,"再坐一次 "+E0("right",16),"link")} ${w0("download",E0("save",16)+"保存车票","link",`data-val="${$.serial}"`)}</div></div>`}).join("")}</div>`:w8("第一张车票，等你上车","到站后会自动留下一张纪念票，最多保留最近 30 趟。","home","去选一趟");else H=ZK(Z,...g7==="stars"?["还没有收藏","点击地图上的星星，随时回来再坐一趟。","home","去地图广场"]:g7==="maps"?["暂时没有发布的地图","画一条轨道，通车后就能发布到广场。","new","去画轨道"]:["还没有导入地图","把朋友的地图码粘贴进来，就能坐上同一条轨道。","import","导入地图码"]);I7.innerHTML=`<div class="heading"><div><h1>我的票夹</h1><p>${i0(vJ())||"匿名乘客"} · 收藏和作品跟随本浏览器身份，草稿和车票只存于本机。</p></div>${w0("import",E0("import",17)+"导入地图码","btn outline")}</div>
 ${_0.draft?`<div class="draft"><span>${E0("draw",20)} <strong>${i0(_0.draft.name||"未命名轨道")}</strong> · 未发布的草稿</span><div class="row">${w0("deleteDraft","舍弃","link")}${w0("resume","继续绘制","btn dark small")}</div></div>`:""}
 <div class="tabs mineTabs">${pJ("minetab",[["stars","收藏 "+J.length],["maps","我的作品 "+Q.length],["imports","已导入 "+_0.imports.length],["recent","车票 "+W.length]],g7)}</div>${H}`}function tZ(J,Q,Z,W,H=""){i6(`<div class="pad">${o6()}<h2>${J}</h2><p class="description">${Q}</p><div class="row stretch">${w0("close","取消","btn outline")}${w0(Z,W,"btn primary grow",H)}</div></div>`,"narrow")}async function NE(J){if(J.mine)try{await v9("tracks/"+J.id,{},"DELETE")}catch(Q){W6(Q.message);return}_0.favorites=_0.favorites.filter((Q)=>Q!==J.id),_0.imports=_0.imports.filter((Q)=>Q.id!==J.id),_0.tickets=_0.tickets.filter((Q)=>Q.id!==J.id),delete _0.photos[J.id],delete _0.pending[J.id],g9++,E9.delete(J.id),Q7.delete("photo/"+J.id),s6(),P7(),A6(),W6(J.mine?"作品已收回，原链接失效":"已从本机移除")}async function qE(J){let Q=j6(J.id)||k8(J.repair,J.day),Z=document.createElement("canvas"),W=Z.getContext("2d"),H=J.photos?.some(Boolean),$=H?220:0;Z.width=1150,Z.height=950+$,W.fillStyle="#fff9e8",W.fillRect(0,0,1150,Z.height);let K=document.createElement("canvas");K.width=1150,K.height=487,_8(K,Q,"export"),W.drawImage(K,0,0);let Y=(X,G,N,E,q="#183939",L=650,M=960)=>{W.fillStyle=q,W.font=L+" "+E+'px "PingFang SC","Microsoft YaHei",sans-serif',W.fillText(X,G,N,M)};if(Y("手绘过山车    /    DRAW YOUR RIDE",64,572,29,"#c54526"),Y(J.day,865,570,26,"#5c746d",510),Y(J.name,60,668,61),Y(`${J.peak} km/h     ·     ${J.duration} 秒     ·     ${J.repair?"第二坡 "+(J.repair/10).toFixed(1)+" m":J.photo?"抓拍 "+J.score+" 分":"顺利到站"}`,65,746,37),H){for(let X=0;X<3;X++){let G=64+X*346,N=J.photos[X];if(W.fillStyle="#dfeadf",W.fillRect(G,786,330,186),N?.startsWith("data:image/jpeg;base64,")){let E=new Image;E.src=N;try{await E.decode(),W.drawImage(E,G,786,330,186)}catch{Y("画面未保存",G+76,892,28)}}else Y("错过这拍",G+96,892,28);W.fillStyle="#133933df",W.fillRect(G+12,922,128,38),Y("0"+(X+1)+" / "+(J.shots[X]||0),G+23,949,21,"#fff9e6")}W.translate(0,$)}W.strokeStyle="#c5cbbb",W.setLineDash([12,10]),W.lineWidth=3,W.beginPath(),W.moveTo(0,800),W.lineTo(1150,800),W.stroke(),Y("纪念乘车票    /    "+(Q.parent?"改画自《"+Q.parent+"》":J.repair?"每日修轨":Q.author+" 绘制"),63,886,26,"#49605d",550,660),Y("NO.  "+J.serial.toUpperCase(),810,887,25,"#49605d",600,290);let U=document.createElement("a");U.download="过山车纪念票-"+J.serial+".png",U.href=Z.toDataURL("image/png"),U.click()}var dJ=(J)=>J.map((Q)=>[...Q]),u$=(J,Q,Z)=>J.map(([W,H],$)=>`${$?"L":"M"}${(W*Q).toFixed(2)} ${((1-H)*Z).toFixed(2)}`).join(" ");function F1(J,Q,Z={}){let W=1000,H=410,$=Q==="repair",K=Q==="move",Y=u$(J,W,H),U=J.map(([X,G],N)=>{let E=N===0||N===J.length-1,q=$&&N===mZ;if(!q&&!E&&!K)return"";let L=X*W,M=(1-G)*H,O=N===0?"#136456":E?"#ee5427":q?"#e74c25":"#137c79";return`<g transform="translate(${L} ${M})">
  ${q?`<path d="M0 ${-M} V${H-M}" stroke="#cb4425" stroke-width="2" stroke-dasharray="7 6"/>
  <circle r="25" fill="#f15d2d40"/><path d="M-7 -32L0 -39L7 -32M-7 32L0 39L7 32" stroke="#be4018" stroke-width="4" fill="none"/>`:""}
  <circle r="${q?16:E?12:J.length>36?4:8}" fill="${O}" stroke="#fffef8" stroke-width="${q||E?4:2}"/>
  ${q?`<rect x="24" y="-18" width="140" height="43" rx="10" fill="#173936"/><text x="94" y="12" text-anchor="middle" font-size="26" font-weight="bold" fill="white">${(Z.value/10).toFixed(1)} m</text>`:""}</g>`}).join("");return`<svg viewBox="0 0 1000 410" preserveAspectRatio="none" aria-hidden="true">
 ${Z.ghost?`<path d="${u$(Z.ghost,W,H)}" fill="none" stroke="#a5afa6" stroke-width="5" stroke-dasharray="10 10"/>`:""}
 <path d="${Y}" fill="none" stroke="#fff7df" stroke-linejoin="round" stroke-linecap="round" stroke-width="13"/>
 <path d="${Y}" fill="none" stroke="#e9522b" stroke-linejoin="round" stroke-linecap="round" stroke-width="7"/>
 ${U}</svg>`}function DE(){let J=Z7,Q=J.day,Z=_0.repairs[Q];I7.innerHTML=`<div class="heading"><div><div class="over">每日修轨　/　${Q}</div><h1>救救第二个坡</h1><p>大家拿到同一条坏轨道。只调第二个坡，顺利到站后，坡顶越高排名越靠前。</p></div>${w0("fixBoard",E0("cup",17)+"今日排名","btn outline")}</div>
 <section class="workbench"><div class="drawpanel">
 <div class="deskTop"><b>${E0("edit",18)} 拖动橙色圆点调整高度</b>${w0("factory",E0("repeat",15)+"恢复原图","link")}</div>
 <div class="paper"><div id="paper" class="fixboard" aria-label="上下拖动第二个坡的坡顶"></div></div>
 <div class="legend"><span><i></i>起点</span><span><i></i>终点</span><span class="dash">原始坡度</span><span>每次可调 0.1 米</span></div>
 <div class="sliderbox">${w0("lower",E0("minus",18),"circle",U7("降低 0.1 米"))}<input aria-label="第二个坡高度，单位分米" type="range" id="height" min="${PJ}" max="${C7}" step="1" value="${J.repair}">${w0("higher",E0("add",18),"circle",U7("升高 0.1 米"))}<output id="reading"></output></div>
 </div><aside class="sidepanel">
 <div class="over">TODAY'S CHALLENGE</div><h3>还能再高一点吗？</h3>
 <div class="goal">${E0("flag",23)}<div>修好后尽量保留高度<small>第一次试乘可以先让它倒滑，看看卡在哪儿。</small></div></div>
 <div class="stats">${lJ([["原始高度",(C7/10).toFixed(1),"m"],["个人最佳",Z?(Z/10).toFixed(1):"—",Z?"m":""]])}</div>
 <p class="description">试乘次数不限，只保留当天最好成绩。同一高度并列。北京时间零点换题。</p>
 ${w0("testFix",E0("play")+"开始试乘","btn primary big full")}
 </aside></section>`;let W=D0("#height"),H=D0("#paper");W.oninput=()=>j8(+W.value),H.onpointerdown=(K)=>{if(K.button!==0)return;let Y=H.getBoundingClientRect();if(Math.abs(K.clientX-Y.left-Y.width*0.66)>Math.max(52,Y.width*0.16)){W6("只能调整第二个坡的橙色圆点");return}H.setPointerCapture(K.pointerId),$(K)};function $(K){let Y=H.getBoundingClientRect();j8(Math.round(26.5+230*(1-(K.clientY-Y.top)/Y.height)))}H.onpointermove=(K)=>{if(H.hasPointerCapture(K.pointerId))$(K)},j8(J.repair)}function j8(J){Z7=k8($6(J,PJ,C7),T8),D0("#height").value=Z7.repair,D0("#reading").textContent=(Z7.repair/10).toFixed(1)+" m",D0("#paper").innerHTML=F1(Z7.points,"repair",{value:Z7.repair,ghost:k8(C7,T8).points})}function N1(J,Q=!1){if(_0.draft&&!Q){v8=J,i6(`<div class="pad">${o6()}<h2>还有一份本机草稿</h2><p class="description">《${i0(_0.draft.name||"未命名轨道")}》尚未发布。开始新图会替换这份草稿。</p>
  <div class="row stretch">${w0("replace",J?"替换为改画":"重新画一张","btn outline",J?ZW(J):"")}${w0("resume","继续草稿","btn primary grow")}</div></div>`,"narrow");return}if(d0={map:{id:"draft",theme:J?.theme||"alpine",name:"",author:"你",parent:J?.name||"",parentId:J?.help||J?.imported?"":J?.id||"",help:!!J?.help,points:J?dJ(J.points):[]},undo:[],mode:J?"move":"draw",dirty:!1},J)l7();q7("studio")}function $W(){d0={map:structuredClone(_0.draft),undo:[],mode:_0.draft.points.length?"move":"draw",dirty:!1},q7("studio")}function l7(){if(!d0)return;let J=d0.map;if(!J.points.length&&!J.name&&!J.parent)_0.draft=null;else _0.draft=structuredClone(J);s6()}function h9(){let J=d0.map,Q=J.points;D0("#paper").innerHTML=Q.length?F1(Q,d0.mode):`<div class="blankSketch">${E0("draw",28)}<b>从左往右，画一条起伏的线</b><span>第一个坡高一些，第二个坡低一些</span></div>`,D0("#try").disabled=Q.length<5,D0("#undo").disabled=!d0.undo.length,D0("#clear").disabled=!Q.length;let Z=Q.length>=5&&d0.dirty===!1?c7(J):null;D0("#pred").innerHTML=lJ([["长度",Z?Math.round(Z.length):"—",Z?"m":""],["最高点",Z?Z.top.toFixed(1):"—",Z?"m":""],["回环",Z?Z.loops:"—",Z?"个":""]]),D0("#mode").innerHTML=pJ("pen",[["draw",E0("draw",15)+"一笔画"],["move",E0("edit",15)+"调形状"]],d0.mode),D0("#paper").className=d0.mode,D0("#drawHint").textContent=d0.mode==="draw"?"落笔会重画整条线，随时可撤销":"拖动轨道附近的点调整形状"}function eZ(J){if(d0.undo.push(dJ(J)),d0.undo.length>20)d0.undo.shift()}function OE(){let J=d0.map;I7.innerHTML=`<div class="heading"><div><h1>${J.help?"帮朋友修轨道":J.parent?"改画一版":"画一条轨道"}</h1><p>${J.help?"拖动坡顶降低高度，试乘通过后把修好的副本发回去。":J.parent?"来自《"+i0(J.parent)+"》，试乘、发布都不会覆盖原作。":"用鼠标或手指画一笔，试乘到站后就能发布。"}</p></div>${w0("mine",E0("ticket",17)+"我的票夹","btn outline")}</div>
 <section class="workbench"><div class="drawpanel">
  <div class="deskTop"><div id="mode" class="tabs"></div><div class="row">${w0("undo",E0("redo",17)+"撤销","link",'id="undo"')}${w0("clear",E0("trash",16)+"清空","link",'id="clear"')}</div></div>
  <div class="paper"><div id="paper" aria-label="手绘轨道区"></div></div>
  <div class="legend"><span><i></i>起点</span><span><i></i>终点</span><span id="drawHint"></span></div>
  <div class="row samples"><b>从模板开始</b>${["moss","sky","star"].map(($,K)=>w0("sample",["小山坡","大回环","双回环"][K],"btn outline small",`data-id="${$}"`)).join("")}</div>
 </div><aside class="sidepanel studioform"><label for="routeName">地图名称</label>
 <input type="text" id="routeName" value="${i0(J.name)}" placeholder="给你的过山车起个名字" maxlength="20" autocomplete="off">
 <b>沿途风景</b><div id="themes"></div>
 <div class="stats" id="pred"></div><p class="description" id="autosave">${yJ?"自动保存在本机 · 仅保留一份草稿":"本机存储不可用，请勿刷新"}</p>
 ${w0("try",E0("play",19)+"试乘轨道","btn primary big full",'id="try"')}
 </aside></section>`,D0("#routeName").oninput=($)=>{J.name=$.target.value,l7()},KK(),h9();let Q=D0("#paper"),Z=null;function W($){let K=Q.getBoundingClientRect();return[$6(($.clientX-K.left)/K.width,0.005,0.995),$6(1-($.clientY-K.top)/K.height,0.005,0.995)]}Q.onpointerdown=($)=>{if($.button!==0||Z)return;let K=W($),Y=0;if(d0.mode==="move"){if(!J.points.length){W6("请先画一条轨道，或选择下方模板");return}let U=1/0;if(J.points.forEach(([X,G],N)=>{let E=Math.hypot(X-K[0],(G-K[1])*0.41);if(E<U)Y=N,U=E}),U>0.132){W6("请从轨道线附近开始拖动");return}}if(Q.setPointerCapture($.pointerId),Z={id:$.pointerId,orig:dJ(J.points),p:K,idx:Y,stroke:[K]},d0.dirty=!0,d0.mode==="draw")J.points=[K];h9()},Q.onpointermove=($)=>{if(!Z||$.pointerId!==Z.id)return;let K=Z,[Y,U]=W($);if(d0.mode==="draw"){let X=K.stroke.at(-1);if(Math.hypot(Y-X[0],U-X[1])<0.012)return;if(K.stroke.length>=1000)return;K.stroke.push([Y,U]),J.points=K.stroke.length<=144?K.stroke:Array.from({length:144},(G,N)=>K.stroke[Math.round(N/143*(K.stroke.length-1))])}else{let X=$6(K.orig.length/24,1.1,6);J.points=K.orig.map(([G,N],E)=>{let q=Math.exp(-(((E-K.idx)/X)**2)*1.6);return[$6(G+(Y-K.p[0])*q,0.005,0.995),$6(N+(U-K.p[1])*q,0.005,0.995)]})}if(!K.frame)K.frame=requestAnimationFrame(()=>{if(Z!==K||!Q.isConnected)return;K.frame=0,Q.innerHTML=F1(J.points,d0.mode)})};function H($){if(!Z||Z.id!==$.pointerId)return;if(Z.frame)cancelAnimationFrame(Z.frame);let K=Z.orig;if(Z=null,$.type==="pointercancel"||J.points.length<5)J.points=K,W6($.type==="pointercancel"?"绘制中断，已还原":"线条太短，请画长一些");else eZ(K),J.points=S9(J.points);d0.dirty=!1,l7(),h9()}Q.onpointerup=Q.onpointercancel=H}function KK(){D0("#themes").innerHTML=Object.keys(wJ).map((J)=>{let Q=B8(J),Z=d0.map.theme===J;return w0("theme",`<span style="--sky:${Q.sky};--hill:${Q.near};--deep:${Q.ink}">${Z?E0("check",16):""}</span>${Q.label}`,Z?"sel":"",`data-val="${J}" aria-pressed="${Z}"`)}).join("")}function FE(){let J=d0.map;if(d0.dirty||J.points.length<5){W6("请先完成绘制");return}let Q=c7(J);if(!Q.valid){W6(Q.length>260?"轨道超过 260 米，试试减少弯折":"请从左往右画，起终点分开，轨道至少长 25 米");return}l7(),Y9(J,"test")}function RE(){if(!d0||D7?.m.id!=="draft"||!D7.r.ok)return;i6(`<div class="pad">${o6()}<div class="over">试乘通过　/　READY TO RIDE</div><h2>发布你的轨道</h2>
 <div class="smallart">${m9(d0.map)}</div><label for="pubName"><strong>地图名称</strong></label>
 <input id="pubName" type="text" maxlength="20" value="${i0(d0.map.name||"我的"+B8(d0.map.theme).label+"列车")}" autocomplete="off">
 <div class="visibility"><label><input type="radio" name="vis" value="public"> 公开到广场</label><label><input type="radio" name="vis" value="link" checked> 仅链接</label></div>
 <p class="description">公开后，其他人能在广场发现、乘坐和改画你的轨道。选「仅链接」时，拿到链接的人可访问和转发。请保留当前浏览器的存档 Cookie 以管理作品。${d0.map.parent?"改画自《"+i0(d0.map.parent)+"》。":""}</p>
 <div class="error" id="pubError" role="alert"></div>${w0("publish","确认发布","btn primary full")}</div>`,"narrow")}async function ME(){let J=D0("#pubName").value.trim(),Q=d0.map,Z=D0("#pubError"),W=B6.querySelector("[data-a=publish]");if(!J){Z.textContent="请输入地图名称";return}if(!c7(Q).ok||D7?.m.id!=="draft"||JSON.stringify(D7.m.points)!==JSON.stringify(Q.points)){Z.textContent="请重新试乘后再发布";return}let H=D0("input[name=vis]:checked").value;W.disabled=!0,W.textContent="正在验证轨道…";let $=d0;try{let K=j6(Q.parentId),{track:Y,duplicate:U}=await v9("tracks",{name:J,points:Q.points,theme:Q.theme,visibility:H,parentId:K?.imported?"":Q.parentId});if(g9++,D1(Y),z7="online",$!==d0||!W.isConnected){s6();return}if(U){Z.textContent="你已经发布过这张地图，可以在「我的作品」里找到它。";return}if(_0.draft=null,Q.fromIsland)_0.hand=null,N9.clear();if(s6(),d0=null,Y.private)q7("mine",{tab:"maps"});else X7="latest",u7="all",p9="",q7("home",{keep:!0});m7(Y),W6(Y.private?"已生成仅链接地图 · 点分享发给朋友":"已发布到地图广场")}catch(K){Z.textContent=K.message+"。草稿已保留。"}finally{W.disabled=!1,W.textContent="确认发布"}}var b9=null,LE=matchMedia("(prefers-reduced-motion: reduce)");function YK(){if(b9||U6||X6!=="classic")return;d7.innerHTML=XK({classic:!0,isNight:K6.night},$9[0]),b9=d7.querySelector("#scene"),b9.removeAttribute("id")}function XK(J,Q,Z){let{photo:W,fix:H,test:$}=J;return`<canvas id="scene" aria-label="过山车实时画面"></canvas>
 <div class="ridehead"><div><b>${i0(Q.name||"我的手绘轨道")}</b><small>${W?"抓拍挑战　/　3 次机会":H?"每日修轨　/　第二坡 "+(Q.repair/10).toFixed(1)+" 米":$?"发布前试乘":"自由乘坐"}</small></div><div class="sceneActions">
 ${!W?w0("rideNight","夜景","ridepill",`aria-pressed="${J.isNight}"`):""}
 ${w0("rideSound","声音","ridepill",`aria-pressed="${K6.sound}"`)}
 ${w0("stop",E0("x",18)+(J.classic?"结束乘坐":"退出"),"ridepill")}</div></div>
 <div class="onscreen"><div><b id="velocity">0</b> km/h</div><div><b id="altitude">0</b> m</div><div><b id="percent">0</b>%</div></div>
 <div class="ridebar"><div id="journey"></div>${W?Z.targets.map((K)=>`<i style="left:${100*K/Z.duration}%"></i>`).join(""):""}</div>
 <div class="viewfinder" hidden></div>
 <div class="shutterFX"></div>
 <div class="ridebottom">
 <p id="ridehint" role="status"></p>
 ${W?`<div class="aim"><i></i><div id="marker"></div></div>
 <div class="shotline"><div class="film" id="film">${[1,2,3].map((K)=>`<span>0${K}</span>`).join("")}</div>
 ${w0("snap",E0("camera",35),"shutter",U7("抓拍，空格键"))}
 <div class="points"><b id="points">0</b><small> / 3000</small></div></div>`:""}
 <div class="row ridetools">${!W?w0("view",E0("eye",19)+"第一人称","ridepill",'id="view"')+w0("slow","慢动作","ridepill",'id="slow" aria-pressed="false"')+w0("pause",E0("pause",15)+"暂停","ridepill",'id="pause"'):""}</div>
 </div>
 <div id="loading">正在准备轨道…</div>`}function Y9(J,Q="free"){if(U6||!J)return;let Z=c7(J),W=Q==="photo",H=Q==="fix",$=Q==="test";if(W&&!Z.photo){W6("该图暂不支持抓拍");return}let K=X6==="classic"?0:window.scrollY;if(B6.open)P7();let Y=U6={m:J.official?J:structuredClone(J),r:Z,mode:Q,photo:W,fix:H,test:$,t:0,view:!W&&LE.matches?2:0,rate:1,paused:!1,shots:[null,null,null],pressed:[],images:[],last:0,flashUntil:0,ready:!1};if(Y.classic=X6==="classic",Y.isNight=J.theme==="night"||Y.classic&&K6.night,!W&&Y.classic&&K6.slow)Y.rate=0.28;if(K6.sound)C8();if(Y.parallelStart=Q==="free"&&J.official,Y.attempt=!S6&&Z.ok&&!$&&!J.imported?v9("runs",H?{mode:Q,height:J.repair,day:J.day}:{mode:Q,id:J.id}).then((G)=>{if(Y.parallelStart)Y.registered=performance.now();return G}).catch((G)=>({error:G.message,status:G.status})):null,Y.scrollY=K,document.body.classList.add("inride"),xJ.inert=I7.inert=bJ.inert=!0,d7.hidden=!1,Y.classic&&!W&&!$&&J.id==="island"&&b9)b9.id="scene",d7.querySelector('[data-a="rideNight"]').setAttribute("aria-pressed",Y.isNight),d7.querySelector('[data-a="rideSound"]').setAttribute("aria-pressed",K6.sound);else d7.innerHTML=XK(Y,J,Z);b9=null,Y.hud=[D0("#velocity"),D0("#altitude"),D0("#percent")],Y.journey=D0("#journey");let U=D0("#scene"),X=Y.classic&&N9.borrow(J,U);if(Y.canvas=X?X.canvas:U,Y.shared=!!X,X&&X.world.three&&!W&&(Y.parallelStart||$)){if(Y.world=X.world,Y.view===2)D0("#view").innerHTML=E0("eye",19)+"全景";if(D0("#slow").setAttribute("aria-pressed",Y.rate!==1),$)D0("#ridehint").textContent="通过试乘，抵达终点后即可发布";D0("#loading").hidden=!0,Y.last=Y.startedAt=performance.now(),Y.ready=!0,Y.raf=requestAnimationFrame(JW);return}requestAnimationFrame(async()=>{if(U6!==Y)return;try{if(Y.world=X?X.world:SJ(Y.canvas,Y.m,Z),Y.world.setNight(Y.isNight),Y.world.draw(Z.frame(0),Y.view),!W)D0("#slow").setAttribute("aria-pressed",Y.rate!==1);if(Y.attempt&&!Y.parallelStart){let G=await Promise.race([Y.attempt,new Promise((N)=>setTimeout(()=>N(null),1600))]);if(U6!==Y)return;if(G?.status===404){u9(),W6(G.error);return}}if(Y.view===2)D0("#view").innerHTML=E0("eye",19)+"全景"}catch(G){console.error(G),u9(),W6("场景初始化失败，请检查浏览器图形支持");return}if(!Y.world.three){if(D0("#view"))D0("#view").hidden=!0;D0(".ridehead small").textContent+=" · 2D 兼容模式"}if(Y.photo)D0(".viewfinder").hidden=!1;if(D0("#loading").hidden=!0,Y.last=performance.now(),Y.startedAt=Y.last,Y.ready=!0,W)D0("#ridehint").textContent="圆点到达圆心时，点快门或按空格";else D0("#ridehint").textContent=Y.fix?"观察第二坡，能不能冲上去？":Y.test?"通过试乘，抵达终点后即可发布":"";Y.raf=requestAnimationFrame(JW)})}function u9(){let J=U6;if(!J)return;if(U6=null,cancelAnimationFrame(J.raf),J.shared)N9.restore(J.canvas);else J.world?.close();if(d7.innerHTML="",d7.hidden=!0,document.body.classList.remove("inride"),xJ.inert=I7.inert=bJ.inert=!1,window.scrollTo(0,J.scrollY),J.classic)N9.show(),YK()}function JW(J){let Q=U6;if(!Q)return;let Z=Q.r,W=Math.max(0,(J-Q.last)/1000);if(!Q.paused)Q.t=Q.photo?Math.max(0,(J-Q.startedAt)/1000):Q.t+W*Q.rate;if(Q.last=J,!Q.paused||Q.redraw){if(!Q.paused&&!Q.reduced&&Q.world.three){if(Q.slowFrames=W>0.026?(Q.slowFrames||0)+1:0,Q.slowFrames>=15)Q.world.lowerResolution(),Q.reduced=!0}let H=Z.frame(Q.t);if(Q.world.draw(H,Q.view),Q.redraw=!1,K6.sound&&H.s<Z.lift&&J-(Q.ratchet||0)>148)Q.ratchet=J,C8(146,0.062,0.036,"triangle");if(!Q.lastHud||J-Q.lastHud>=50||Q.t>=Z.duration){Q.lastHud=J;let $=[Math.abs(H.v*3.6).toFixed(0),H.h.toFixed(1),String(Math.min(100,Math.floor(H.s/Z.length*100)))];Q.hud.forEach((K,Y)=>{if(K.textContent!==$[Y])K.textContent=$[Y]})}if(Q.journey.style.transform="scaleX("+$6(Q.photo?Q.t/Z.duration:H.s/Z.length)+")",Q.photo)VE(Q);else if(H.v<-0.08)D0("#ridehint").textContent="速度不够，开始倒滑！";else if(Q.t>2.8&&!Q.paused&&D0("#ridehint").textContent)D0("#ridehint").textContent="";if(Q.t>=Z.duration){if(Q.photo&&Q.pressed.some(Boolean))D0("#loading").textContent="正在冲洗照片…",D0("#loading").hidden=!1,Q.ready=!1,Q.raf=requestAnimationFrame(()=>{if(U6===Q)kE(Q),u9(),m$(Q)});else u9(),m$(Q);return}}Q.raf=requestAnimationFrame(JW)}var UK=(J)=>J.reduce((Q,Z)=>Q+(Z||0),0);function GK(J,Q,Z){J.shots[Q]=Z;let W=D0("#film").children[Q];W.textContent=Z||"—",W.className=Z?"hit":"miss",D0("#points").textContent=UK(J.shots),D0("#ridehint").textContent=Z?`${Z>900?"完美时机！":Z>600?"拍得漂亮！":"抓到了！"} +${Z} 分`:"错过了这个瞬间",J.flashUntil=J.t+0.62}function VE(J){let Q=J.r;for(let K=0;K<3;K++)if(J.shots[K]===null&&J.t>Q.targets[K]+0.85)GK(J,K,0);let Z=J.shots.indexOf(null),W=D0("#marker"),H=Z<0?-4:J.t-Q.targets[Z];W.style.left=$6(0.5+H/1.7)*100+"%",W.style.opacity=Math.abs(H)<0.85?1:0.28;let $=Math.abs(H)<=0.85;if(D0(".aim").classList.toggle("ready",$),D0(".shutter").classList.toggle("ready",$),J.t>J.flashUntil){let K=Z<0?"抓拍结束，坐稳到终点":$?`第 ${Z+1} / 3 拍 · 圆点到圆心时按下快门`:J.t<1.8?"圆点到达圆心时，点快门或按空格":`下一拍还有 ${Math.abs(H).toFixed(1)} 秒`;if(D0("#ridehint").textContent!==K)D0("#ridehint").textContent=K}}function KW(J=performance.now()){let Q=U6;if(!Q?.photo||!Q.ready||Q.paused)return;let Z=(J-Q.startedAt)/1000,W=Q.r.targets.findIndex(($,K)=>!Q.pressed[K]&&Math.abs(Z-$)<=0.85);if(W<0){if(Q.shots.includes(null))D0("#ridehint").textContent="还没到，等圆点开始移动",Q.flashUntil=Q.t+0.35;return}Q.pressed[W]=Z;let H=P$(Z-Q.r.targets[W]);if(K6.sound)C8(780,0.068,0.035);if(GK(Q,W,H),!matchMedia("(prefers-reduced-motion: reduce)").matches)D0(".shutterFX").animate([{opacity:0.7},{opacity:0}],{duration:240})}function kE(J){try{J.world.photoSize?.(),J.pressed.forEach((Q,Z)=>{if(!Q||!J.shots[Z])return;J.world.draw(J.r.frame(Q),0);let W=document.createElement("canvas");W.width=336,W.height=189;let H=J.canvas.width,$=J.canvas.height,K=Math.min($*16/9,H),Y=Math.min(H*9/16,$);W.getContext("2d").drawImage(J.canvas,(H-K)/2,($-Y)/2,K,Y,0,0,W.width,W.height),J.images[Z]=W.toDataURL("image/jpeg",0.8)})}catch{W6("已保留得分，浏览器无法生成部分照片")}}async function BE(J,Q){let Z=await J.attempt,W=D0("#syncstate"),H=($)=>{if(W?.isConnected&&D7?.ticket===Q)W.textContent=$};if(!Z?.attempt){H("成绩仅保存在本机 · "+(Z?.error||"社区连接中断"));return}try{if(J.registered){let Y=J.registered+Z.duration-performance.now();if(Y>0)await new Promise((U)=>setTimeout(U,Y))}let $=await v9("runs/"+Z.attempt+"/finish",{shots:[0,1,2].map((Y)=>J.pressed[Y]?Math.round(J.pressed[Y]*1000):null)}),K=J.fix?"fix/"+J.m.day:"photo/"+J.m.id;if(H(J.fix||J.photo&&$.score?"成绩已验证":"乘坐已记录"),J.fix||J.photo){Q7.delete(K),await $K(K,!0);let Y=Q7.get(K)?.rows?.find((U)=>U.mine);if(Y&&$.score)H("已验证 · 当前排名第 "+Y.rank+" 名")}if(!J.fix){let{track:Y}=await U1("tracks/"+J.m.id);if(g9++,D1(Y),!U6&&X6==="home")G9();if(!U6&&X6==="board"&&U9==="week")A6()}}catch($){H("未同步至榜单 · "+$.message)}}function m$(J){let{m:Q,r:Z,test:W,fix:H,photo:$,shots:K}=J,Y=UK(K),U=!1,X=null;if(Z.ok&&!W){if(H){if(U=(_0.repairs[Q.day]??0)<Q.repair,U)_0.repairs[Q.day]=Q.repair}else if($&&Y>0){if(U=(_0.photos[Q.id]??0)<Y,U)_0.photos[Q.id]=Y}if(X={serial:Date.now().toString(36),name:Q.name,id:Q.id,peak:Z.peak,duration:Z.duration.toFixed(1),day:H?Q.day:H9(),repair:Q.repair,photo:$,score:Y},$)X.photos=J.images,X.shots=J.shots;_0.tickets.unshift(X),_0.tickets=_0.tickets.slice(0,30),s6()}if(D7={m:Q,r:Z,score:Y,ticket:X,mode:J.mode,shots:J.shots,images:J.images,best:U},!W&&!J.classic&&X6!=="home")A6();if(J.classic)N9.arrive(Q,Z);if(!Z.ok){_E(J);return}let G=lJ([["最高时速",Z.peak,"km/h"],["全程用时",Z.duration.toFixed(1),"秒"],H?["第二坡",(Q.repair/10).toFixed(1),"m"]:$?["抓拍",Y,"分"]:["最高点",Z.top.toFixed(1),"m"]]),N=W?"试乘通过！":H?"第二个坡修好了！":$?Y===3000?"三次，都正好！":"抓拍完成！":"顺利到站！",E=H&&Q.repair===(l$[Q.day]??(l$[Q.day]=I$(Q.day))),q=W?S6?"另存为独立网页，分享这条路线。":"现在可以发布到广场，或生成仅链接地图。":H?E?"已达到今日极限！可以查看大家的坡高了。":`个人最佳 ${(_0.repairs[Q.day]/10).toFixed(1)} m · 试试再升高 0.1 米。`:$?Y>0?`${U?"刷新个人最佳":"个人最佳 "+_0.photos[Q.id]+" 分"}`:"这次没拍到，等圆点靠近圆心再按。零分不入榜。":"已将纪念票收入「我的票夹」",L=$?`<div class="photos">${K.map((O,D)=>{let z=Math.round((J.pressed[D]-Z.targets[D])*1000),_=z===0?"正中":(z<0?"早":"晚")+(Math.abs(z)/1000).toFixed(2)+"s";return`<div>${J.images[D]?`<img alt="第 ${D+1} 次抓拍" src="${J.images[D]}">`:E0("camera",19)}<span>${O?"+"+O+" · "+_:"错过"}</span></div>`}).join("")}</div>`:"",M=W?`<div class="row stretch">${w0("close","继续调整","btn outline")}${S6?w0("sendDraft","保存可玩副本","btn primary grow"):w0("publishBox",E0("check",18)+"发布地图","btn primary grow")}</div>`:H?`<div class="row stretch">${w0("fixBoard",E0("cup",18)+(E?"查看今日排名":"今日排行"),E?"btn primary grow":"btn outline")}${E?w0("close","返回画板","btn outline"):w0("retryFix","再升高 0.1 米","btn primary grow")}</div>`:`<div class="row center utilities">${f8(Q)}${r$(Q)}${Q.private?"":F6("edit",Q,E0("draw",17)+"改画一版","btn light")}</div>
 <div class="row stretch">${$?Q.imported||S6?w0("mine","我的票夹","btn outline"):F6("mapBoard",Q,E0("cup",17)+"本图榜单","btn outline"):Z.photo?F6("shoot",Q,E0("camera",17)+"挑战抓拍","btn outline"):F6("ride",Q,E0("repeat",17)+"再坐一次","btn outline")}${$?F6("shoot",Q,"再拍一次","btn primary grow"):F6("another",Q,"下一张地图 "+E0("advance",17),"btn primary grow")}</div>`;if(v8=Q,i6(`<div class="result"><div class="stub">${E0("ticket",24)} ${W?"试乘记录":"乘车纪念票"}<span>${X?X.day:"PREVIEW"}</span></div>${o6()}
 <div class="smallart">${m9(Q)}</div><div class="stamp">${E0("check",22)} 到站</div>
 <div class="resultbody"><h2>${N}</h2><p class="routeText">${i0(Q.name||"我的手绘轨道")}　·　${i0(Q.author)}</p>${L}<div class="stats">${G}</div>
 <p class="description">${q}${J.attempt?'<span id="syncstate" role="status">正在验证这趟乘坐…</span>':""}</p>${M}
 ${W&&!S6?w0("sendDraft",E0("share",16)+(Q.help?"把修好的轨道发回去":"只分享副本，不上传到广场"),"link dl"):""}${X?w0("download",E0("save",16)+"保存纪念票图片","link dl",`data-val="${X.serial}"`):""}</div></div>`,"resultBox"),J.attempt)BE(J,X)}function _E(J){let{m:Q,r:Z,fix:W}=J,H=Z.at(Z.far).point,$=Math.round(Z.far/Z.length*100),K=(H.x/68+0.5)*100,Y=100-(H.y-2.65)/23*100,U=W?"把第二个坡调低一些再试。成功后可以每次升高 0.1 米，慢慢找极限。":"把卡住的坡调低，或将前面的第一个坡画高一点。当前轨道保留在草稿里。";i6(`<div class="pad">${o6()}<div class="over">试乘记录　/　${$}%</div><h2>${Z.outcome==="rollback"?"倒滑了，再修一下":"还没抵达终点"}</h2>
 <div class="paper fail"><div class="graph">${F1(Q.points,"fail")}<i style="left:${$6(K,1,99)}%;top:${$6(Y,1,99)}%"></i></div></div>
 <p class="description">红圈标出了最远位置，离地约 ${H.y.toFixed(1)} 米。${U}</p><div class="row stretch">
 ${w0("retry","再看一次","btn outline")}${w0("close",E0("draw",18)+(W?"去调第二个坡":"返回画板"),"btn primary grow")}</div>${J.test?w0("askRepair",E0("share",16)+"请朋友帮我修","link dl"):""}</div>`,"narrow")}function c$(J){let Q=D7?.m;if(!Q||Q.id!=="draft"||J===D7.r.ok)return;let Z=new URL(location.href);Z.search="",Z.hash="";let W={...Q,name:Q.name.trim()||(J?"卡在坡顶的列车":Q.help?"修好的列车":"我的过山车")};Z.hash=(J?"help=":"code=")+b7(W),i6(`<div class="pad">${o6()}<div class="over">DRAW YOUR RIDE</div>
 <h2>${J?"请朋友帮我修":"分享这条轨道"}</h2>
 <p class="description">${J?"朋友打开链接就能看到小车卡在哪里，修改后可以发回给你。":"朋友打开链接就能直接乘坐。"} 链接包含轨道副本，不进入广场，转发后无法撤回。</p>
 ${HK(W,J)}
 <div class="copyrow" ${S6?"hidden":""}><input type="text" readonly id="linkbox"  aria-label="地图链接" value="${i0(Z.href)}">${w0("copyLink",E0("copy",17)+"复制链接","btn primary")}</div></div>`,"narrow")}function CE(J){I8=IJ(J,{repair:!0});let Q=c7(I8),Z=Q.at(Q.far).point,W=$6(Z.x/68+0.5)*100,H=100-$6((Z.y-2.65)/23)*100;i6(`<div class="pad">${o6()}<div class="over">好友求修</div><h2>${i0(I8.name)}</h2>
 <div class="paper fail"><div class="graph">${F1(I8.points,"fail")}<i style="left:${W}%;top:${H}%"></i></div></div>
 <p class="description">车在红圈处失速了。试着把后面的坡顶降低一点，试乘到站后就能把副本发回给朋友。</p>
 ${w0("takeRepair",E0("draw")+"我来修","btn primary full")}</div>`,"narrow")}function zE(J){let{a:Q,id:Z,val:W}=J.dataset,H=j6(Z),$=U6;if($){if(Q==="stop"){u9();return}if(!$.ready)return;if(Q==="snap"){KW();return}if(Q==="rideSound"){if(K6.sound=!K6.sound,J.setAttribute("aria-pressed",K6.sound),K6.sound)C8();return}if($.photo)return;if(Q==="rideNight"){if($.isNight=!$.isNight,$.classic)K6.night=$.isNight;$.world.setNight($.isNight),$.redraw=!0,J.setAttribute("aria-pressed",$.isNight);return}switch(Q){case"view":$.view=($.view+1)%3,$.redraw=!0,J.innerHTML=E0("eye",19)+["第一人称","追随","全景"][$.view];break;case"slow":if($.rate=$.rate===1?0.28:1,$.classic)K6.slow=$.rate!==1;J.setAttribute("aria-pressed",$.rate===1?"false":"true");break;case"pause":$.paused=!$.paused,J.innerHTML=E0($.paused?"play":"pause",15)+($.paused?"继续":"暂停"),D0("#ridehint").textContent=$.paused?"已暂停":"",$.last=performance.now();break}return}switch(Q){case"classic":case"home":case"mine":case"repair":case"board":q7(Q);break;case"refresh":l9();break;case"more":l9(!0);break;case"reloadBoard":Q7.clear(),A6();break;case"info":WK();break;case"prev":case"next":case"pick":X9=Q==="pick"?+W:(X9+(Q==="prev"?d9.length-1:1))%d9.length,D0("#feature").outerHTML=QK(),O1(D0("#feature")),G9();break;case"sort":X7=W,D0("#sort").querySelectorAll("button").forEach((K)=>{K.classList.toggle("sel",K.dataset.val===X7),K.setAttribute("aria-pressed",K.dataset.val===X7)}),G9();break;case"reset":p9="",X7="popular",u7="all",A6();break;case"fav":ZE(H);break;case"detail":case"free":m7(H);break;case"photo":m7(H,"photo");break;case"share":$E(H);break;case"copy":p$();break;case"takeRepair":N1(I8);break;case"askRepair":c$(!0);break;case"sendDraft":c$(!1);break;case"downloadRoute":HE(J);break;case"copyLink":p$(!0);break;case"report":KE(H);break;case"sendReport":YE(H,W);break;case"import":XE();break;case"restore":UE();break;case"ride":Y9(H,"free");break;case"shoot":Y9(H,"photo");break;case"shootSelected":Y9(j6(hJ),"photo");break;case"another":{let K=QW();m7(K[(K.findIndex((Y)=>Y.id===Z)+1)%K.length]);break}case"close":P7();break;case"minetab":g7=W,A6();break;case"boardtab":U9=W,Q7.clear(),A6();break;case"fixBoard":q7("board",{board:"fix"});break;case"mapBoard":q7("board",{board:"photo",id:Z});break;case"new":N1(null);break;case"editHand":NK();break;case"edit":N1(H);break;case"resume":$W();break;case"replace":if(_0.draft=null,s6(),N1(H,!0),H)l7();break;case"deleteDraft":tZ("舍弃这份草稿？","本机尚未发布的轨道将被清除。","confirmDraft","舍弃草稿");break;case"confirmDraft":_0.draft=null,s6(),P7(),A6();break;case"remove":tZ(H.mine?"收回这张地图？":"移除这张地图？",H.mine?"地图会退出广场，原链接失效。已经导出的地图码副本仍然可用。":"移除本机地图和关联车票，不影响他人的作品。","confirmed",H.mine?"确认收回":"确认移除",ZW(H));break;case"confirmed":NE(H);break;case"theme":d0.map.theme=W,KK(),l7();break;case"sample":eZ(d0.map.points),d0.map.points=dJ(H.points),d0.mode="move",h9(),l7();break;case"undo":if(d0.undo.length){if(d0.map.points=d0.undo.pop(),!d0.map.points.length)d0.mode="draw";h9(),l7()}break;case"clear":eZ(d0.map.points),d0.map.points=[],d0.mode="draw",h9(),l7();break;case"pen":d0.mode=W,h9();break;case"try":FE();break;case"retry":Y9(D7.m,D7.mode);break;case"testFix":if(H9()!==T8)q7("repair",{reset:!0}),W6("已切换至新一天的题目");else Y9(Z7,"fix");break;case"higher":case"lower":j8(Z7.repair+(Q==="higher"?1:-1));break;case"factory":j8(C7);break;case"retryFix":if(P7(),Z7.repair<C7)j8(Z7.repair+1);break;case"publishBox":RE();break;case"publish":ME();break;case"download":{let K=_0.tickets.find((Y)=>Y.serial===W);if(K)qE(K).catch(()=>W6("车票图片保存失败，请重试"));break}}}var EK=!1;document.addEventListener("pointerdown",(J)=>{if(EK=J.target===B6,U6?.photo&&J.isPrimary&&J.button===0&&J.target.closest('[data-a="snap"]'))J.preventDefault(),KW(J.timeStamp)});document.addEventListener("click",(J)=>{let Q=J.target.closest("button[data-a]");if(Q?.dataset.a==="snap"&&J.detail>0)return;if(Q&&!Q.disabled)zE(Q);else if(J.target===B6&&EK&&!B6.classList.contains("resultBox")){let Z=B6.getBoundingClientRect();if(J.clientX<Z.left||J.clientX>Z.right||J.clientY<Z.top||J.clientY>Z.bottom)P7()}});B6.addEventListener("cancel",(J)=>{J.preventDefault(),P7()});document.addEventListener("keydown",(J)=>{if(!U6)return;if(J.code==="Escape"){J.preventDefault(),u9();return}if(J.code==="Space"&&!J.repeat){if(!U6.photo&&document.activeElement?.closest?.("#riding button"))return;if(J.preventDefault(),U6.photo)KW(J.timeStamp);else D0("#pause")?.click()}});document.addEventListener("visibilitychange",()=>{if(!document.hidden||!U6)return;if(U6.photo)u9(),W6("抓拍中断，本趟未计分");else if(!U6.paused&&U6.ready)D0("#pause").click()});var n$;window.addEventListener("resize",()=>{if(U6){U6.world?.resize(),U6.redraw=!0;return}clearTimeout(n$),n$=setTimeout(()=>O1(),140)});var N9=f$({runFor:c7,notify:W6,getDraft:()=>_0.hand,onDraft(J){J.fromIsland=!0,_0.hand=J,s6()},onRide(J){if(J.id==="draft"){if(!c7(J).valid){W6("请从左往右画长一些，让起点和终点分开");return}d0={map:J,undo:[],mode:"move",dirty:!1},Y9(J,"test")}else Y9(j6(J.id)||J)},onEditor(J){if(J.id==="draft")if(_0.draft&&!_0.draft.fromIsland)tZ("替换画板草稿？","海岛手绘会保留。进入精调将替换另一份尚未发布的画板草稿。","editHand","进入精调");else NK();else m7(j6(J.id)||J)}});function NK(){if(!_0.hand)return;_0.draft=structuredClone(_0.hand),s6(),$W()}async function qK(){let J=new URLSearchParams(location.hash.slice(1)||(S6?rG:"")),Q=J.get("map"),Z=J.get("code"),W=new URL(location.href).searchParams.get("view");if(S6)document.querySelector("#classic .index").onclick=($)=>{$.preventDefault(),WK()};let H={discover:"home",mine:"mine",repair:"repair",board:"board",studio:"studio"}[W];if(J.has("help")){X6="home",A6(),l9();try{CE(J.get("help"))}catch{W6("无法读取这份求修邀请，请核对链接")}return}if(Q||Z){if(X6="home",A6(),l9(),Z){try{let Y=IJ(Z),U=gJ().find((X)=>b7(X)===b7(Y));if(!U)_0.imports.unshift(Y),s6();m7(U||Y)}catch{W6("无法还原这条路线，请核对地图码")}return}if(!/^[a-z0-9]{1,32}$/.test(Q)){W6("无效的地图链接");return}let $=j6(Q);if($?.official){m7($);return}i6(`<div class="pad">${o6()}<h2>正在读取轨道…</h2></div>`,"narrow");let K=B6.firstElementChild;try{let{track:Y}=await U1("tracks/"+encodeURIComponent(Q));if(!K.isConnected)return;D1(Y),g9++,m7(Y)}catch(Y){if(!K.isConnected)return;i6(`<div class="pad">${o6()}<h2>无法打开这张地图</h2><p class="description">${i0(Y.message)}</p>${w0("home","去看看其他地图","btn primary full")}</div>`,"narrow")}}else if(H==="studio")if(_0.draft)$W();else N1(null);else if(["home","board","mine","repair"].includes(H))q7(H);else X6="classic",A6()}window.addEventListener("online",()=>l9());window.addEventListener("hashchange",()=>{if(!U6)N9.leave(),P7(),qK()});qK();})();
