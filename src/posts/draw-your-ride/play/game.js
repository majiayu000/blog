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
(()=>{var lW="180";var dW=0,VQ=1,uW=2;var kQ=1,mW=2,R7=3,K8=0,p6=1,M7=2,a7=0,c8=1,BQ=2,_Q=3,CQ=4,cW=5,X8=100,nW=101,sW=102,oW=103,iW=104,aW=200,rW=201,tW=202,eW=203,JH=204,QH=205,ZH=206,WH=207,HH=208,$H=209,KH=210,XH=211,YH=212,UH=213,GH=214,d1=0,u1=1,m1=2,n8=3,c1=4,n1=5,s1=6,o1=7,EH=0,NH=1,qH=2,j7=0,DH=1,OH=2,FH=3,RH=4,MH=5,LH=6,VH=7;var Y8=301,O9=302,i1=303,a1=304,s8=306,kH=1000,BH=1001,_H=1002,U8=1003,CH=1004;var o8=1005;var F9=1006,r1=1007;var G8=1008;var r7=1009,zH=1010,PH=1011,i8=1012,zQ=1013,E8=1014,t7=1015,a8=1016,PQ=1017,IQ=1018,N8=1020,IH=35902,wH=35899,TH=1021,AH=1022,L7=1023,t1=1026,r8=1027,SH=1028,wQ=1029,jH=1030,TQ=1031;var AQ=1033,e1=33776,JJ=33777,QJ=33778,ZJ=33779,SQ=35840,jQ=35841,vQ=35842,fQ=35843,yQ=36196,hQ=37492,xQ=37496,bQ=37808,gQ=37809,pQ=37810,lQ=37811,dQ=37812,uQ=37813,mQ=37814,cQ=37815,nQ=37816,sQ=37817,oQ=37818,iQ=37819,aQ=37820,rQ=37821,tQ=36492,eQ=36494,JZ=36495,QZ=36283,ZZ=36284,WZ=36285,HZ=36286;var vH=3201;var fH=0,yH=1,R9="",hH="srgb",t8="srgb-linear",$Z="linear",D6="srgb";var xH=512,bH=513,gH=514,KZ=515,pH=516,lH=517,dH=518,uH=519;var XZ="300 es",YZ=2000;class e7{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let Z=this._listeners;if(Z[J]===void 0)Z[J]=[];if(Z[J].indexOf(Q)===-1)Z[J].push(Q)}hasEventListener(J,Q){let Z=this._listeners;if(Z===void 0)return!1;return Z[J]!==void 0&&Z[J].indexOf(Q)!==-1}removeEventListener(J,Q){let Z=this._listeners;if(Z===void 0)return;let W=Z[J];if(W!==void 0){let H=W.indexOf(Q);if(H!==-1)W.splice(H,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let Z=Q[J.type];if(Z!==void 0){J.target=this;let W=Z.slice(0);for(let H=0,$=W.length;H<$;H++)W[H].call(this,J);J.target=null}}}var j6=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sJ=Math.PI/180,l1=180/Math.PI;function e8(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,W=Math.random()*4294967295|0;return(j6[J&255]+j6[J>>8&255]+j6[J>>16&255]+j6[J>>24&255]+"-"+j6[Q&255]+j6[Q>>8&255]+"-"+j6[Q>>16&15|64]+j6[Q>>24&255]+"-"+j6[Z&63|128]+j6[Z>>8&255]+"-"+j6[Z>>16&255]+j6[Z>>24&255]+j6[W&255]+j6[W>>8&255]+j6[W>>16&255]+j6[W>>24&255]).toLowerCase()}function r0(J,Q,Z){return Math.max(Q,Math.min(Z,J))}function BK(J,Q){return(J%Q+Q)%Q}function oJ(J,Q,Z){return(1-Z)*J+Z*Q}function f8(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw Error("Invalid component type.")}}function u6(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw Error("Invalid component type.")}}class y0{constructor(J=0,Q=0){y0.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,Z=this.y,W=J.elements;return this.x=W[0]*Q+W[3]*Z+W[6],this.y=W[1]*Q+W[4]*Z+W[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=r0(this.x,J.x,Q.x),this.y=r0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=r0(this.x,J,Q),this.y=r0(this.y,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(r0(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(r0(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y;return Q*Q+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let Z=Math.cos(Q),W=Math.sin(Q),H=this.x-J.x,$=this.y-J.y;return this.x=H*Z-$*W+J.x,this.y=H*W+$*Z+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class J9{constructor(J=0,Q=0,Z=0,W=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=Z,this._w=W}static slerpFlat(J,Q,Z,W,H,$,K){let X=Z[W+0],U=Z[W+1],Y=Z[W+2],G=Z[W+3],N=H[$+0],E=H[$+1],q=H[$+2],V=H[$+3];if(K===0){J[Q+0]=X,J[Q+1]=U,J[Q+2]=Y,J[Q+3]=G;return}if(K===1){J[Q+0]=N,J[Q+1]=E,J[Q+2]=q,J[Q+3]=V;return}if(G!==V||X!==N||U!==E||Y!==q){let R=1-K,O=X*N+U*E+Y*q+G*V,D=O>=0?1:-1,P=1-O*O;if(P>Number.EPSILON){let C=Math.sqrt(P),A=Math.atan2(C,O*D);R=Math.sin(R*A)/C,K=Math.sin(K*A)/C}let B=K*D;if(X=X*R+N*B,U=U*R+E*B,Y=Y*R+q*B,G=G*R+V*B,R===1-K){let C=1/Math.sqrt(X*X+U*U+Y*Y+G*G);X*=C,U*=C,Y*=C,G*=C}}J[Q]=X,J[Q+1]=U,J[Q+2]=Y,J[Q+3]=G}static multiplyQuaternionsFlat(J,Q,Z,W,H,$){let K=Z[W],X=Z[W+1],U=Z[W+2],Y=Z[W+3],G=H[$],N=H[$+1],E=H[$+2],q=H[$+3];return J[Q]=K*q+Y*G+X*E-U*N,J[Q+1]=X*q+Y*N+U*G-K*E,J[Q+2]=U*q+Y*E+K*N-X*G,J[Q+3]=Y*q-K*G-X*N-U*E,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,Z,W){return this._x=J,this._y=Q,this._z=Z,this._w=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:Z,_y:W,_z:H,_order:$}=J,K=Math.cos,X=Math.sin,U=K(Z/2),Y=K(W/2),G=K(H/2),N=X(Z/2),E=X(W/2),q=X(H/2);switch($){case"XYZ":this._x=N*Y*G+U*E*q,this._y=U*E*G-N*Y*q,this._z=U*Y*q+N*E*G,this._w=U*Y*G-N*E*q;break;case"YXZ":this._x=N*Y*G+U*E*q,this._y=U*E*G-N*Y*q,this._z=U*Y*q-N*E*G,this._w=U*Y*G+N*E*q;break;case"ZXY":this._x=N*Y*G-U*E*q,this._y=U*E*G+N*Y*q,this._z=U*Y*q+N*E*G,this._w=U*Y*G-N*E*q;break;case"ZYX":this._x=N*Y*G-U*E*q,this._y=U*E*G+N*Y*q,this._z=U*Y*q-N*E*G,this._w=U*Y*G+N*E*q;break;case"YZX":this._x=N*Y*G+U*E*q,this._y=U*E*G+N*Y*q,this._z=U*Y*q-N*E*G,this._w=U*Y*G-N*E*q;break;case"XZY":this._x=N*Y*G-U*E*q,this._y=U*E*G-N*Y*q,this._z=U*Y*q+N*E*G,this._w=U*Y*G+N*E*q;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+$)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let Z=Q/2,W=Math.sin(Z);return this._x=J.x*W,this._y=J.y*W,this._z=J.z*W,this._w=Math.cos(Z),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,Z=Q[0],W=Q[4],H=Q[8],$=Q[1],K=Q[5],X=Q[9],U=Q[2],Y=Q[6],G=Q[10],N=Z+K+G;if(N>0){let E=0.5/Math.sqrt(N+1);this._w=0.25/E,this._x=(Y-X)*E,this._y=(H-U)*E,this._z=($-W)*E}else if(Z>K&&Z>G){let E=2*Math.sqrt(1+Z-K-G);this._w=(Y-X)/E,this._x=0.25*E,this._y=(W+$)/E,this._z=(H+U)/E}else if(K>G){let E=2*Math.sqrt(1+K-Z-G);this._w=(H-U)/E,this._x=(W+$)/E,this._y=0.25*E,this._z=(X+Y)/E}else{let E=2*Math.sqrt(1+G-Z-K);this._w=($-W)/E,this._x=(H+U)/E,this._y=(X+Y)/E,this._z=0.25*E}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let Z=J.dot(Q)+1;if(Z<0.00000001)if(Z=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=Z;else this._x=0,this._y=-J.z,this._z=J.y,this._w=Z;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=Z;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(r0(this.dot(J),-1,1)))}rotateTowards(J,Q){let Z=this.angleTo(J);if(Z===0)return this;let W=Math.min(1,Q/Z);return this.slerp(J,W),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:Z,_y:W,_z:H,_w:$}=J,K=Q._x,X=Q._y,U=Q._z,Y=Q._w;return this._x=Z*Y+$*K+W*U-H*X,this._y=W*Y+$*X+H*K-Z*U,this._z=H*Y+$*U+Z*X-W*K,this._w=$*Y-Z*K-W*X-H*U,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let Z=this._x,W=this._y,H=this._z,$=this._w,K=$*J._w+Z*J._x+W*J._y+H*J._z;if(K<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,K=-K;else this.copy(J);if(K>=1)return this._w=$,this._x=Z,this._y=W,this._z=H,this;let X=1-K*K;if(X<=Number.EPSILON){let E=1-Q;return this._w=E*$+Q*this._w,this._x=E*Z+Q*this._x,this._y=E*W+Q*this._y,this._z=E*H+Q*this._z,this.normalize(),this}let U=Math.sqrt(X),Y=Math.atan2(U,K),G=Math.sin((1-Q)*Y)/U,N=Math.sin(Q*Y)/U;return this._w=$*G+this._w*N,this._x=Z*G+this._x*N,this._y=W*G+this._y*N,this._z=H*G+this._z*N,this._onChangeCallback(),this}slerpQuaternions(J,Q,Z){return this.copy(J).slerp(Q,Z)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),Z=Math.random(),W=Math.sqrt(1-Z),H=Math.sqrt(Z);return this.set(W*Math.sin(J),W*Math.cos(J),H*Math.sin(Q),H*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class h{constructor(J=0,Q=0,Z=0){h.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=Z}set(J,Q,Z){if(Z===void 0)Z=this.z;return this.x=J,this.y=Q,this.z=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(LW.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(LW.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,Z=this.y,W=this.z,H=J.elements;return this.x=H[0]*Q+H[3]*Z+H[6]*W,this.y=H[1]*Q+H[4]*Z+H[7]*W,this.z=H[2]*Q+H[5]*Z+H[8]*W,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,Z=this.y,W=this.z,H=J.elements,$=1/(H[3]*Q+H[7]*Z+H[11]*W+H[15]);return this.x=(H[0]*Q+H[4]*Z+H[8]*W+H[12])*$,this.y=(H[1]*Q+H[5]*Z+H[9]*W+H[13])*$,this.z=(H[2]*Q+H[6]*Z+H[10]*W+H[14])*$,this}applyQuaternion(J){let Q=this.x,Z=this.y,W=this.z,H=J.x,$=J.y,K=J.z,X=J.w,U=2*($*W-K*Z),Y=2*(K*Q-H*W),G=2*(H*Z-$*Q);return this.x=Q+X*U+$*G-K*Y,this.y=Z+X*Y+K*U-H*G,this.z=W+X*G+H*Y-$*U,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,Z=this.y,W=this.z,H=J.elements;return this.x=H[0]*Q+H[4]*Z+H[8]*W,this.y=H[1]*Q+H[5]*Z+H[9]*W,this.z=H[2]*Q+H[6]*Z+H[10]*W,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=r0(this.x,J.x,Q.x),this.y=r0(this.y,J.y,Q.y),this.z=r0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=r0(this.x,J,Q),this.y=r0(this.y,J,Q),this.z=r0(this.z,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(r0(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:Z,y:W,z:H}=J,$=Q.x,K=Q.y,X=Q.z;return this.x=W*X-H*K,this.y=H*$-Z*X,this.z=Z*K-W*$,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let Z=J.dot(this)/Q;return this.copy(J).multiplyScalar(Z)}projectOnPlane(J){return iJ.copy(this).projectOnVector(J),this.sub(iJ)}reflect(J){return this.sub(iJ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(r0(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y,W=this.z-J.z;return Q*Q+Z*Z+W*W}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,Z){let W=Math.sin(Q)*J;return this.x=W*Math.sin(Z),this.y=Math.cos(Q)*J,this.z=W*Math.cos(Z),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,Z){return this.x=J*Math.sin(Q),this.y=Z,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),Z=this.setFromMatrixColumn(J,1).length(),W=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=Z,this.z=W,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,Z=Math.sqrt(1-Q*Q);return this.x=Z*Math.cos(J),this.y=Q,this.z=Z*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var iJ=new h,LW=new J9;class n0{constructor(J,Q,Z,W,H,$,K,X,U){if(n0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,Z,W,H,$,K,X,U)}set(J,Q,Z,W,H,$,K,X,U){let Y=this.elements;return Y[0]=J,Y[1]=W,Y[2]=K,Y[3]=Q,Y[4]=H,Y[5]=X,Y[6]=Z,Y[7]=$,Y[8]=U,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],this}extractBasis(J,Q,Z){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),Z.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,W=Q.elements,H=this.elements,$=Z[0],K=Z[3],X=Z[6],U=Z[1],Y=Z[4],G=Z[7],N=Z[2],E=Z[5],q=Z[8],V=W[0],R=W[3],O=W[6],D=W[1],P=W[4],B=W[7],C=W[2],A=W[5],T=W[8];return H[0]=$*V+K*D+X*C,H[3]=$*R+K*P+X*A,H[6]=$*O+K*B+X*T,H[1]=U*V+Y*D+G*C,H[4]=U*R+Y*P+G*A,H[7]=U*O+Y*B+G*T,H[2]=N*V+E*D+q*C,H[5]=N*R+E*P+q*A,H[8]=N*O+E*B+q*T,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[1],W=J[2],H=J[3],$=J[4],K=J[5],X=J[6],U=J[7],Y=J[8];return Q*$*Y-Q*K*U-Z*H*Y+Z*K*X+W*H*U-W*$*X}invert(){let J=this.elements,Q=J[0],Z=J[1],W=J[2],H=J[3],$=J[4],K=J[5],X=J[6],U=J[7],Y=J[8],G=Y*$-K*U,N=K*X-Y*H,E=U*H-$*X,q=Q*G+Z*N+W*E;if(q===0)return this.set(0,0,0,0,0,0,0,0,0);let V=1/q;return J[0]=G*V,J[1]=(W*U-Y*Z)*V,J[2]=(K*Z-W*$)*V,J[3]=N*V,J[4]=(Y*Q-W*X)*V,J[5]=(W*H-K*Q)*V,J[6]=E*V,J[7]=(Z*X-U*Q)*V,J[8]=($*Q-Z*H)*V,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,Z,W,H,$,K){let X=Math.cos(H),U=Math.sin(H);return this.set(Z*X,Z*U,-Z*(X*$+U*K)+$+J,-W*U,W*X,-W*(-U*$+X*K)+K+Q,0,0,1),this}scale(J,Q){return this.premultiply(aJ.makeScale(J,Q)),this}rotate(J){return this.premultiply(aJ.makeRotation(-J)),this}translate(J,Q){return this.premultiply(aJ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,Z,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,Z=J.elements;for(let W=0;W<9;W++)if(Q[W]!==Z[W])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<9;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var aJ=new n0;function UZ(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function u8(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function mH(){let J=u8("canvas");return J.style.display="block",J}var VW={};function $8(J){if(J in VW)return;VW[J]=!0,console.warn(J)}function cH(J,Q,Z){return new Promise(function(W,H){function $(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:H();break;case J.TIMEOUT_EXPIRED:setTimeout($,Z);break;default:W()}}setTimeout($,Z)})}var kW=new n0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),BW=new n0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function _K(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(H,$,K){if(this.enabled===!1||$===K||!$||!K)return H;if(this.spaces[$].transfer==="srgb")H.r=S7(H.r),H.g=S7(H.g),H.b=S7(H.b);if(this.spaces[$].primaries!==this.spaces[K].primaries)H.applyMatrix3(this.spaces[$].toXYZ),H.applyMatrix3(this.spaces[K].fromXYZ);if(this.spaces[K].transfer==="srgb")H.r=H8(H.r),H.g=H8(H.g),H.b=H8(H.b);return H},workingToColorSpace:function(H,$){return this.convert(H,this.workingColorSpace,$)},colorSpaceToWorking:function(H,$){return this.convert(H,$,this.workingColorSpace)},getPrimaries:function(H){return this.spaces[H].primaries},getTransfer:function(H){if(H==="")return"linear";return this.spaces[H].transfer},getToneMappingMode:function(H){return this.spaces[H].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(H,$=this.workingColorSpace){return H.fromArray(this.spaces[$].luminanceCoefficients)},define:function(H){Object.assign(this.spaces,H)},_getMatrix:function(H,$,K){return H.copy(this.spaces[$].toXYZ).multiply(this.spaces[K].fromXYZ)},_getDrawingBufferColorSpace:function(H){return this.spaces[H].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(H=this.workingColorSpace){return this.spaces[H].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(H,$){return $8("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),J.workingToColorSpace(H,$)},toWorkingColorSpace:function(H,$){return $8("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),J.colorSpaceToWorking(H,$)}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],Z=[0.2126,0.7152,0.0722],W=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:W,transfer:"linear",toXYZ:kW,fromXYZ:BW,luminanceCoefficients:Z,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:W,transfer:"srgb",toXYZ:kW,fromXYZ:BW,luminanceCoefficients:Z,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var e0=_K();function S7(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function H8(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var c9;class GZ{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let Z;if(J instanceof HTMLCanvasElement)Z=J;else{if(c9===void 0)c9=u8("canvas");c9.width=J.width,c9.height=J.height;let W=c9.getContext("2d");if(J instanceof ImageData)W.putImageData(J,0,0);else W.drawImage(J,0,0,J.width,J.height);Z=c9}return Z.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=u8("canvas");Q.width=J.width,Q.height=J.height;let Z=Q.getContext("2d");Z.drawImage(J,0,0,J.width,J.height);let W=Z.getImageData(0,0,J.width,J.height),H=W.data;for(let $=0;$<H.length;$++)H[$]=S7(H[$]/255)*255;return Z.putImageData(W,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let Z=0;Z<Q.length;Z++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[Z]=Math.floor(S7(Q[Z]/255)*255);else Q[Z]=S7(Q[Z]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var CK=0;class J1{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:CK++}),this.uuid=e8(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(Q instanceof VideoFrame)J.set(Q.displayHeight,Q.displayWidth,0);else if(Q!==null)J.set(Q.width,Q.height,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let Z={uuid:this.uuid,url:""},W=this.data;if(W!==null){let H;if(Array.isArray(W)){H=[];for(let $=0,K=W.length;$<K;$++)if(W[$].isDataTexture)H.push(rJ(W[$].image));else H.push(rJ(W[$]))}else H=rJ(W);Z.url=H}if(!Q)J.images[this.uuid]=Z;return Z}}function rJ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return GZ.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var zK=0,tJ=new h;class f6 extends e7{constructor(J=f6.DEFAULT_IMAGE,Q=f6.DEFAULT_MAPPING,Z=1001,W=1001,H=1006,$=1008,K=1023,X=1009,U=f6.DEFAULT_ANISOTROPY,Y=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:zK++}),this.uuid=e8(),this.name="",this.source=new J1(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=Z,this.wrapT=W,this.magFilter=H,this.minFilter=$,this.anisotropy=U,this.format=K,this.internalFormat=null,this.type=X,this.offset=new y0(0,0),this.repeat=new y0(1,1),this.center=new y0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new n0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=Y,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(tJ).x}get height(){return this.source.getSize(tJ).y}get depth(){return this.source.getSize(tJ).z}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let Z=J[Q];if(Z===void 0){console.warn(`THREE.Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){console.warn(`THREE.Texture.setValues(): property '${Q}' does not exist.`);continue}if(W&&Z&&(W.isVector2&&Z.isVector2))W.copy(Z);else if(W&&Z&&(W.isVector3&&Z.isVector3))W.copy(Z);else if(W&&Z&&(W.isMatrix3&&Z.isMatrix3))W.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let Z={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(!Q)J.textures[this.uuid]=Z;return Z}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}f6.DEFAULT_IMAGE=null;f6.DEFAULT_MAPPING=300;f6.DEFAULT_ANISOTROPY=1;class L6{constructor(J=0,Q=0,Z=0,W=1){L6.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=Z,this.w=W}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,Z,W){return this.x=J,this.y=Q,this.z=Z,this.w=W,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,Z=this.y,W=this.z,H=this.w,$=J.elements;return this.x=$[0]*Q+$[4]*Z+$[8]*W+$[12]*H,this.y=$[1]*Q+$[5]*Z+$[9]*W+$[13]*H,this.z=$[2]*Q+$[6]*Z+$[10]*W+$[14]*H,this.w=$[3]*Q+$[7]*Z+$[11]*W+$[15]*H,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,Z,W,H,$=0.01,K=0.1,X=J.elements,U=X[0],Y=X[4],G=X[8],N=X[1],E=X[5],q=X[9],V=X[2],R=X[6],O=X[10];if(Math.abs(Y-N)<0.01&&Math.abs(G-V)<0.01&&Math.abs(q-R)<0.01){if(Math.abs(Y+N)<0.1&&Math.abs(G+V)<0.1&&Math.abs(q+R)<0.1&&Math.abs(U+E+O-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let P=(U+1)/2,B=(E+1)/2,C=(O+1)/2,A=(Y+N)/4,T=(G+V)/4,w=(q+R)/4;if(P>B&&P>C)if(P<0.01)Z=0,W=0.707106781,H=0.707106781;else Z=Math.sqrt(P),W=A/Z,H=T/Z;else if(B>C)if(B<0.01)Z=0.707106781,W=0,H=0.707106781;else W=Math.sqrt(B),Z=A/W,H=w/W;else if(C<0.01)Z=0.707106781,W=0.707106781,H=0;else H=Math.sqrt(C),Z=T/H,W=w/H;return this.set(Z,W,H,Q),this}let D=Math.sqrt((R-q)*(R-q)+(G-V)*(G-V)+(N-Y)*(N-Y));if(Math.abs(D)<0.001)D=1;return this.x=(R-q)/D,this.y=(G-V)/D,this.z=(N-Y)/D,this.w=Math.acos((U+E+O-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=r0(this.x,J.x,Q.x),this.y=r0(this.y,J.y,Q.y),this.z=r0(this.z,J.z,Q.z),this.w=r0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=r0(this.x,J,Q),this.y=r0(this.y,J,Q),this.z=r0(this.z,J,Q),this.w=r0(this.w,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(r0(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this.w=J.w+(Q.w-J.w)*Z,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class EZ extends e7{constructor(J=1,Q=1,Z={}){super();Z=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},Z),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=Z.depth,this.scissor=new L6(0,0,J,Q),this.scissorTest=!1,this.viewport=new L6(0,0,J,Q);let W={width:J,height:Q,depth:Z.depth},H=new f6(W);this.textures=[];let $=Z.count;for(let K=0;K<$;K++)this.textures[K]=H.clone(),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;this._setTextureOptions(Z),this.depthBuffer=Z.depthBuffer,this.stencilBuffer=Z.stencilBuffer,this.resolveDepthBuffer=Z.resolveDepthBuffer,this.resolveStencilBuffer=Z.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=Z.depthTexture,this.samples=Z.samples,this.multiview=Z.multiview}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let Z=0;Z<this.textures.length;Z++)this.textures[Z].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,Z=1){if(this.width!==J||this.height!==Q||this.depth!==Z){this.width=J,this.height=Q,this.depth=Z;for(let W=0,H=this.textures.length;W<H;W++)this.textures[W].image.width=J,this.textures[W].image.height=Q,this.textures[W].image.depth=Z,this.textures[W].isArrayTexture=this.textures[W].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,Z=J.textures.length;Q<Z;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let W=Object.assign({},J.textures[Q].image);this.textures[Q].source=new J1(W)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class v7 extends EZ{constructor(J=1,Q=1,Z={}){super(J,Q,Z);this.isWebGLRenderTarget=!0}}class WJ extends f6{constructor(J=null,Q=1,Z=1,W=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:Z,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class NZ extends f6{constructor(J=null,Q=1,Z=1,W=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:Z,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class f7{constructor(J=new h(1/0,1/0,1/0),Q=new h(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q+=3)this.expandByPoint(Y7.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,Z=J.count;Q<Z;Q++)this.expandByPoint(Y7.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let Z=Y7.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(Z),this.max.copy(J).add(Z),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let Z=J.geometry;if(Z!==void 0){let H=Z.getAttribute("position");if(Q===!0&&H!==void 0&&J.isInstancedMesh!==!0)for(let $=0,K=H.count;$<K;$++){if(J.isMesh===!0)J.getVertexPosition($,Y7);else Y7.fromBufferAttribute(H,$);Y7.applyMatrix4(J.matrixWorld),this.expandByPoint(Y7)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();k1.copy(J.boundingBox)}else{if(Z.boundingBox===null)Z.computeBoundingBox();k1.copy(Z.boundingBox)}k1.applyMatrix4(J.matrixWorld),this.union(k1)}}let W=J.children;for(let H=0,$=W.length;H<$;H++)this.expandByObject(W[H],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,Y7),Y7.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,Z;if(J.normal.x>0)Q=J.normal.x*this.min.x,Z=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,Z=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,Z+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,Z+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,Z+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,Z+=J.normal.z*this.min.z;return Q<=-J.constant&&Z>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(y8),B1.subVectors(this.max,y8),n9.subVectors(J.a,y8),s9.subVectors(J.b,y8),o9.subVectors(J.c,y8),u7.subVectors(s9,n9),m7.subVectors(o9,s9),E9.subVectors(n9,o9);let Q=[0,-u7.z,u7.y,0,-m7.z,m7.y,0,-E9.z,E9.y,u7.z,0,-u7.x,m7.z,0,-m7.x,E9.z,0,-E9.x,-u7.y,u7.x,0,-m7.y,m7.x,0,-E9.y,E9.x,0];if(!eJ(Q,n9,s9,o9,B1))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!eJ(Q,n9,s9,o9,B1))return!1;return _1.crossVectors(u7,m7),Q=[_1.x,_1.y,_1.z],eJ(Q,n9,s9,o9,B1)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,Y7).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(Y7).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return z7[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),z7[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),z7[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),z7[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),z7[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),z7[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),z7[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),z7[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(z7),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var z7=[new h,new h,new h,new h,new h,new h,new h,new h],Y7=new h,k1=new f7,n9=new h,s9=new h,o9=new h,u7=new h,m7=new h,E9=new h,y8=new h,B1=new h,_1=new h,N9=new h;function eJ(J,Q,Z,W,H){for(let $=0,K=J.length-3;$<=K;$+=3){N9.fromArray(J,$);let X=H.x*Math.abs(N9.x)+H.y*Math.abs(N9.y)+H.z*Math.abs(N9.z),U=Q.dot(N9),Y=Z.dot(N9),G=W.dot(N9);if(Math.max(-Math.max(U,Y,G),Math.min(U,Y,G))>X)return!1}return!0}var PK=new f7,h8=new h,JQ=new h;class M9{constructor(J=new h,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let Z=this.center;if(Q!==void 0)Z.copy(Q);else PK.setFromPoints(J).getCenter(Z);let W=0;for(let H=0,$=J.length;H<$;H++)W=Math.max(W,Z.distanceToSquared(J[H]));return this.radius=Math.sqrt(W),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let Z=this.center.distanceToSquared(J);if(Q.copy(J),Z>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;h8.subVectors(J,this.center);let Q=h8.lengthSq();if(Q>this.radius*this.radius){let Z=Math.sqrt(Q),W=(Z-this.radius)*0.5;this.center.addScaledVector(h8,W/Z),this.radius+=W}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else JQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(h8.copy(J.center).add(JQ)),this.expandByPoint(h8.copy(J.center).sub(JQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var P7=new h,QQ=new h,C1=new h,c7=new h,ZQ=new h,z1=new h,WQ=new h;class qZ{constructor(J=new h,Q=new h(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,P7)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let Z=Q.dot(this.direction);if(Z<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,Z)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=P7.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return P7.copy(this.origin).addScaledVector(this.direction,Q),P7.distanceToSquared(J)}distanceSqToSegment(J,Q,Z,W){QQ.copy(J).add(Q).multiplyScalar(0.5),C1.copy(Q).sub(J).normalize(),c7.copy(this.origin).sub(QQ);let H=J.distanceTo(Q)*0.5,$=-this.direction.dot(C1),K=c7.dot(this.direction),X=-c7.dot(C1),U=c7.lengthSq(),Y=Math.abs(1-$*$),G,N,E,q;if(Y>0)if(G=$*X-K,N=$*K-X,q=H*Y,G>=0)if(N>=-q)if(N<=q){let V=1/Y;G*=V,N*=V,E=G*(G+$*N+2*K)+N*($*G+N+2*X)+U}else N=H,G=Math.max(0,-($*N+K)),E=-G*G+N*(N+2*X)+U;else N=-H,G=Math.max(0,-($*N+K)),E=-G*G+N*(N+2*X)+U;else if(N<=-q)G=Math.max(0,-(-$*H+K)),N=G>0?-H:Math.min(Math.max(-H,-X),H),E=-G*G+N*(N+2*X)+U;else if(N<=q)G=0,N=Math.min(Math.max(-H,-X),H),E=N*(N+2*X)+U;else G=Math.max(0,-($*H+K)),N=G>0?H:Math.min(Math.max(-H,-X),H),E=-G*G+N*(N+2*X)+U;else N=$>0?-H:H,G=Math.max(0,-($*N+K)),E=-G*G+N*(N+2*X)+U;if(Z)Z.copy(this.origin).addScaledVector(this.direction,G);if(W)W.copy(QQ).addScaledVector(C1,N);return E}intersectSphere(J,Q){P7.subVectors(J.center,this.origin);let Z=P7.dot(this.direction),W=P7.dot(P7)-Z*Z,H=J.radius*J.radius;if(W>H)return null;let $=Math.sqrt(H-W),K=Z-$,X=Z+$;if(X<0)return null;if(K<0)return this.at(X,Q);return this.at(K,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let Z=-(this.origin.dot(J.normal)+J.constant)/Q;return Z>=0?Z:null}intersectPlane(J,Q){let Z=this.distanceToPlane(J);if(Z===null)return null;return this.at(Z,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let Z,W,H,$,K,X,U=1/this.direction.x,Y=1/this.direction.y,G=1/this.direction.z,N=this.origin;if(U>=0)Z=(J.min.x-N.x)*U,W=(J.max.x-N.x)*U;else Z=(J.max.x-N.x)*U,W=(J.min.x-N.x)*U;if(Y>=0)H=(J.min.y-N.y)*Y,$=(J.max.y-N.y)*Y;else H=(J.max.y-N.y)*Y,$=(J.min.y-N.y)*Y;if(Z>$||H>W)return null;if(H>Z||isNaN(Z))Z=H;if($<W||isNaN(W))W=$;if(G>=0)K=(J.min.z-N.z)*G,X=(J.max.z-N.z)*G;else K=(J.max.z-N.z)*G,X=(J.min.z-N.z)*G;if(Z>X||K>W)return null;if(K>Z||Z!==Z)Z=K;if(X<W||W!==W)W=X;if(W<0)return null;return this.at(Z>=0?Z:W,Q)}intersectsBox(J){return this.intersectBox(J,P7)!==null}intersectTriangle(J,Q,Z,W,H){ZQ.subVectors(Q,J),z1.subVectors(Z,J),WQ.crossVectors(ZQ,z1);let $=this.direction.dot(WQ),K;if($>0){if(W)return null;K=1}else if($<0)K=-1,$=-$;else return null;c7.subVectors(this.origin,J);let X=K*this.direction.dot(z1.crossVectors(c7,z1));if(X<0)return null;let U=K*this.direction.dot(ZQ.cross(c7));if(U<0)return null;if(X+U>$)return null;let Y=-K*c7.dot(WQ);if(Y<0)return null;return this.at(Y/$,H)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Y6{constructor(J,Q,Z,W,H,$,K,X,U,Y,G,N,E,q,V,R){if(Y6.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,Z,W,H,$,K,X,U,Y,G,N,E,q,V,R)}set(J,Q,Z,W,H,$,K,X,U,Y,G,N,E,q,V,R){let O=this.elements;return O[0]=J,O[4]=Q,O[8]=Z,O[12]=W,O[1]=H,O[5]=$,O[9]=K,O[13]=X,O[2]=U,O[6]=Y,O[10]=G,O[14]=N,O[3]=E,O[7]=q,O[11]=V,O[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Y6().fromArray(this.elements)}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],Q[9]=Z[9],Q[10]=Z[10],Q[11]=Z[11],Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],Q[15]=Z[15],this}copyPosition(J){let Q=this.elements,Z=J.elements;return Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,Z){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),Z.setFromMatrixColumn(this,2),this}makeBasis(J,Q,Z){return this.set(J.x,Q.x,Z.x,0,J.y,Q.y,Z.y,0,J.z,Q.z,Z.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,Z=J.elements,W=1/i9.setFromMatrixColumn(J,0).length(),H=1/i9.setFromMatrixColumn(J,1).length(),$=1/i9.setFromMatrixColumn(J,2).length();return Q[0]=Z[0]*W,Q[1]=Z[1]*W,Q[2]=Z[2]*W,Q[3]=0,Q[4]=Z[4]*H,Q[5]=Z[5]*H,Q[6]=Z[6]*H,Q[7]=0,Q[8]=Z[8]*$,Q[9]=Z[9]*$,Q[10]=Z[10]*$,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,Z=J.x,W=J.y,H=J.z,$=Math.cos(Z),K=Math.sin(Z),X=Math.cos(W),U=Math.sin(W),Y=Math.cos(H),G=Math.sin(H);if(J.order==="XYZ"){let N=$*Y,E=$*G,q=K*Y,V=K*G;Q[0]=X*Y,Q[4]=-X*G,Q[8]=U,Q[1]=E+q*U,Q[5]=N-V*U,Q[9]=-K*X,Q[2]=V-N*U,Q[6]=q+E*U,Q[10]=$*X}else if(J.order==="YXZ"){let N=X*Y,E=X*G,q=U*Y,V=U*G;Q[0]=N+V*K,Q[4]=q*K-E,Q[8]=$*U,Q[1]=$*G,Q[5]=$*Y,Q[9]=-K,Q[2]=E*K-q,Q[6]=V+N*K,Q[10]=$*X}else if(J.order==="ZXY"){let N=X*Y,E=X*G,q=U*Y,V=U*G;Q[0]=N-V*K,Q[4]=-$*G,Q[8]=q+E*K,Q[1]=E+q*K,Q[5]=$*Y,Q[9]=V-N*K,Q[2]=-$*U,Q[6]=K,Q[10]=$*X}else if(J.order==="ZYX"){let N=$*Y,E=$*G,q=K*Y,V=K*G;Q[0]=X*Y,Q[4]=q*U-E,Q[8]=N*U+V,Q[1]=X*G,Q[5]=V*U+N,Q[9]=E*U-q,Q[2]=-U,Q[6]=K*X,Q[10]=$*X}else if(J.order==="YZX"){let N=$*X,E=$*U,q=K*X,V=K*U;Q[0]=X*Y,Q[4]=V-N*G,Q[8]=q*G+E,Q[1]=G,Q[5]=$*Y,Q[9]=-K*Y,Q[2]=-U*Y,Q[6]=E*G+q,Q[10]=N-V*G}else if(J.order==="XZY"){let N=$*X,E=$*U,q=K*X,V=K*U;Q[0]=X*Y,Q[4]=-G,Q[8]=U*Y,Q[1]=N*G+V,Q[5]=$*Y,Q[9]=E*G-q,Q[2]=q*G-E,Q[6]=K*Y,Q[10]=V*G+N}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(IK,J,wK)}lookAt(J,Q,Z){let W=this.elements;if(i6.subVectors(J,Q),i6.lengthSq()===0)i6.z=1;if(i6.normalize(),n7.crossVectors(Z,i6),n7.lengthSq()===0){if(Math.abs(Z.z)===1)i6.x+=0.0001;else i6.z+=0.0001;i6.normalize(),n7.crossVectors(Z,i6)}return n7.normalize(),P1.crossVectors(i6,n7),W[0]=n7.x,W[4]=P1.x,W[8]=i6.x,W[1]=n7.y,W[5]=P1.y,W[9]=i6.y,W[2]=n7.z,W[6]=P1.z,W[10]=i6.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,W=Q.elements,H=this.elements,$=Z[0],K=Z[4],X=Z[8],U=Z[12],Y=Z[1],G=Z[5],N=Z[9],E=Z[13],q=Z[2],V=Z[6],R=Z[10],O=Z[14],D=Z[3],P=Z[7],B=Z[11],C=Z[15],A=W[0],T=W[4],w=W[8],l=W[12],_=W[1],L=W[5],I=W[9],v=W[13],b=W[2],f=W[6],s=W[10],n=W[14],Z0=W[3],t=W[7],E0=W[11],O0=W[15];return H[0]=$*A+K*_+X*b+U*Z0,H[4]=$*T+K*L+X*f+U*t,H[8]=$*w+K*I+X*s+U*E0,H[12]=$*l+K*v+X*n+U*O0,H[1]=Y*A+G*_+N*b+E*Z0,H[5]=Y*T+G*L+N*f+E*t,H[9]=Y*w+G*I+N*s+E*E0,H[13]=Y*l+G*v+N*n+E*O0,H[2]=q*A+V*_+R*b+O*Z0,H[6]=q*T+V*L+R*f+O*t,H[10]=q*w+V*I+R*s+O*E0,H[14]=q*l+V*v+R*n+O*O0,H[3]=D*A+P*_+B*b+C*Z0,H[7]=D*T+P*L+B*f+C*t,H[11]=D*w+P*I+B*s+C*E0,H[15]=D*l+P*v+B*n+C*O0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[4],W=J[8],H=J[12],$=J[1],K=J[5],X=J[9],U=J[13],Y=J[2],G=J[6],N=J[10],E=J[14],q=J[3],V=J[7],R=J[11],O=J[15];return q*(+H*X*G-W*U*G-H*K*N+Z*U*N+W*K*E-Z*X*E)+V*(+Q*X*E-Q*U*N+H*$*N-W*$*E+W*U*Y-H*X*Y)+R*(+Q*U*G-Q*K*E-H*$*G+Z*$*E+H*K*Y-Z*U*Y)+O*(-W*K*Y-Q*X*G+Q*K*N+W*$*G-Z*$*N+Z*X*Y)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,Z){let W=this.elements;if(J.isVector3)W[12]=J.x,W[13]=J.y,W[14]=J.z;else W[12]=J,W[13]=Q,W[14]=Z;return this}invert(){let J=this.elements,Q=J[0],Z=J[1],W=J[2],H=J[3],$=J[4],K=J[5],X=J[6],U=J[7],Y=J[8],G=J[9],N=J[10],E=J[11],q=J[12],V=J[13],R=J[14],O=J[15],D=G*R*U-V*N*U+V*X*E-K*R*E-G*X*O+K*N*O,P=q*N*U-Y*R*U-q*X*E+$*R*E+Y*X*O-$*N*O,B=Y*V*U-q*G*U+q*K*E-$*V*E-Y*K*O+$*G*O,C=q*G*X-Y*V*X-q*K*N+$*V*N+Y*K*R-$*G*R,A=Q*D+Z*P+W*B+H*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return J[0]=D*T,J[1]=(V*N*H-G*R*H-V*W*E+Z*R*E+G*W*O-Z*N*O)*T,J[2]=(K*R*H-V*X*H+V*W*U-Z*R*U-K*W*O+Z*X*O)*T,J[3]=(G*X*H-K*N*H-G*W*U+Z*N*U+K*W*E-Z*X*E)*T,J[4]=P*T,J[5]=(Y*R*H-q*N*H+q*W*E-Q*R*E-Y*W*O+Q*N*O)*T,J[6]=(q*X*H-$*R*H-q*W*U+Q*R*U+$*W*O-Q*X*O)*T,J[7]=($*N*H-Y*X*H+Y*W*U-Q*N*U-$*W*E+Q*X*E)*T,J[8]=B*T,J[9]=(q*G*H-Y*V*H-q*Z*E+Q*V*E+Y*Z*O-Q*G*O)*T,J[10]=($*V*H-q*K*H+q*Z*U-Q*V*U-$*Z*O+Q*K*O)*T,J[11]=(Y*K*H-$*G*H-Y*Z*U+Q*G*U+$*Z*E-Q*K*E)*T,J[12]=C*T,J[13]=(Y*V*W-q*G*W+q*Z*N-Q*V*N-Y*Z*R+Q*G*R)*T,J[14]=(q*K*W-$*V*W-q*Z*X+Q*V*X+$*Z*R-Q*K*R)*T,J[15]=($*G*W-Y*K*W+Y*Z*X-Q*G*X-$*Z*N+Q*K*N)*T,this}scale(J){let Q=this.elements,Z=J.x,W=J.y,H=J.z;return Q[0]*=Z,Q[4]*=W,Q[8]*=H,Q[1]*=Z,Q[5]*=W,Q[9]*=H,Q[2]*=Z,Q[6]*=W,Q[10]*=H,Q[3]*=Z,Q[7]*=W,Q[11]*=H,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],Z=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],W=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,Z,W))}makeTranslation(J,Q,Z){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,Z,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(1,0,0,0,0,Q,-Z,0,0,Z,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,0,Z,0,0,1,0,0,-Z,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,0,Z,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let Z=Math.cos(Q),W=Math.sin(Q),H=1-Z,$=J.x,K=J.y,X=J.z,U=H*$,Y=H*K;return this.set(U*$+Z,U*K-W*X,U*X+W*K,0,U*K+W*X,Y*K+Z,Y*X-W*$,0,U*X-W*K,Y*X+W*$,H*X*X+Z,0,0,0,0,1),this}makeScale(J,Q,Z){return this.set(J,0,0,0,0,Q,0,0,0,0,Z,0,0,0,0,1),this}makeShear(J,Q,Z,W,H,$){return this.set(1,Z,H,0,J,1,$,0,Q,W,1,0,0,0,0,1),this}compose(J,Q,Z){let W=this.elements,H=Q._x,$=Q._y,K=Q._z,X=Q._w,U=H+H,Y=$+$,G=K+K,N=H*U,E=H*Y,q=H*G,V=$*Y,R=$*G,O=K*G,D=X*U,P=X*Y,B=X*G,C=Z.x,A=Z.y,T=Z.z;return W[0]=(1-(V+O))*C,W[1]=(E+B)*C,W[2]=(q-P)*C,W[3]=0,W[4]=(E-B)*A,W[5]=(1-(N+O))*A,W[6]=(R+D)*A,W[7]=0,W[8]=(q+P)*T,W[9]=(R-D)*T,W[10]=(1-(N+V))*T,W[11]=0,W[12]=J.x,W[13]=J.y,W[14]=J.z,W[15]=1,this}decompose(J,Q,Z){let W=this.elements,H=i9.set(W[0],W[1],W[2]).length(),$=i9.set(W[4],W[5],W[6]).length(),K=i9.set(W[8],W[9],W[10]).length();if(this.determinant()<0)H=-H;J.x=W[12],J.y=W[13],J.z=W[14],U7.copy(this);let U=1/H,Y=1/$,G=1/K;return U7.elements[0]*=U,U7.elements[1]*=U,U7.elements[2]*=U,U7.elements[4]*=Y,U7.elements[5]*=Y,U7.elements[6]*=Y,U7.elements[8]*=G,U7.elements[9]*=G,U7.elements[10]*=G,Q.setFromRotationMatrix(U7),Z.x=H,Z.y=$,Z.z=K,this}makePerspective(J,Q,Z,W,H,$,K=2000,X=!1){let U=this.elements,Y=2*H/(Q-J),G=2*H/(Z-W),N=(Q+J)/(Q-J),E=(Z+W)/(Z-W),q,V;if(X)q=H/($-H),V=$*H/($-H);else if(K===2000)q=-($+H)/($-H),V=-2*$*H/($-H);else if(K===2001)q=-$/($-H),V=-$*H/($-H);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+K);return U[0]=Y,U[4]=0,U[8]=N,U[12]=0,U[1]=0,U[5]=G,U[9]=E,U[13]=0,U[2]=0,U[6]=0,U[10]=q,U[14]=V,U[3]=0,U[7]=0,U[11]=-1,U[15]=0,this}makeOrthographic(J,Q,Z,W,H,$,K=2000,X=!1){let U=this.elements,Y=2/(Q-J),G=2/(Z-W),N=-(Q+J)/(Q-J),E=-(Z+W)/(Z-W),q,V;if(X)q=1/($-H),V=$/($-H);else if(K===2000)q=-2/($-H),V=-($+H)/($-H);else if(K===2001)q=-1/($-H),V=-H/($-H);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+K);return U[0]=Y,U[4]=0,U[8]=0,U[12]=N,U[1]=0,U[5]=G,U[9]=0,U[13]=E,U[2]=0,U[6]=0,U[10]=q,U[14]=V,U[3]=0,U[7]=0,U[11]=0,U[15]=1,this}equals(J){let Q=this.elements,Z=J.elements;for(let W=0;W<16;W++)if(Q[W]!==Z[W])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<16;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J[Q+9]=Z[9],J[Q+10]=Z[10],J[Q+11]=Z[11],J[Q+12]=Z[12],J[Q+13]=Z[13],J[Q+14]=Z[14],J[Q+15]=Z[15],J}}var i9=new h,U7=new Y6,IK=new h(0,0,0),wK=new h(1,1,1),n7=new h,P1=new h,i6=new h,_W=new Y6,CW=new J9;class E7{constructor(J=0,Q=0,Z=0,W=E7.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=Z,this._order=W}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,Z,W=this._order){return this._x=J,this._y=Q,this._z=Z,this._order=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,Z=!0){let W=J.elements,H=W[0],$=W[4],K=W[8],X=W[1],U=W[5],Y=W[9],G=W[2],N=W[6],E=W[10];switch(Q){case"XYZ":if(this._y=Math.asin(r0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(-Y,E),this._z=Math.atan2(-$,H);else this._x=Math.atan2(N,U),this._z=0;break;case"YXZ":if(this._x=Math.asin(-r0(Y,-1,1)),Math.abs(Y)<0.9999999)this._y=Math.atan2(K,E),this._z=Math.atan2(X,U);else this._y=Math.atan2(-G,H),this._z=0;break;case"ZXY":if(this._x=Math.asin(r0(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(-G,E),this._z=Math.atan2(-$,U);else this._y=0,this._z=Math.atan2(X,H);break;case"ZYX":if(this._y=Math.asin(-r0(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(N,E),this._z=Math.atan2(X,H);else this._x=0,this._z=Math.atan2(-$,U);break;case"YZX":if(this._z=Math.asin(r0(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-Y,U),this._y=Math.atan2(-G,H);else this._x=0,this._y=Math.atan2(K,E);break;case"XZY":if(this._z=Math.asin(-r0($,-1,1)),Math.abs($)<0.9999999)this._x=Math.atan2(N,U),this._y=Math.atan2(K,H);else this._x=Math.atan2(-Y,E),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,Z===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,Z){return _W.makeRotationFromQuaternion(J),this.setFromRotationMatrix(_W,Q,Z)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return CW.setFromEuler(this),this.setFromQuaternion(CW,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}E7.DEFAULT_ORDER="XYZ";class HJ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var TK=0,zW=new h,a9=new J9,I7=new Y6,I1=new h,x8=new h,AK=new h,SK=new J9,PW=new h(1,0,0),IW=new h(0,1,0),wW=new h(0,0,1),TW={type:"added"},jK={type:"removed"},r9={type:"childadded",child:null},HQ={type:"childremoved",child:null};class w6 extends e7{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:TK++}),this.uuid=e8(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=w6.DEFAULT_UP.clone();let J=new h,Q=new E7,Z=new J9,W=new h(1,1,1);function H(){Z.setFromEuler(Q,!1)}function $(){Q.setFromQuaternion(Z,void 0,!1)}Q._onChange(H),Z._onChange($),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:Z},scale:{configurable:!0,enumerable:!0,value:W},modelViewMatrix:{value:new Y6},normalMatrix:{value:new n0}}),this.matrix=new Y6,this.matrixWorld=new Y6,this.matrixAutoUpdate=w6.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=w6.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new HJ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return a9.setFromAxisAngle(J,Q),this.quaternion.multiply(a9),this}rotateOnWorldAxis(J,Q){return a9.setFromAxisAngle(J,Q),this.quaternion.premultiply(a9),this}rotateX(J){return this.rotateOnAxis(PW,J)}rotateY(J){return this.rotateOnAxis(IW,J)}rotateZ(J){return this.rotateOnAxis(wW,J)}translateOnAxis(J,Q){return zW.copy(J).applyQuaternion(this.quaternion),this.position.add(zW.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(PW,J)}translateY(J){return this.translateOnAxis(IW,J)}translateZ(J){return this.translateOnAxis(wW,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(I7.copy(this.matrixWorld).invert())}lookAt(J,Q,Z){if(J.isVector3)I1.copy(J);else I1.set(J,Q,Z);let W=this.parent;if(this.updateWorldMatrix(!0,!1),x8.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)I7.lookAt(x8,I1,this.up);else I7.lookAt(I1,x8,this.up);if(this.quaternion.setFromRotationMatrix(I7),W)I7.extractRotation(W.matrixWorld),a9.setFromRotationMatrix(I7),this.quaternion.premultiply(a9.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(TW),r9.child=J,this.dispatchEvent(r9),r9.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.remove(arguments[Z]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(jK),HQ.child=J,this.dispatchEvent(HQ),HQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),I7.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),I7.multiply(J.parent.matrixWorld);return J.applyMatrix4(I7),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(TW),r9.child=J,this.dispatchEvent(r9),r9.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let Z=0,W=this.children.length;Z<W;Z++){let $=this.children[Z].getObjectByProperty(J,Q);if($!==void 0)return $}return}getObjectsByProperty(J,Q,Z=[]){if(this[J]===Q)Z.push(this);let W=this.children;for(let H=0,$=W.length;H<$;H++)W[H].getObjectsByProperty(J,Q,Z);return Z}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(x8,J,AK),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(x8,SK,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let Z=0,W=Q.length;Z<W;Z++)Q[Z].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let Z=0,W=Q.length;Z<W;Z++)Q[Z].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let Z=0,W=Q.length;Z<W;Z++)Q[Z].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let Z=this.parent;if(J===!0&&Z!==null)Z.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let W=this.children;for(let H=0,$=W.length;H<$;H++)W[H].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",Z={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Z.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let W={};if(W.uuid=this.uuid,W.type=this.type,this.name!=="")W.name=this.name;if(this.castShadow===!0)W.castShadow=!0;if(this.receiveShadow===!0)W.receiveShadow=!0;if(this.visible===!1)W.visible=!1;if(this.frustumCulled===!1)W.frustumCulled=!1;if(this.renderOrder!==0)W.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)W.userData=this.userData;if(W.layers=this.layers.mask,W.matrix=this.matrix.toArray(),W.up=this.up.toArray(),this.matrixAutoUpdate===!1)W.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(W.type="InstancedMesh",W.count=this.count,W.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)W.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(W.type="BatchedMesh",W.perObjectFrustumCulled=this.perObjectFrustumCulled,W.sortObjects=this.sortObjects,W.drawRanges=this._drawRanges,W.reservedRanges=this._reservedRanges,W.geometryInfo=this._geometryInfo.map((K)=>({...K,boundingBox:K.boundingBox?K.boundingBox.toJSON():void 0,boundingSphere:K.boundingSphere?K.boundingSphere.toJSON():void 0})),W.instanceInfo=this._instanceInfo.map((K)=>({...K})),W.availableInstanceIds=this._availableInstanceIds.slice(),W.availableGeometryIds=this._availableGeometryIds.slice(),W.nextIndexStart=this._nextIndexStart,W.nextVertexStart=this._nextVertexStart,W.geometryCount=this._geometryCount,W.maxInstanceCount=this._maxInstanceCount,W.maxVertexCount=this._maxVertexCount,W.maxIndexCount=this._maxIndexCount,W.geometryInitialized=this._geometryInitialized,W.matricesTexture=this._matricesTexture.toJSON(J),W.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)W.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)W.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)W.boundingBox=this.boundingBox.toJSON()}function H(K,X){if(K[X.uuid]===void 0)K[X.uuid]=X.toJSON(J);return X.uuid}if(this.isScene){if(this.background){if(this.background.isColor)W.background=this.background.toJSON();else if(this.background.isTexture)W.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)W.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){W.geometry=H(J.geometries,this.geometry);let K=this.geometry.parameters;if(K!==void 0&&K.shapes!==void 0){let X=K.shapes;if(Array.isArray(X))for(let U=0,Y=X.length;U<Y;U++){let G=X[U];H(J.shapes,G)}else H(J.shapes,X)}}if(this.isSkinnedMesh){if(W.bindMode=this.bindMode,W.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)H(J.skeletons,this.skeleton),W.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let K=[];for(let X=0,U=this.material.length;X<U;X++)K.push(H(J.materials,this.material[X]));W.material=K}else W.material=H(J.materials,this.material);if(this.children.length>0){W.children=[];for(let K=0;K<this.children.length;K++)W.children.push(this.children[K].toJSON(J).object)}if(this.animations.length>0){W.animations=[];for(let K=0;K<this.animations.length;K++){let X=this.animations[K];W.animations.push(H(J.animations,X))}}if(Q){let K=$(J.geometries),X=$(J.materials),U=$(J.textures),Y=$(J.images),G=$(J.shapes),N=$(J.skeletons),E=$(J.animations),q=$(J.nodes);if(K.length>0)Z.geometries=K;if(X.length>0)Z.materials=X;if(U.length>0)Z.textures=U;if(Y.length>0)Z.images=Y;if(G.length>0)Z.shapes=G;if(N.length>0)Z.skeletons=N;if(E.length>0)Z.animations=E;if(q.length>0)Z.nodes=q}return Z.object=W,Z;function $(K){let X=[];for(let U in K){let Y=K[U];delete Y.metadata,X.push(Y)}return X}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let Z=0;Z<J.children.length;Z++){let W=J.children[Z];this.add(W.clone())}return this}}w6.DEFAULT_UP=new h(0,1,0);w6.DEFAULT_MATRIX_AUTO_UPDATE=!0;w6.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var G7=new h,w7=new h,$Q=new h,T7=new h,t9=new h,e9=new h,AW=new h,KQ=new h,XQ=new h,YQ=new h,UQ=new L6,GQ=new L6,EQ=new L6;class W7{constructor(J=new h,Q=new h,Z=new h){this.a=J,this.b=Q,this.c=Z}static getNormal(J,Q,Z,W){W.subVectors(Z,Q),G7.subVectors(J,Q),W.cross(G7);let H=W.lengthSq();if(H>0)return W.multiplyScalar(1/Math.sqrt(H));return W.set(0,0,0)}static getBarycoord(J,Q,Z,W,H){G7.subVectors(W,Q),w7.subVectors(Z,Q),$Q.subVectors(J,Q);let $=G7.dot(G7),K=G7.dot(w7),X=G7.dot($Q),U=w7.dot(w7),Y=w7.dot($Q),G=$*U-K*K;if(G===0)return H.set(0,0,0),null;let N=1/G,E=(U*X-K*Y)*N,q=($*Y-K*X)*N;return H.set(1-E-q,q,E)}static containsPoint(J,Q,Z,W){if(this.getBarycoord(J,Q,Z,W,T7)===null)return!1;return T7.x>=0&&T7.y>=0&&T7.x+T7.y<=1}static getInterpolation(J,Q,Z,W,H,$,K,X){if(this.getBarycoord(J,Q,Z,W,T7)===null){if(X.x=0,X.y=0,"z"in X)X.z=0;if("w"in X)X.w=0;return null}return X.setScalar(0),X.addScaledVector(H,T7.x),X.addScaledVector($,T7.y),X.addScaledVector(K,T7.z),X}static getInterpolatedAttribute(J,Q,Z,W,H,$){return UQ.setScalar(0),GQ.setScalar(0),EQ.setScalar(0),UQ.fromBufferAttribute(J,Q),GQ.fromBufferAttribute(J,Z),EQ.fromBufferAttribute(J,W),$.setScalar(0),$.addScaledVector(UQ,H.x),$.addScaledVector(GQ,H.y),$.addScaledVector(EQ,H.z),$}static isFrontFacing(J,Q,Z,W){return G7.subVectors(Z,Q),w7.subVectors(J,Q),G7.cross(w7).dot(W)<0?!0:!1}set(J,Q,Z){return this.a.copy(J),this.b.copy(Q),this.c.copy(Z),this}setFromPointsAndIndices(J,Q,Z,W){return this.a.copy(J[Q]),this.b.copy(J[Z]),this.c.copy(J[W]),this}setFromAttributeAndIndices(J,Q,Z,W){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,Z),this.c.fromBufferAttribute(J,W),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return G7.subVectors(this.c,this.b),w7.subVectors(this.a,this.b),G7.cross(w7).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return W7.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return W7.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,Z,W,H){return W7.getInterpolation(J,this.a,this.b,this.c,Q,Z,W,H)}containsPoint(J){return W7.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return W7.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let Z=this.a,W=this.b,H=this.c,$,K;t9.subVectors(W,Z),e9.subVectors(H,Z),KQ.subVectors(J,Z);let X=t9.dot(KQ),U=e9.dot(KQ);if(X<=0&&U<=0)return Q.copy(Z);XQ.subVectors(J,W);let Y=t9.dot(XQ),G=e9.dot(XQ);if(Y>=0&&G<=Y)return Q.copy(W);let N=X*G-Y*U;if(N<=0&&X>=0&&Y<=0)return $=X/(X-Y),Q.copy(Z).addScaledVector(t9,$);YQ.subVectors(J,H);let E=t9.dot(YQ),q=e9.dot(YQ);if(q>=0&&E<=q)return Q.copy(H);let V=E*U-X*q;if(V<=0&&U>=0&&q<=0)return K=U/(U-q),Q.copy(Z).addScaledVector(e9,K);let R=Y*q-E*G;if(R<=0&&G-Y>=0&&E-q>=0)return AW.subVectors(H,W),K=(G-Y)/(G-Y+(E-q)),Q.copy(W).addScaledVector(AW,K);let O=1/(R+V+N);return $=V*O,K=N*O,Q.copy(Z).addScaledVector(t9,$).addScaledVector(e9,K)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var nH={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},s7={h:0,s:0,l:0},w1={h:0,s:0,l:0};function NQ(J,Q,Z){if(Z<0)Z+=1;if(Z>1)Z-=1;if(Z<0.16666666666666666)return J+(Q-J)*6*Z;if(Z<0.5)return Q;if(Z<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-Z);return J}class i0{constructor(J,Q,Z){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,Z)}set(J,Q,Z){if(Q===void 0&&Z===void 0){let W=J;if(W&&W.isColor)this.copy(W);else if(typeof W==="number")this.setHex(W);else if(typeof W==="string")this.setStyle(W)}else this.setRGB(J,Q,Z);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,e0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,Z,W=e0.workingColorSpace){return this.r=J,this.g=Q,this.b=Z,e0.colorSpaceToWorking(this,W),this}setHSL(J,Q,Z,W=e0.workingColorSpace){if(J=BK(J,1),Q=r0(Q,0,1),Z=r0(Z,0,1),Q===0)this.r=this.g=this.b=Z;else{let H=Z<=0.5?Z*(1+Q):Z+Q-Z*Q,$=2*Z-H;this.r=NQ($,H,J+0.3333333333333333),this.g=NQ($,H,J),this.b=NQ($,H,J-0.3333333333333333)}return e0.colorSpaceToWorking(this,W),this}setStyle(J,Q="srgb"){function Z(H){if(H===void 0)return;if(parseFloat(H)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let W;if(W=/^(\w+)\(([^\)]*)\)/.exec(J)){let H,$=W[1],K=W[2];switch($){case"rgb":case"rgba":if(H=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K))return Z(H[4]),this.setRGB(Math.min(255,parseInt(H[1],10))/255,Math.min(255,parseInt(H[2],10))/255,Math.min(255,parseInt(H[3],10))/255,Q);if(H=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K))return Z(H[4]),this.setRGB(Math.min(100,parseInt(H[1],10))/100,Math.min(100,parseInt(H[2],10))/100,Math.min(100,parseInt(H[3],10))/100,Q);break;case"hsl":case"hsla":if(H=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K))return Z(H[4]),this.setHSL(parseFloat(H[1])/360,parseFloat(H[2])/100,parseFloat(H[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(W=/^\#([A-Fa-f\d]+)$/.exec(J)){let H=W[1],$=H.length;if($===3)return this.setRGB(parseInt(H.charAt(0),16)/15,parseInt(H.charAt(1),16)/15,parseInt(H.charAt(2),16)/15,Q);else if($===6)return this.setHex(parseInt(H,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let Z=nH[J.toLowerCase()];if(Z!==void 0)this.setHex(Z,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=S7(J.r),this.g=S7(J.g),this.b=S7(J.b),this}copyLinearToSRGB(J){return this.r=H8(J.r),this.g=H8(J.g),this.b=H8(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return e0.workingToColorSpace(v6.copy(this),J),Math.round(r0(v6.r*255,0,255))*65536+Math.round(r0(v6.g*255,0,255))*256+Math.round(r0(v6.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=e0.workingColorSpace){e0.workingToColorSpace(v6.copy(this),Q);let{r:Z,g:W,b:H}=v6,$=Math.max(Z,W,H),K=Math.min(Z,W,H),X,U,Y=(K+$)/2;if(K===$)X=0,U=0;else{let G=$-K;switch(U=Y<=0.5?G/($+K):G/(2-$-K),$){case Z:X=(W-H)/G+(W<H?6:0);break;case W:X=(H-Z)/G+2;break;case H:X=(Z-W)/G+4;break}X/=6}return J.h=X,J.s=U,J.l=Y,J}getRGB(J,Q=e0.workingColorSpace){return e0.workingToColorSpace(v6.copy(this),Q),J.r=v6.r,J.g=v6.g,J.b=v6.b,J}getStyle(J="srgb"){e0.workingToColorSpace(v6.copy(this),J);let{r:Q,g:Z,b:W}=v6;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${Z.toFixed(3)} ${W.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round(Z*255)},${Math.round(W*255)})`}offsetHSL(J,Q,Z){return this.getHSL(s7),this.setHSL(s7.h+J,s7.s+Q,s7.l+Z)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,Z){return this.r=J.r+(Q.r-J.r)*Z,this.g=J.g+(Q.g-J.g)*Z,this.b=J.b+(Q.b-J.b)*Z,this}lerpHSL(J,Q){this.getHSL(s7),J.getHSL(w1);let Z=oJ(s7.h,w1.h,Q),W=oJ(s7.s,w1.s,Q),H=oJ(s7.l,w1.l,Q);return this.setHSL(Z,W,H),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,Z=this.g,W=this.b,H=J.elements;return this.r=H[0]*Q+H[3]*Z+H[6]*W,this.g=H[1]*Q+H[4]*Z+H[7]*W,this.b=H[2]*Q+H[5]*Z+H[8]*W,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var v6=new i0;i0.NAMES=nH;var vK=0;class L9 extends e7{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:vK++}),this.uuid=e8(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new i0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let Z=J[Q];if(Z===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(W&&W.isColor)W.set(Z);else if(W&&W.isVector3&&(Z&&Z.isVector3))W.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let Z={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.color&&this.color.isColor)Z.color=this.color.getHex();if(this.roughness!==void 0)Z.roughness=this.roughness;if(this.metalness!==void 0)Z.metalness=this.metalness;if(this.sheen!==void 0)Z.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Z.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Z.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Z.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)Z.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Z.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Z.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Z.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Z.shininess=this.shininess;if(this.clearcoat!==void 0)Z.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Z.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Z.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Z.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Z.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,Z.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)Z.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)Z.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)Z.dispersion=this.dispersion;if(this.iridescence!==void 0)Z.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Z.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)Z.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Z.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Z.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)Z.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Z.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Z.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)Z.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)Z.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Z.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)Z.lightMap=this.lightMap.toJSON(J).uuid,Z.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Z.aoMap=this.aoMap.toJSON(J).uuid,Z.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Z.bumpMap=this.bumpMap.toJSON(J).uuid,Z.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Z.normalMap=this.normalMap.toJSON(J).uuid,Z.normalMapType=this.normalMapType,Z.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Z.displacementMap=this.displacementMap.toJSON(J).uuid,Z.displacementScale=this.displacementScale,Z.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Z.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Z.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Z.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)Z.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Z.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Z.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(Z.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)Z.combine=this.combine}if(this.envMapRotation!==void 0)Z.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Z.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Z.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Z.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Z.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)Z.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Z.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)Z.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Z.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)Z.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Z.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Z.size=this.size;if(this.shadowSide!==null)Z.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)Z.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)Z.blending=this.blending;if(this.side!==0)Z.side=this.side;if(this.vertexColors===!0)Z.vertexColors=!0;if(this.opacity<1)Z.opacity=this.opacity;if(this.transparent===!0)Z.transparent=!0;if(this.blendSrc!==204)Z.blendSrc=this.blendSrc;if(this.blendDst!==205)Z.blendDst=this.blendDst;if(this.blendEquation!==100)Z.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)Z.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)Z.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)Z.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)Z.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)Z.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)Z.depthFunc=this.depthFunc;if(this.depthTest===!1)Z.depthTest=this.depthTest;if(this.depthWrite===!1)Z.depthWrite=this.depthWrite;if(this.colorWrite===!1)Z.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)Z.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)Z.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)Z.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)Z.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)Z.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)Z.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)Z.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)Z.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)Z.rotation=this.rotation;if(this.polygonOffset===!0)Z.polygonOffset=!0;if(this.polygonOffsetFactor!==0)Z.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)Z.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)Z.linewidth=this.linewidth;if(this.dashSize!==void 0)Z.dashSize=this.dashSize;if(this.gapSize!==void 0)Z.gapSize=this.gapSize;if(this.scale!==void 0)Z.scale=this.scale;if(this.dithering===!0)Z.dithering=!0;if(this.alphaTest>0)Z.alphaTest=this.alphaTest;if(this.alphaHash===!0)Z.alphaHash=!0;if(this.alphaToCoverage===!0)Z.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)Z.premultipliedAlpha=!0;if(this.forceSinglePass===!0)Z.forceSinglePass=!0;if(this.wireframe===!0)Z.wireframe=!0;if(this.wireframeLinewidth>1)Z.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")Z.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")Z.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)Z.flatShading=!0;if(this.visible===!1)Z.visible=!1;if(this.toneMapped===!1)Z.toneMapped=!1;if(this.fog===!1)Z.fog=!1;if(Object.keys(this.userData).length>0)Z.userData=this.userData;function W(H){let $=[];for(let K in H){let X=H[K];delete X.metadata,$.push(X)}return $}if(Q){let H=W(J.textures),$=W(J.images);if(H.length>0)Z.textures=H;if($.length>0)Z.images=$}return Z}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,Z=null;if(Q!==null){let W=Q.length;Z=Array(W);for(let H=0;H!==W;++H)Z[H]=Q[H].clone()}return this.clippingPlanes=Z,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class $J extends L9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new i0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new E7,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var _6=new h,T1=new y0,fK=0;class g6{constructor(J,Q,Z=!1){if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fK++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=Z,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,Z){J*=this.itemSize,Z*=Q.itemSize;for(let W=0,H=this.itemSize;W<H;W++)this.array[J+W]=Q.array[Z+W];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,Z=this.count;Q<Z;Q++)T1.fromBufferAttribute(this,Q),T1.applyMatrix3(J),this.setXY(Q,T1.x,T1.y);else if(this.itemSize===3)for(let Q=0,Z=this.count;Q<Z;Q++)_6.fromBufferAttribute(this,Q),_6.applyMatrix3(J),this.setXYZ(Q,_6.x,_6.y,_6.z);return this}applyMatrix4(J){for(let Q=0,Z=this.count;Q<Z;Q++)_6.fromBufferAttribute(this,Q),_6.applyMatrix4(J),this.setXYZ(Q,_6.x,_6.y,_6.z);return this}applyNormalMatrix(J){for(let Q=0,Z=this.count;Q<Z;Q++)_6.fromBufferAttribute(this,Q),_6.applyNormalMatrix(J),this.setXYZ(Q,_6.x,_6.y,_6.z);return this}transformDirection(J){for(let Q=0,Z=this.count;Q<Z;Q++)_6.fromBufferAttribute(this,Q),_6.transformDirection(J),this.setXYZ(Q,_6.x,_6.y,_6.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let Z=this.array[J*this.itemSize+Q];if(this.normalized)Z=f8(Z,this.array);return Z}setComponent(J,Q,Z){if(this.normalized)Z=u6(Z,this.array);return this.array[J*this.itemSize+Q]=Z,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=f8(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=u6(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=f8(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=u6(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=f8(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=u6(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=f8(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=u6(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,Z){if(J*=this.itemSize,this.normalized)Q=u6(Q,this.array),Z=u6(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=Z,this}setXYZ(J,Q,Z,W){if(J*=this.itemSize,this.normalized)Q=u6(Q,this.array),Z=u6(Z,this.array),W=u6(W,this.array);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=W,this}setXYZW(J,Q,Z,W,H){if(J*=this.itemSize,this.normalized)Q=u6(Q,this.array),Z=u6(Z,this.array),W=u6(W,this.array),H=u6(H,this.array);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=W,this.array[J+3]=H,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class KJ extends g6{constructor(J,Q,Z){super(new Uint16Array(J),Q,Z)}}class XJ extends g6{constructor(J,Q,Z){super(new Uint32Array(J),Q,Z)}}class C6 extends g6{constructor(J,Q,Z){super(new Float32Array(J),Q,Z)}}var yK=0,Z7=new Y6,qQ=new w6,J8=new h,a6=new f7,b8=new f7,I6=new h;class r6 extends e7{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yK++}),this.uuid=e8(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((UZ(J))?XJ:KJ)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,Z=0){this.groups.push({start:J,count:Q,materialIndex:Z})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let Z=this.attributes.normal;if(Z!==void 0){let H=new n0().getNormalMatrix(J);Z.applyNormalMatrix(H),Z.needsUpdate=!0}let W=this.attributes.tangent;if(W!==void 0)W.transformDirection(J),W.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return Z7.makeRotationFromQuaternion(J),this.applyMatrix4(Z7),this}rotateX(J){return Z7.makeRotationX(J),this.applyMatrix4(Z7),this}rotateY(J){return Z7.makeRotationY(J),this.applyMatrix4(Z7),this}rotateZ(J){return Z7.makeRotationZ(J),this.applyMatrix4(Z7),this}translate(J,Q,Z){return Z7.makeTranslation(J,Q,Z),this.applyMatrix4(Z7),this}scale(J,Q,Z){return Z7.makeScale(J,Q,Z),this.applyMatrix4(Z7),this}lookAt(J){return qQ.lookAt(J),qQ.updateMatrix(),this.applyMatrix4(qQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(J8).negate(),this.translate(J8.x,J8.y,J8.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let Z=[];for(let W=0,H=J.length;W<H;W++){let $=J[W];Z.push($.x,$.y,$.z||0)}this.setAttribute("position",new C6(Z,3))}else{let Z=Math.min(J.length,Q.count);for(let W=0;W<Z;W++){let H=J[W];Q.setXYZ(W,H.x,H.y,H.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new f7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new h(-1/0,-1/0,-1/0),new h(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let Z=0,W=Q.length;Z<W;Z++){let H=Q[Z];if(a6.setFromBufferAttribute(H),this.morphTargetsRelative)I6.addVectors(this.boundingBox.min,a6.min),this.boundingBox.expandByPoint(I6),I6.addVectors(this.boundingBox.max,a6.max),this.boundingBox.expandByPoint(I6);else this.boundingBox.expandByPoint(a6.min),this.boundingBox.expandByPoint(a6.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new M9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new h,1/0);return}if(J){let Z=this.boundingSphere.center;if(a6.setFromBufferAttribute(J),Q)for(let H=0,$=Q.length;H<$;H++){let K=Q[H];if(b8.setFromBufferAttribute(K),this.morphTargetsRelative)I6.addVectors(a6.min,b8.min),a6.expandByPoint(I6),I6.addVectors(a6.max,b8.max),a6.expandByPoint(I6);else a6.expandByPoint(b8.min),a6.expandByPoint(b8.max)}a6.getCenter(Z);let W=0;for(let H=0,$=J.count;H<$;H++)I6.fromBufferAttribute(J,H),W=Math.max(W,Z.distanceToSquared(I6));if(Q)for(let H=0,$=Q.length;H<$;H++){let K=Q[H],X=this.morphTargetsRelative;for(let U=0,Y=K.count;U<Y;U++){if(I6.fromBufferAttribute(K,U),X)J8.fromBufferAttribute(J,U),I6.add(J8);W=Math.max(W,Z.distanceToSquared(I6))}}if(this.boundingSphere.radius=Math.sqrt(W),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Z,normal:W,uv:H}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new g6(new Float32Array(4*Z.count),4));let $=this.getAttribute("tangent"),K=[],X=[];for(let w=0;w<Z.count;w++)K[w]=new h,X[w]=new h;let U=new h,Y=new h,G=new h,N=new y0,E=new y0,q=new y0,V=new h,R=new h;function O(w,l,_){U.fromBufferAttribute(Z,w),Y.fromBufferAttribute(Z,l),G.fromBufferAttribute(Z,_),N.fromBufferAttribute(H,w),E.fromBufferAttribute(H,l),q.fromBufferAttribute(H,_),Y.sub(U),G.sub(U),E.sub(N),q.sub(N);let L=1/(E.x*q.y-q.x*E.y);if(!isFinite(L))return;V.copy(Y).multiplyScalar(q.y).addScaledVector(G,-E.y).multiplyScalar(L),R.copy(G).multiplyScalar(E.x).addScaledVector(Y,-q.x).multiplyScalar(L),K[w].add(V),K[l].add(V),K[_].add(V),X[w].add(R),X[l].add(R),X[_].add(R)}let D=this.groups;if(D.length===0)D=[{start:0,count:J.count}];for(let w=0,l=D.length;w<l;++w){let _=D[w],L=_.start,I=_.count;for(let v=L,b=L+I;v<b;v+=3)O(J.getX(v+0),J.getX(v+1),J.getX(v+2))}let P=new h,B=new h,C=new h,A=new h;function T(w){C.fromBufferAttribute(W,w),A.copy(C);let l=K[w];P.copy(l),P.sub(C.multiplyScalar(C.dot(l))).normalize(),B.crossVectors(A,l);let L=B.dot(X[w])<0?-1:1;$.setXYZW(w,P.x,P.y,P.z,L)}for(let w=0,l=D.length;w<l;++w){let _=D[w],L=_.start,I=_.count;for(let v=L,b=L+I;v<b;v+=3)T(J.getX(v+0)),T(J.getX(v+1)),T(J.getX(v+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let Z=this.getAttribute("normal");if(Z===void 0)Z=new g6(new Float32Array(Q.count*3),3),this.setAttribute("normal",Z);else for(let N=0,E=Z.count;N<E;N++)Z.setXYZ(N,0,0,0);let W=new h,H=new h,$=new h,K=new h,X=new h,U=new h,Y=new h,G=new h;if(J)for(let N=0,E=J.count;N<E;N+=3){let q=J.getX(N+0),V=J.getX(N+1),R=J.getX(N+2);W.fromBufferAttribute(Q,q),H.fromBufferAttribute(Q,V),$.fromBufferAttribute(Q,R),Y.subVectors($,H),G.subVectors(W,H),Y.cross(G),K.fromBufferAttribute(Z,q),X.fromBufferAttribute(Z,V),U.fromBufferAttribute(Z,R),K.add(Y),X.add(Y),U.add(Y),Z.setXYZ(q,K.x,K.y,K.z),Z.setXYZ(V,X.x,X.y,X.z),Z.setXYZ(R,U.x,U.y,U.z)}else for(let N=0,E=Q.count;N<E;N+=3)W.fromBufferAttribute(Q,N+0),H.fromBufferAttribute(Q,N+1),$.fromBufferAttribute(Q,N+2),Y.subVectors($,H),G.subVectors(W,H),Y.cross(G),Z.setXYZ(N+0,Y.x,Y.y,Y.z),Z.setXYZ(N+1,Y.x,Y.y,Y.z),Z.setXYZ(N+2,Y.x,Y.y,Y.z);this.normalizeNormals(),Z.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,Z=J.count;Q<Z;Q++)I6.fromBufferAttribute(J,Q),I6.normalize(),J.setXYZ(Q,I6.x,I6.y,I6.z)}toNonIndexed(){function J(K,X){let{array:U,itemSize:Y,normalized:G}=K,N=new U.constructor(X.length*Y),E=0,q=0;for(let V=0,R=X.length;V<R;V++){if(K.isInterleavedBufferAttribute)E=X[V]*K.data.stride+K.offset;else E=X[V]*Y;for(let O=0;O<Y;O++)N[q++]=U[E++]}return new g6(N,Y,G)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new r6,Z=this.index.array,W=this.attributes;for(let K in W){let X=W[K],U=J(X,Z);Q.setAttribute(K,U)}let H=this.morphAttributes;for(let K in H){let X=[],U=H[K];for(let Y=0,G=U.length;Y<G;Y++){let N=U[Y],E=J(N,Z);X.push(E)}Q.morphAttributes[K]=X}Q.morphTargetsRelative=this.morphTargetsRelative;let $=this.groups;for(let K=0,X=$.length;K<X;K++){let U=$[K];Q.addGroup(U.start,U.count,U.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let X=this.parameters;for(let U in X)if(X[U]!==void 0)J[U]=X[U];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let Z=this.attributes;for(let X in Z){let U=Z[X];J.data.attributes[X]=U.toJSON(J.data)}let W={},H=!1;for(let X in this.morphAttributes){let U=this.morphAttributes[X],Y=[];for(let G=0,N=U.length;G<N;G++){let E=U[G];Y.push(E.toJSON(J.data))}if(Y.length>0)W[X]=Y,H=!0}if(H)J.data.morphAttributes=W,J.data.morphTargetsRelative=this.morphTargetsRelative;let $=this.groups;if($.length>0)J.data.groups=JSON.parse(JSON.stringify($));let K=this.boundingSphere;if(K!==null)J.data.boundingSphere=K.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let Z=J.index;if(Z!==null)this.setIndex(Z.clone());let W=J.attributes;for(let U in W){let Y=W[U];this.setAttribute(U,Y.clone(Q))}let H=J.morphAttributes;for(let U in H){let Y=[],G=H[U];for(let N=0,E=G.length;N<E;N++)Y.push(G[N].clone(Q));this.morphAttributes[U]=Y}this.morphTargetsRelative=J.morphTargetsRelative;let $=J.groups;for(let U=0,Y=$.length;U<Y;U++){let G=$[U];this.addGroup(G.start,G.count,G.materialIndex)}let K=J.boundingBox;if(K!==null)this.boundingBox=K.clone();let X=J.boundingSphere;if(X!==null)this.boundingSphere=X.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var SW=new Y6,q9=new qZ,A1=new M9,jW=new h,S1=new h,j1=new h,v1=new h,DQ=new h,f1=new h,vW=new h,y1=new h;class y6 extends w6{constructor(J=new r6,Q=new $J){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,Z=Object.keys(Q);if(Z.length>0){let W=Q[Z[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let H=0,$=W.length;H<$;H++){let K=W[H].name||String(H);this.morphTargetInfluences.push(0),this.morphTargetDictionary[K]=H}}}}getVertexPosition(J,Q){let Z=this.geometry,W=Z.attributes.position,H=Z.morphAttributes.position,$=Z.morphTargetsRelative;Q.fromBufferAttribute(W,J);let K=this.morphTargetInfluences;if(H&&K){f1.set(0,0,0);for(let X=0,U=H.length;X<U;X++){let Y=K[X],G=H[X];if(Y===0)continue;if(DQ.fromBufferAttribute(G,J),$)f1.addScaledVector(DQ,Y);else f1.addScaledVector(DQ.sub(Q),Y)}Q.add(f1)}return Q}raycast(J,Q){let Z=this.geometry,W=this.material,H=this.matrixWorld;if(W===void 0)return;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(A1.copy(Z.boundingSphere),A1.applyMatrix4(H),q9.copy(J.ray).recast(J.near),A1.containsPoint(q9.origin)===!1){if(q9.intersectSphere(A1,jW)===null)return;if(q9.origin.distanceToSquared(jW)>(J.far-J.near)**2)return}if(SW.copy(H).invert(),q9.copy(J.ray).applyMatrix4(SW),Z.boundingBox!==null){if(q9.intersectsBox(Z.boundingBox)===!1)return}this._computeIntersections(J,Q,q9)}_computeIntersections(J,Q,Z){let W,H=this.geometry,$=this.material,K=H.index,X=H.attributes.position,U=H.attributes.uv,Y=H.attributes.uv1,G=H.attributes.normal,N=H.groups,E=H.drawRange;if(K!==null)if(Array.isArray($))for(let q=0,V=N.length;q<V;q++){let R=N[q],O=$[R.materialIndex],D=Math.max(R.start,E.start),P=Math.min(K.count,Math.min(R.start+R.count,E.start+E.count));for(let B=D,C=P;B<C;B+=3){let A=K.getX(B),T=K.getX(B+1),w=K.getX(B+2);if(W=h1(this,O,J,Z,U,Y,G,A,T,w),W)W.faceIndex=Math.floor(B/3),W.face.materialIndex=R.materialIndex,Q.push(W)}}else{let q=Math.max(0,E.start),V=Math.min(K.count,E.start+E.count);for(let R=q,O=V;R<O;R+=3){let D=K.getX(R),P=K.getX(R+1),B=K.getX(R+2);if(W=h1(this,$,J,Z,U,Y,G,D,P,B),W)W.faceIndex=Math.floor(R/3),Q.push(W)}}else if(X!==void 0)if(Array.isArray($))for(let q=0,V=N.length;q<V;q++){let R=N[q],O=$[R.materialIndex],D=Math.max(R.start,E.start),P=Math.min(X.count,Math.min(R.start+R.count,E.start+E.count));for(let B=D,C=P;B<C;B+=3){let A=B,T=B+1,w=B+2;if(W=h1(this,O,J,Z,U,Y,G,A,T,w),W)W.faceIndex=Math.floor(B/3),W.face.materialIndex=R.materialIndex,Q.push(W)}}else{let q=Math.max(0,E.start),V=Math.min(X.count,E.start+E.count);for(let R=q,O=V;R<O;R+=3){let D=R,P=R+1,B=R+2;if(W=h1(this,$,J,Z,U,Y,G,D,P,B),W)W.faceIndex=Math.floor(R/3),Q.push(W)}}}}function hK(J,Q,Z,W,H,$,K,X){let U;if(Q.side===1)U=W.intersectTriangle(K,$,H,!0,X);else U=W.intersectTriangle(H,$,K,Q.side===0,X);if(U===null)return null;y1.copy(X),y1.applyMatrix4(J.matrixWorld);let Y=Z.ray.origin.distanceTo(y1);if(Y<Z.near||Y>Z.far)return null;return{distance:Y,point:y1.clone(),object:J}}function h1(J,Q,Z,W,H,$,K,X,U,Y){J.getVertexPosition(X,S1),J.getVertexPosition(U,j1),J.getVertexPosition(Y,v1);let G=hK(J,Q,Z,W,S1,j1,v1,vW);if(G){let N=new h;if(W7.getBarycoord(vW,S1,j1,v1,N),H)G.uv=W7.getInterpolatedAttribute(H,X,U,Y,N,new y0);if($)G.uv1=W7.getInterpolatedAttribute($,X,U,Y,N,new y0);if(K){if(G.normal=W7.getInterpolatedAttribute(K,X,U,Y,N,new h),G.normal.dot(W.direction)>0)G.normal.multiplyScalar(-1)}let E={a:X,b:U,c:Y,normal:new h,materialIndex:0};W7.getNormal(S1,j1,v1,E.normal),G.face=E,G.barycoord=N}return G}class Q9 extends r6{constructor(J=1,Q=1,Z=1,W=1,H=1,$=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:Z,widthSegments:W,heightSegments:H,depthSegments:$};let K=this;W=Math.floor(W),H=Math.floor(H),$=Math.floor($);let X=[],U=[],Y=[],G=[],N=0,E=0;q("z","y","x",-1,-1,Z,Q,J,$,H,0),q("z","y","x",1,-1,Z,Q,-J,$,H,1),q("x","z","y",1,1,J,Z,Q,W,$,2),q("x","z","y",1,-1,J,Z,-Q,W,$,3),q("x","y","z",1,-1,J,Q,Z,W,H,4),q("x","y","z",-1,-1,J,Q,-Z,W,H,5),this.setIndex(X),this.setAttribute("position",new C6(U,3)),this.setAttribute("normal",new C6(Y,3)),this.setAttribute("uv",new C6(G,2));function q(V,R,O,D,P,B,C,A,T,w,l){let _=B/T,L=C/w,I=B/2,v=C/2,b=A/2,f=T+1,s=w+1,n=0,Z0=0,t=new h;for(let E0=0;E0<s;E0++){let O0=E0*L-v;for(let w0=0;w0<f;w0++){let c0=w0*_-I;t[V]=c0*D,t[R]=O0*P,t[O]=b,U.push(t.x,t.y,t.z),t[V]=0,t[R]=0,t[O]=A>0?1:-1,Y.push(t.x,t.y,t.z),G.push(w0/T),G.push(1-E0/w),n+=1}}for(let E0=0;E0<w;E0++)for(let O0=0;O0<T;O0++){let w0=N+O0+f*E0,c0=N+O0+f*(E0+1),q6=N+(O0+1)+f*(E0+1),J0=N+(O0+1)+f*E0;X.push(w0,c0,J0),X.push(c0,q6,J0),Z0+=6}K.addGroup(E,Z0,l),E+=Z0,N+=n}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new Q9(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function V9(J){let Q={};for(let Z in J){Q[Z]={};for(let W in J[Z]){let H=J[Z][W];if(H&&(H.isColor||H.isMatrix3||H.isMatrix4||H.isVector2||H.isVector3||H.isVector4||H.isTexture||H.isQuaternion))if(H.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[Z][W]=null;else Q[Z][W]=H.clone();else if(Array.isArray(H))Q[Z][W]=H.slice();else Q[Z][W]=H}}return Q}function h6(J){let Q={};for(let Z=0;Z<J.length;Z++){let W=V9(J[Z]);for(let H in W)Q[H]=W[H]}return Q}function xK(J){let Q=[];for(let Z=0;Z<J.length;Z++)Q.push(J[Z].clone());return Q}function DZ(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return e0.workingColorSpace}var sH={clone:V9,merge:h6},bK=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gK=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class H7 extends L9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bK,this.fragmentShader=gK,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=V9(J.uniforms),this.uniformsGroups=xK(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let W in this.uniforms){let $=this.uniforms[W].value;if($&&$.isTexture)Q.uniforms[W]={type:"t",value:$.toJSON(J).uuid};else if($&&$.isColor)Q.uniforms[W]={type:"c",value:$.getHex()};else if($&&$.isVector2)Q.uniforms[W]={type:"v2",value:$.toArray()};else if($&&$.isVector3)Q.uniforms[W]={type:"v3",value:$.toArray()};else if($&&$.isVector4)Q.uniforms[W]={type:"v4",value:$.toArray()};else if($&&$.isMatrix3)Q.uniforms[W]={type:"m3",value:$.toArray()};else if($&&$.isMatrix4)Q.uniforms[W]={type:"m4",value:$.toArray()};else Q.uniforms[W]={value:$}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let Z={};for(let W in this.extensions)if(this.extensions[W]===!0)Z[W]=!0;if(Object.keys(Z).length>0)Q.extensions=Z;return Q}}class YJ extends w6{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Y6,this.projectionMatrix=new Y6,this.projectionMatrixInverse=new Y6,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var o7=new h,fW=new y0,yW=new y0;class b6 extends YJ{constructor(J=50,Q=1,Z=0.1,W=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=Z,this.far=W,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=l1*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(sJ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return l1*2*Math.atan(Math.tan(sJ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,Z){o7.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(o7.x,o7.y).multiplyScalar(-J/o7.z),o7.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(o7.x,o7.y).multiplyScalar(-J/o7.z)}getViewSize(J,Q){return this.getViewBounds(J,fW,yW),Q.subVectors(yW,fW)}setViewOffset(J,Q,Z,W,H,$){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=W,this.view.width=H,this.view.height=$,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(sJ*0.5*this.fov)/this.zoom,Z=2*Q,W=this.aspect*Z,H=-0.5*W,$=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:X,fullHeight:U}=$;H+=$.offsetX*W/X,Q-=$.offsetY*Z/U,W*=$.width/X,Z*=$.height/U}let K=this.filmOffset;if(K!==0)H+=J*K/this.getFilmWidth();this.projectionMatrix.makePerspective(H,H+W,Q,Q-Z,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var Q8=-90,Z8=1;class OZ extends w6{constructor(J,Q,Z){super();this.type="CubeCamera",this.renderTarget=Z,this.coordinateSystem=null,this.activeMipmapLevel=0;let W=new b6(Q8,Z8,J,Q);W.layers=this.layers,this.add(W);let H=new b6(Q8,Z8,J,Q);H.layers=this.layers,this.add(H);let $=new b6(Q8,Z8,J,Q);$.layers=this.layers,this.add($);let K=new b6(Q8,Z8,J,Q);K.layers=this.layers,this.add(K);let X=new b6(Q8,Z8,J,Q);X.layers=this.layers,this.add(X);let U=new b6(Q8,Z8,J,Q);U.layers=this.layers,this.add(U)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[Z,W,H,$,K,X]=Q;for(let U of Q)this.remove(U);if(J===2000)Z.up.set(0,1,0),Z.lookAt(1,0,0),W.up.set(0,1,0),W.lookAt(-1,0,0),H.up.set(0,0,-1),H.lookAt(0,1,0),$.up.set(0,0,1),$.lookAt(0,-1,0),K.up.set(0,1,0),K.lookAt(0,0,1),X.up.set(0,1,0),X.lookAt(0,0,-1);else if(J===2001)Z.up.set(0,-1,0),Z.lookAt(-1,0,0),W.up.set(0,-1,0),W.lookAt(1,0,0),H.up.set(0,0,1),H.lookAt(0,1,0),$.up.set(0,0,-1),$.lookAt(0,-1,0),K.up.set(0,-1,0),K.lookAt(0,0,1),X.up.set(0,-1,0),X.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let U of Q)this.add(U),U.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Z,activeMipmapLevel:W}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[H,$,K,X,U,Y]=this.children,G=J.getRenderTarget(),N=J.getActiveCubeFace(),E=J.getActiveMipmapLevel(),q=J.xr.enabled;J.xr.enabled=!1;let V=Z.texture.generateMipmaps;Z.texture.generateMipmaps=!1,J.setRenderTarget(Z,0,W),J.render(Q,H),J.setRenderTarget(Z,1,W),J.render(Q,$),J.setRenderTarget(Z,2,W),J.render(Q,K),J.setRenderTarget(Z,3,W),J.render(Q,X),J.setRenderTarget(Z,4,W),J.render(Q,U),Z.texture.generateMipmaps=V,J.setRenderTarget(Z,5,W),J.render(Q,Y),J.setRenderTarget(G,N,E),J.xr.enabled=q,Z.texture.needsPMREMUpdate=!0}}class UJ extends f6{constructor(J=[],Q=301,Z,W,H,$,K,X,U,Y){super(J,Q,Z,W,H,$,K,X,U,Y);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class FZ extends v7{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let Z={width:J,height:J,depth:1},W=[Z,Z,Z,Z,Z,Z];this.texture=new UJ(W),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let Z={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},W=new Q9(5,5,5),H=new H7({name:"CubemapFromEquirect",uniforms:V9(Z.uniforms),vertexShader:Z.vertexShader,fragmentShader:Z.fragmentShader,side:1,blending:0});H.uniforms.tEquirect.value=Q;let $=new y6(W,H),K=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new OZ(1,10,this).update(J,$),Q.minFilter=K,$.geometry.dispose(),$.material.dispose(),this}clear(J,Q=!0,Z=!0,W=!0){let H=J.getRenderTarget();for(let $=0;$<6;$++)J.setRenderTarget(this,$),J.clear(Q,Z,W);J.setRenderTarget(H)}}class i7 extends w6{constructor(){super();this.isGroup=!0,this.type="Group"}}var pK={type:"move"};class Q1{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new i7,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new i7,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new h,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new h;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new i7,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new h,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new h;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let Z of J.hand.values())this._getHandJoint(Q,Z)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,Z){let W=null,H=null,$=null,K=this._targetRay,X=this._grip,U=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(U&&J.hand){$=!0;for(let V of J.hand.values()){let R=Q.getJointPose(V,Z),O=this._getHandJoint(U,V);if(R!==null)O.matrix.fromArray(R.transform.matrix),O.matrix.decompose(O.position,O.rotation,O.scale),O.matrixWorldNeedsUpdate=!0,O.jointRadius=R.radius;O.visible=R!==null}let Y=U.joints["index-finger-tip"],G=U.joints["thumb-tip"],N=Y.position.distanceTo(G.position),E=0.02,q=0.005;if(U.inputState.pinching&&N>E+q)U.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!U.inputState.pinching&&N<=E-q)U.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(X!==null&&J.gripSpace){if(H=Q.getPose(J.gripSpace,Z),H!==null){if(X.matrix.fromArray(H.transform.matrix),X.matrix.decompose(X.position,X.rotation,X.scale),X.matrixWorldNeedsUpdate=!0,H.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(H.linearVelocity);else X.hasLinearVelocity=!1;if(H.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(H.angularVelocity);else X.hasAngularVelocity=!1}}if(K!==null){if(W=Q.getPose(J.targetRaySpace,Z),W===null&&H!==null)W=H;if(W!==null){if(K.matrix.fromArray(W.transform.matrix),K.matrix.decompose(K.position,K.rotation,K.scale),K.matrixWorldNeedsUpdate=!0,W.linearVelocity)K.hasLinearVelocity=!0,K.linearVelocity.copy(W.linearVelocity);else K.hasLinearVelocity=!1;if(W.angularVelocity)K.hasAngularVelocity=!0,K.angularVelocity.copy(W.angularVelocity);else K.hasAngularVelocity=!1;this.dispatchEvent(pK)}}}if(K!==null)K.visible=W!==null;if(X!==null)X.visible=H!==null;if(U!==null)U.visible=$!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let Z=new i7;Z.matrixAutoUpdate=!1,Z.visible=!1,J.joints[Q.jointName]=Z,J.add(Z)}return J.joints[Q.jointName]}}class Z1{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new i0(J),this.density=Q}clone(){return new Z1(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class GJ extends w6{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new E7,this.environmentIntensity=1,this.environmentRotation=new E7,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}class RZ extends f6{constructor(J=null,Q=1,Z=1,W,H,$,K,X,U=1003,Y=1003,G,N){super(null,$,K,X,U,Y,W,H,G,N);this.isDataTexture=!0,this.image={data:J,width:Q,height:Z},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class m8 extends g6{constructor(J,Q,Z,W=1){super(J,Q,Z);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=W}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var W8=new Y6,hW=new Y6,x1=[],xW=new f7,lK=new Y6,g8=new y6,p8=new M9;class EJ extends y6{constructor(J,Q,Z){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new m8(new Float32Array(Z*16),16),this.instanceColor=null,this.morphTexture=null,this.count=Z,this.boundingBox=null,this.boundingSphere=null;for(let W=0;W<Z;W++)this.setMatrixAt(W,lK)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new f7;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let Z=0;Z<Q;Z++)this.getMatrixAt(Z,W8),xW.copy(J.boundingBox).applyMatrix4(W8),this.boundingBox.union(xW)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new M9;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let Z=0;Z<Q;Z++)this.getMatrixAt(Z,W8),p8.copy(J.boundingSphere).applyMatrix4(W8),this.boundingSphere.union(p8)}copy(J,Q){if(super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),J.morphTexture!==null)this.morphTexture=J.morphTexture.clone();if(J.instanceColor!==null)this.instanceColor=J.instanceColor.clone();if(this.count=J.count,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}getColorAt(J,Q){Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let Z=Q.morphTargetInfluences,W=this.morphTexture.source.data.data,H=Z.length+1,$=J*H+1;for(let K=0;K<Z.length;K++)Z[K]=W[$+K]}raycast(J,Q){let Z=this.matrixWorld,W=this.count;if(g8.geometry=this.geometry,g8.material=this.material,g8.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(p8.copy(this.boundingSphere),p8.applyMatrix4(Z),J.ray.intersectsSphere(p8)===!1)return;for(let H=0;H<W;H++){this.getMatrixAt(H,W8),hW.multiplyMatrices(Z,W8),g8.matrixWorld=hW,g8.raycast(J,x1);for(let $=0,K=x1.length;$<K;$++){let X=x1[$];X.instanceId=H,X.object=this,Q.push(X)}x1.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new m8(new Float32Array(this.instanceMatrix.count*3).fill(1),3);Q.toArray(this.instanceColor.array,J*3)}setMatrixAt(J,Q){Q.toArray(this.instanceMatrix.array,J*16)}setMorphAt(J,Q){let Z=Q.morphTargetInfluences,W=Z.length+1;if(this.morphTexture===null)this.morphTexture=new RZ(new Float32Array(W*this.count),W,this.count,1028,1015);let H=this.morphTexture.source.data.data,$=0;for(let U=0;U<Z.length;U++)$+=Z[U];let K=this.geometry.morphTargetsRelative?1:1-$,X=W*J;H[X]=K,H.set(Z,X+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var OQ=new h,dK=new h,uK=new n0;class A7{constructor(J=new h(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,Z,W){return this.normal.set(J,Q,Z),this.constant=W,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,Z){let W=OQ.subVectors(Z,Q).cross(dK.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(W,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let Z=J.delta(OQ),W=this.normal.dot(Z);if(W===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let H=-(J.start.dot(this.normal)+this.constant)/W;if(H<0||H>1)return null;return Q.copy(J.start).addScaledVector(Z,H)}intersectsLine(J){let Q=this.distanceToPoint(J.start),Z=this.distanceToPoint(J.end);return Q<0&&Z>0||Z<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let Z=Q||uK.getNormalMatrix(J),W=this.coplanarPoint(OQ).applyMatrix4(J),H=this.normal.applyMatrix3(Z).normalize();return this.constant=-W.dot(H),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var D9=new M9,mK=new y0(0.5,0.5),b1=new h;class W1{constructor(J=new A7,Q=new A7,Z=new A7,W=new A7,H=new A7,$=new A7){this.planes=[J,Q,Z,W,H,$]}set(J,Q,Z,W,H,$){let K=this.planes;return K[0].copy(J),K[1].copy(Q),K[2].copy(Z),K[3].copy(W),K[4].copy(H),K[5].copy($),this}copy(J){let Q=this.planes;for(let Z=0;Z<6;Z++)Q[Z].copy(J.planes[Z]);return this}setFromProjectionMatrix(J,Q=2000,Z=!1){let W=this.planes,H=J.elements,$=H[0],K=H[1],X=H[2],U=H[3],Y=H[4],G=H[5],N=H[6],E=H[7],q=H[8],V=H[9],R=H[10],O=H[11],D=H[12],P=H[13],B=H[14],C=H[15];if(W[0].setComponents(U-$,E-Y,O-q,C-D).normalize(),W[1].setComponents(U+$,E+Y,O+q,C+D).normalize(),W[2].setComponents(U+K,E+G,O+V,C+P).normalize(),W[3].setComponents(U-K,E-G,O-V,C-P).normalize(),Z)W[4].setComponents(X,N,R,B).normalize(),W[5].setComponents(U-X,E-N,O-R,C-B).normalize();else if(W[4].setComponents(U-X,E-N,O-R,C-B).normalize(),Q===2000)W[5].setComponents(U+X,E+N,O+R,C+B).normalize();else if(Q===2001)W[5].setComponents(X,N,R,B).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();D9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();D9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(D9)}intersectsSprite(J){D9.center.set(0,0,0);let Q=mK.distanceTo(J.center);return D9.radius=0.7071067811865476+Q,D9.applyMatrix4(J.matrixWorld),this.intersectsSphere(D9)}intersectsSphere(J){let Q=this.planes,Z=J.center,W=-J.radius;for(let H=0;H<6;H++)if(Q[H].distanceToPoint(Z)<W)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let Z=0;Z<6;Z++){let W=Q[Z];if(b1.x=W.normal.x>0?J.max.x:J.min.x,b1.y=W.normal.y>0?J.max.y:J.min.y,b1.z=W.normal.z>0?J.max.z:J.min.z,W.distanceToPoint(b1)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class NJ extends f6{constructor(J,Q,Z=1014,W,H,$,K=1003,X=1003,U,Y=1026,G=1){if(Y!==1026&&Y!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let N={width:J,height:Q,depth:G};super(N,W,H,$,K,X,Y,Z,U);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new J1(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class qJ extends f6{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class q8 extends r6{constructor(J=1,Q=1,Z=1,W=32,H=1,$=!1,K=0,X=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:Z,radialSegments:W,heightSegments:H,openEnded:$,thetaStart:K,thetaLength:X};let U=this;W=Math.floor(W),H=Math.floor(H);let Y=[],G=[],N=[],E=[],q=0,V=[],R=Z/2,O=0;if(D(),$===!1){if(J>0)P(!0);if(Q>0)P(!1)}this.setIndex(Y),this.setAttribute("position",new C6(G,3)),this.setAttribute("normal",new C6(N,3)),this.setAttribute("uv",new C6(E,2));function D(){let B=new h,C=new h,A=0,T=(Q-J)/Z;for(let w=0;w<=H;w++){let l=[],_=w/H,L=_*(Q-J)+J;for(let I=0;I<=W;I++){let v=I/W,b=v*X+K,f=Math.sin(b),s=Math.cos(b);C.x=L*f,C.y=-_*Z+R,C.z=L*s,G.push(C.x,C.y,C.z),B.set(f,T,s).normalize(),N.push(B.x,B.y,B.z),E.push(v,1-_),l.push(q++)}V.push(l)}for(let w=0;w<W;w++)for(let l=0;l<H;l++){let _=V[l][w],L=V[l+1][w],I=V[l+1][w+1],v=V[l][w+1];if(J>0||l!==0)Y.push(_,L,v),A+=3;if(Q>0||l!==H-1)Y.push(L,I,v),A+=3}U.addGroup(O,A,0),O+=A}function P(B){let C=q,A=new y0,T=new h,w=0,l=B===!0?J:Q,_=B===!0?1:-1;for(let I=1;I<=W;I++)G.push(0,R*_,0),N.push(0,_,0),E.push(0.5,0.5),q++;let L=q;for(let I=0;I<=W;I++){let b=I/W*X+K,f=Math.cos(b),s=Math.sin(b);T.x=l*s,T.y=R*_,T.z=l*f,G.push(T.x,T.y,T.z),N.push(0,_,0),A.x=f*0.5+0.5,A.y=s*0.5*_+0.5,E.push(A.x,A.y),q++}for(let I=0;I<W;I++){let v=C+I,b=L+I;if(B===!0)Y.push(b,b+1,v);else Y.push(b+1,b,v);w+=3}U.addGroup(O,w,B===!0?1:2),O+=w}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new q8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class N7{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(J,Q){let Z=this.getUtoTmapping(J);return this.getPoint(Z,Q)}getPoints(J=5){let Q=[];for(let Z=0;Z<=J;Z++)Q.push(this.getPoint(Z/J));return Q}getSpacedPoints(J=5){let Q=[];for(let Z=0;Z<=J;Z++)Q.push(this.getPointAt(Z/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],Z,W=this.getPoint(0),H=0;Q.push(0);for(let $=1;$<=J;$++)Z=this.getPoint($/J),H+=Z.distanceTo(W),Q.push(H),W=Z;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let Z=this.getLengths(),W=0,H=Z.length,$;if(Q)$=Q;else $=J*Z[H-1];let K=0,X=H-1,U;while(K<=X)if(W=Math.floor(K+(X-K)/2),U=Z[W]-$,U<0)K=W+1;else if(U>0)X=W-1;else{X=W;break}if(W=X,Z[W]===$)return W/(H-1);let Y=Z[W],N=Z[W+1]-Y,E=($-Y)/N;return(W+E)/(H-1)}getTangent(J,Q){let W=J-0.0001,H=J+0.0001;if(W<0)W=0;if(H>1)H=1;let $=this.getPoint(W),K=this.getPoint(H),X=Q||($.isVector2?new y0:new h);return X.copy(K).sub($).normalize(),X}getTangentAt(J,Q){let Z=this.getUtoTmapping(J);return this.getTangent(Z,Q)}computeFrenetFrames(J,Q=!1){let Z=new h,W=[],H=[],$=[],K=new h,X=new Y6;for(let E=0;E<=J;E++){let q=E/J;W[E]=this.getTangentAt(q,new h)}H[0]=new h,$[0]=new h;let U=Number.MAX_VALUE,Y=Math.abs(W[0].x),G=Math.abs(W[0].y),N=Math.abs(W[0].z);if(Y<=U)U=Y,Z.set(1,0,0);if(G<=U)U=G,Z.set(0,1,0);if(N<=U)Z.set(0,0,1);K.crossVectors(W[0],Z).normalize(),H[0].crossVectors(W[0],K),$[0].crossVectors(W[0],H[0]);for(let E=1;E<=J;E++){if(H[E]=H[E-1].clone(),$[E]=$[E-1].clone(),K.crossVectors(W[E-1],W[E]),K.length()>Number.EPSILON){K.normalize();let q=Math.acos(r0(W[E-1].dot(W[E]),-1,1));H[E].applyMatrix4(X.makeRotationAxis(K,q))}$[E].crossVectors(W[E],H[E])}if(Q===!0){let E=Math.acos(r0(H[0].dot(H[J]),-1,1));if(E/=J,W[0].dot(K.crossVectors(H[0],H[J]))>0)E=-E;for(let q=1;q<=J;q++)H[q].applyMatrix4(X.makeRotationAxis(W[q],E*q)),$[q].crossVectors(W[q],H[q])}return{tangents:W,normals:H,binormals:$}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class DJ extends N7{constructor(J=0,Q=0,Z=1,W=1,H=0,$=Math.PI*2,K=!1,X=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=Z,this.yRadius=W,this.aStartAngle=H,this.aEndAngle=$,this.aClockwise=K,this.aRotation=X}getPoint(J,Q=new y0){let Z=Q,W=Math.PI*2,H=this.aEndAngle-this.aStartAngle,$=Math.abs(H)<Number.EPSILON;while(H<0)H+=W;while(H>W)H-=W;if(H<Number.EPSILON)if($)H=0;else H=W;if(this.aClockwise===!0&&!$)if(H===W)H=-W;else H=H-W;let K=this.aStartAngle+J*H,X=this.aX+this.xRadius*Math.cos(K),U=this.aY+this.yRadius*Math.sin(K);if(this.aRotation!==0){let Y=Math.cos(this.aRotation),G=Math.sin(this.aRotation),N=X-this.aX,E=U-this.aY;X=N*Y-E*G+this.aX,U=N*G+E*Y+this.aY}return Z.set(X,U)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class MZ extends DJ{constructor(J,Q,Z,W,H,$){super(J,Q,Z,Z,W,H,$);this.isArcCurve=!0,this.type="ArcCurve"}}function LZ(){let J=0,Q=0,Z=0,W=0;function H($,K,X,U){J=$,Q=X,Z=-3*$+3*K-2*X-U,W=2*$-2*K+X+U}return{initCatmullRom:function($,K,X,U,Y){H(K,X,Y*(X-$),Y*(U-K))},initNonuniformCatmullRom:function($,K,X,U,Y,G,N){let E=(K-$)/Y-(X-$)/(Y+G)+(X-K)/G,q=(X-K)/G-(U-K)/(G+N)+(U-X)/N;E*=G,q*=G,H(K,X,E,q)},calc:function($){let K=$*$,X=K*$;return J+Q*$+Z*K+W*X}}}var g1=new h,FQ=new LZ,RQ=new LZ,MQ=new LZ;class k9 extends N7{constructor(J=[],Q=!1,Z="centripetal",W=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=Z,this.tension=W}getPoint(J,Q=new h){let Z=Q,W=this.points,H=W.length,$=(H-(this.closed?0:1))*J,K=Math.floor($),X=$-K;if(this.closed)K+=K>0?0:(Math.floor(Math.abs(K)/H)+1)*H;else if(X===0&&K===H-1)K=H-2,X=1;let U,Y;if(this.closed||K>0)U=W[(K-1)%H];else g1.subVectors(W[0],W[1]).add(W[0]),U=g1;let G=W[K%H],N=W[(K+1)%H];if(this.closed||K+2<H)Y=W[(K+2)%H];else g1.subVectors(W[H-1],W[H-2]).add(W[H-1]),Y=g1;if(this.curveType==="centripetal"||this.curveType==="chordal"){let E=this.curveType==="chordal"?0.5:0.25,q=Math.pow(U.distanceToSquared(G),E),V=Math.pow(G.distanceToSquared(N),E),R=Math.pow(N.distanceToSquared(Y),E);if(V<0.0001)V=1;if(q<0.0001)q=V;if(R<0.0001)R=V;FQ.initNonuniformCatmullRom(U.x,G.x,N.x,Y.x,q,V,R),RQ.initNonuniformCatmullRom(U.y,G.y,N.y,Y.y,q,V,R),MQ.initNonuniformCatmullRom(U.z,G.z,N.z,Y.z,q,V,R)}else if(this.curveType==="catmullrom")FQ.initCatmullRom(U.x,G.x,N.x,Y.x,this.tension),RQ.initCatmullRom(U.y,G.y,N.y,Y.y,this.tension),MQ.initCatmullRom(U.z,G.z,N.z,Y.z,this.tension);return Z.set(FQ.calc(X),RQ.calc(X),MQ.calc(X)),Z}copy(J){super.copy(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let W=J.points[Q];this.points.push(W.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,Z=this.points.length;Q<Z;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let W=J.points[Q];this.points.push(new h().fromArray(W))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function bW(J,Q,Z,W,H){let $=(W-Q)*0.5,K=(H-Z)*0.5,X=J*J,U=J*X;return(2*Z-2*W+$+K)*U+(-3*Z+3*W-2*$-K)*X+$*J+Z}function cK(J,Q){let Z=1-J;return Z*Z*Q}function nK(J,Q){return 2*(1-J)*J*Q}function sK(J,Q){return J*J*Q}function l8(J,Q,Z,W){return cK(J,Q)+nK(J,Z)+sK(J,W)}function oK(J,Q){let Z=1-J;return Z*Z*Z*Q}function iK(J,Q){let Z=1-J;return 3*Z*Z*J*Q}function aK(J,Q){return 3*(1-J)*J*J*Q}function rK(J,Q){return J*J*J*Q}function d8(J,Q,Z,W,H){return oK(J,Q)+iK(J,Z)+aK(J,W)+rK(J,H)}class VZ extends N7{constructor(J=new y0,Q=new y0,Z=new y0,W=new y0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=Z,this.v3=W}getPoint(J,Q=new y0){let Z=Q,W=this.v0,H=this.v1,$=this.v2,K=this.v3;return Z.set(d8(J,W.x,H.x,$.x,K.x),d8(J,W.y,H.y,$.y,K.y)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class kZ extends N7{constructor(J=new h,Q=new h,Z=new h,W=new h){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=Z,this.v3=W}getPoint(J,Q=new h){let Z=Q,W=this.v0,H=this.v1,$=this.v2,K=this.v3;return Z.set(d8(J,W.x,H.x,$.x,K.x),d8(J,W.y,H.y,$.y,K.y),d8(J,W.z,H.z,$.z,K.z)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class BZ extends N7{constructor(J=new y0,Q=new y0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new y0){let Z=Q;if(J===1)Z.copy(this.v2);else Z.copy(this.v2).sub(this.v1),Z.multiplyScalar(J).add(this.v1);return Z}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new y0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class _Z extends N7{constructor(J=new h,Q=new h){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new h){let Z=Q;if(J===1)Z.copy(this.v2);else Z.copy(this.v2).sub(this.v1),Z.multiplyScalar(J).add(this.v1);return Z}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new h){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class CZ extends N7{constructor(J=new y0,Q=new y0,Z=new y0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=Z}getPoint(J,Q=new y0){let Z=Q,W=this.v0,H=this.v1,$=this.v2;return Z.set(l8(J,W.x,H.x,$.x),l8(J,W.y,H.y,$.y)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class OJ extends N7{constructor(J=new h,Q=new h,Z=new h){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=Z}getPoint(J,Q=new h){let Z=Q,W=this.v0,H=this.v1,$=this.v2;return Z.set(l8(J,W.x,H.x,$.x),l8(J,W.y,H.y,$.y),l8(J,W.z,H.z,$.z)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class zZ extends N7{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new y0){let Z=Q,W=this.points,H=(W.length-1)*J,$=Math.floor(H),K=H-$,X=W[$===0?$:$-1],U=W[$],Y=W[$>W.length-2?W.length-1:$+1],G=W[$>W.length-3?W.length-1:$+2];return Z.set(bW(K,X.x,U.x,Y.x,G.x),bW(K,X.y,U.y,Y.y,G.y)),Z}copy(J){super.copy(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let W=J.points[Q];this.points.push(W.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,Z=this.points.length;Q<Z;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let W=J.points[Q];this.points.push(new y0().fromArray(W))}return this}}var tK=Object.freeze({__proto__:null,ArcCurve:MZ,CatmullRomCurve3:k9,CubicBezierCurve:VZ,CubicBezierCurve3:kZ,EllipseCurve:DJ,LineCurve:BZ,LineCurve3:_Z,QuadraticBezierCurve:CZ,QuadraticBezierCurve3:OJ,SplineCurve:zZ});class H1 extends r6{constructor(J=1,Q=1,Z=1,W=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:Z,heightSegments:W};let H=J/2,$=Q/2,K=Math.floor(Z),X=Math.floor(W),U=K+1,Y=X+1,G=J/K,N=Q/X,E=[],q=[],V=[],R=[];for(let O=0;O<Y;O++){let D=O*N-$;for(let P=0;P<U;P++){let B=P*G-H;q.push(B,-D,0),V.push(0,0,1),R.push(P/K),R.push(1-O/X)}}for(let O=0;O<X;O++)for(let D=0;D<K;D++){let P=D+U*O,B=D+U*(O+1),C=D+1+U*(O+1),A=D+1+U*O;E.push(P,B,A),E.push(B,C,A)}this.setIndex(E),this.setAttribute("position",new C6(q,3)),this.setAttribute("normal",new C6(V,3)),this.setAttribute("uv",new C6(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new H1(J.width,J.height,J.widthSegments,J.heightSegments)}}class D8 extends r6{constructor(J=1,Q=32,Z=16,W=0,H=Math.PI*2,$=0,K=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:Z,phiStart:W,phiLength:H,thetaStart:$,thetaLength:K},Q=Math.max(3,Math.floor(Q)),Z=Math.max(2,Math.floor(Z));let X=Math.min($+K,Math.PI),U=0,Y=[],G=new h,N=new h,E=[],q=[],V=[],R=[];for(let O=0;O<=Z;O++){let D=[],P=O/Z,B=0;if(O===0&&$===0)B=0.5/Q;else if(O===Z&&X===Math.PI)B=-0.5/Q;for(let C=0;C<=Q;C++){let A=C/Q;G.x=-J*Math.cos(W+A*H)*Math.sin($+P*K),G.y=J*Math.cos($+P*K),G.z=J*Math.sin(W+A*H)*Math.sin($+P*K),q.push(G.x,G.y,G.z),N.copy(G).normalize(),V.push(N.x,N.y,N.z),R.push(A+B,1-P),D.push(U++)}Y.push(D)}for(let O=0;O<Z;O++)for(let D=0;D<Q;D++){let P=Y[O][D+1],B=Y[O][D],C=Y[O+1][D],A=Y[O+1][D+1];if(O!==0||$>0)E.push(P,B,A);if(O!==Z-1||X<Math.PI)E.push(B,C,A)}this.setIndex(E),this.setAttribute("position",new C6(q,3)),this.setAttribute("normal",new C6(V,3)),this.setAttribute("uv",new C6(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new D8(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class $1 extends r6{constructor(J=new OJ(new h(-1,-1,0),new h(-1,1,0),new h(1,1,0)),Q=64,Z=1,W=8,H=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:Z,radialSegments:W,closed:H};let $=J.computeFrenetFrames(Q,H);this.tangents=$.tangents,this.normals=$.normals,this.binormals=$.binormals;let K=new h,X=new h,U=new y0,Y=new h,G=[],N=[],E=[],q=[];V(),this.setIndex(q),this.setAttribute("position",new C6(G,3)),this.setAttribute("normal",new C6(N,3)),this.setAttribute("uv",new C6(E,2));function V(){for(let P=0;P<Q;P++)R(P);R(H===!1?Q:0),D(),O()}function R(P){Y=J.getPointAt(P/Q,Y);let B=$.normals[P],C=$.binormals[P];for(let A=0;A<=W;A++){let T=A/W*Math.PI*2,w=Math.sin(T),l=-Math.cos(T);X.x=l*B.x+w*C.x,X.y=l*B.y+w*C.y,X.z=l*B.z+w*C.z,X.normalize(),N.push(X.x,X.y,X.z),K.x=Y.x+Z*X.x,K.y=Y.y+Z*X.y,K.z=Y.z+Z*X.z,G.push(K.x,K.y,K.z)}}function O(){for(let P=1;P<=Q;P++)for(let B=1;B<=W;B++){let C=(W+1)*(P-1)+(B-1),A=(W+1)*P+(B-1),T=(W+1)*P+B,w=(W+1)*(P-1)+B;q.push(C,A,w),q.push(A,T,w)}}function D(){for(let P=0;P<=Q;P++)for(let B=0;B<=W;B++)U.x=P/Q,U.y=B/W,E.push(U.x,U.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new $1(new tK[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class O8 extends L9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new i0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new i0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new y0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new E7,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class PZ extends L9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class IZ extends L9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function p1(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function eK(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class F8{constructor(J,Q,Z,W){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=W!==void 0?W:new Q.constructor(Z),this.sampleValues=Q,this.valueSize=Z,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,Z=this._cachedIndex,W=Q[Z],H=Q[Z-1];Z:{J:{let $;Q:{W:if(!(J<W)){for(let K=Z+2;;){if(W===void 0){if(J<H)break W;return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}if(Z===K)break;if(H=W,W=Q[++Z],J<W)break J}$=Q.length;break Q}if(!(J>=H)){let K=Q[1];if(J<K)Z=2,H=K;for(let X=Z-2;;){if(H===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===X)break;if(W=H,H=Q[--Z-1],J>=H)break J}$=Z,Z=0;break Q}break Z}while(Z<$){let K=Z+$>>>1;if(J<Q[K])$=K;else Z=K+1}if(W=Q[Z],H=Q[Z-1],H===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(W===void 0)return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}this._cachedIndex=Z,this.intervalChanged_(Z,H,W)}return this.interpolate_(Z,H,J,W)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,Z=this.sampleValues,W=this.valueSize,H=J*W;for(let $=0;$!==W;++$)Q[$]=Z[H+$];return Q}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class wZ extends F8{constructor(J,Q,Z,W){super(J,Q,Z,W);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,Z){let W=this.parameterPositions,H=J-2,$=J+1,K=W[H],X=W[$];if(K===void 0)switch(this.getSettings_().endingStart){case 2401:H=J,K=2*Q-Z;break;case 2402:H=W.length-2,K=Q+W[H]-W[H+1];break;default:H=J,K=Z}if(X===void 0)switch(this.getSettings_().endingEnd){case 2401:$=J,X=2*Z-Q;break;case 2402:$=1,X=Z+W[1]-W[0];break;default:$=J-1,X=Q}let U=(Z-Q)*0.5,Y=this.valueSize;this._weightPrev=U/(Q-K),this._weightNext=U/(X-Z),this._offsetPrev=H*Y,this._offsetNext=$*Y}interpolate_(J,Q,Z,W){let H=this.resultBuffer,$=this.sampleValues,K=this.valueSize,X=J*K,U=X-K,Y=this._offsetPrev,G=this._offsetNext,N=this._weightPrev,E=this._weightNext,q=(Z-Q)/(W-Q),V=q*q,R=V*q,O=-N*R+2*N*V-N*q,D=(1+N)*R+(-1.5-2*N)*V+(-0.5+N)*q+1,P=(-1-E)*R+(1.5+E)*V+0.5*q,B=E*R-E*V;for(let C=0;C!==K;++C)H[C]=O*$[Y+C]+D*$[U+C]+P*$[X+C]+B*$[G+C];return H}}class TZ extends F8{constructor(J,Q,Z,W){super(J,Q,Z,W)}interpolate_(J,Q,Z,W){let H=this.resultBuffer,$=this.sampleValues,K=this.valueSize,X=J*K,U=X-K,Y=(Z-Q)/(W-Q),G=1-Y;for(let N=0;N!==K;++N)H[N]=$[U+N]*G+$[X+N]*Y;return H}}class AZ extends F8{constructor(J,Q,Z,W){super(J,Q,Z,W)}interpolate_(J){return this.copySampleValue_(J-1)}}class $7{constructor(J,Q,Z,W){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=p1(Q,this.TimeBufferType),this.values=p1(Z,this.ValueBufferType),this.setInterpolation(W||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,Z;if(Q.toJSON!==this.toJSON)Z=Q.toJSON(J);else{Z={name:J.name,times:p1(J.times,Array),values:p1(J.values,Array)};let W=J.getInterpolation();if(W!==J.DefaultInterpolation)Z.interpolation=W}return Z.type=J.ValueTypeName,Z}InterpolantFactoryMethodDiscrete(J){return new AZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new TZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new wZ(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let Z="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Z);return console.warn("THREE.KeyframeTrack:",Z),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let Z=0,W=Q.length;Z!==W;++Z)Q[Z]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let Z=0,W=Q.length;Z!==W;++Z)Q[Z]*=J}return this}trim(J,Q){let Z=this.times,W=Z.length,H=0,$=W-1;while(H!==W&&Z[H]<J)++H;while($!==-1&&Z[$]>Q)--$;if(++$,H!==0||$!==W){if(H>=$)$=Math.max($,1),H=$-1;let K=this.getValueSize();this.times=Z.slice(H,$),this.values=this.values.slice(H*K,$*K)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let Z=this.times,W=this.values,H=Z.length;if(H===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let $=null;for(let K=0;K!==H;K++){let X=Z[K];if(typeof X==="number"&&isNaN(X)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,K,X),J=!1;break}if($!==null&&$>X){console.error("THREE.KeyframeTrack: Out of order keys.",this,K,X,$),J=!1;break}$=X}if(W!==void 0){if(eK(W))for(let K=0,X=W.length;K!==X;++K){let U=W[K];if(isNaN(U)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,K,U),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),Z=this.getValueSize(),W=this.getInterpolation()===2302,H=J.length-1,$=1;for(let K=1;K<H;++K){let X=!1,U=J[K],Y=J[K+1];if(U!==Y&&(K!==1||U!==J[0]))if(!W){let G=K*Z,N=G-Z,E=G+Z;for(let q=0;q!==Z;++q){let V=Q[G+q];if(V!==Q[N+q]||V!==Q[E+q]){X=!0;break}}}else X=!0;if(X){if(K!==$){J[$]=J[K];let G=K*Z,N=$*Z;for(let E=0;E!==Z;++E)Q[N+E]=Q[G+E]}++$}}if(H>0){J[$]=J[H];for(let K=H*Z,X=$*Z,U=0;U!==Z;++U)Q[X+U]=Q[K+U];++$}if($!==J.length)this.times=J.slice(0,$),this.values=Q.slice(0,$*Z);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),W=new this.constructor(this.name,J,Q);return W.createInterpolant=this.createInterpolant,W}}$7.prototype.ValueTypeName="";$7.prototype.TimeBufferType=Float32Array;$7.prototype.ValueBufferType=Float32Array;$7.prototype.DefaultInterpolation=2301;class B9 extends $7{constructor(J,Q,Z){super(J,Q,Z)}}B9.prototype.ValueTypeName="bool";B9.prototype.ValueBufferType=Array;B9.prototype.DefaultInterpolation=2300;B9.prototype.InterpolantFactoryMethodLinear=void 0;B9.prototype.InterpolantFactoryMethodSmooth=void 0;class SZ extends $7{constructor(J,Q,Z,W){super(J,Q,Z,W)}}SZ.prototype.ValueTypeName="color";class jZ extends $7{constructor(J,Q,Z,W){super(J,Q,Z,W)}}jZ.prototype.ValueTypeName="number";class vZ extends F8{constructor(J,Q,Z,W){super(J,Q,Z,W)}interpolate_(J,Q,Z,W){let H=this.resultBuffer,$=this.sampleValues,K=this.valueSize,X=(Z-Q)/(W-Q),U=J*K;for(let Y=U+K;U!==Y;U+=4)J9.slerpFlat(H,0,$,U-K,$,U,X);return H}}class FJ extends $7{constructor(J,Q,Z,W){super(J,Q,Z,W)}InterpolantFactoryMethodLinear(J){return new vZ(this.times,this.values,this.getValueSize(),J)}}FJ.prototype.ValueTypeName="quaternion";FJ.prototype.InterpolantFactoryMethodSmooth=void 0;class _9 extends $7{constructor(J,Q,Z){super(J,Q,Z)}}_9.prototype.ValueTypeName="string";_9.prototype.ValueBufferType=Array;_9.prototype.DefaultInterpolation=2300;_9.prototype.InterpolantFactoryMethodLinear=void 0;_9.prototype.InterpolantFactoryMethodSmooth=void 0;class fZ extends $7{constructor(J,Q,Z,W){super(J,Q,Z,W)}}fZ.prototype.ValueTypeName="vector";class yZ{constructor(J,Q,Z){let W=this,H=!1,$=0,K=0,X=void 0,U=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=Z,this.abortController=new AbortController,this.itemStart=function(Y){if(K++,H===!1){if(W.onStart!==void 0)W.onStart(Y,$,K)}H=!0},this.itemEnd=function(Y){if($++,W.onProgress!==void 0)W.onProgress(Y,$,K);if($===K){if(H=!1,W.onLoad!==void 0)W.onLoad()}},this.itemError=function(Y){if(W.onError!==void 0)W.onError(Y)},this.resolveURL=function(Y){if(X)return X(Y);return Y},this.setURLModifier=function(Y){return X=Y,this},this.addHandler=function(Y,G){return U.push(Y,G),this},this.removeHandler=function(Y){let G=U.indexOf(Y);if(G!==-1)U.splice(G,2);return this},this.getHandler=function(Y){for(let G=0,N=U.length;G<N;G+=2){let E=U[G],q=U[G+1];if(E.global)E.lastIndex=0;if(E.test(Y))return q}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var oH=new yZ;class hZ{constructor(J){this.manager=J!==void 0?J:oH,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let Z=this;return new Promise(function(W,H){Z.load(J,W,Q,H)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}abort(){return this}}hZ.DEFAULT_MATERIAL_NAME="__DEFAULT";class RJ extends w6{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new i0(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class MJ extends RJ{constructor(J,Q,Z){super(J,Z);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(w6.DEFAULT_UP),this.updateMatrix(),this.groundColor=new i0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var LQ=new Y6,gW=new h,pW=new h;class iH{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new y0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Y6,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new W1,this._frameExtents=new y0(1,1),this._viewportCount=1,this._viewports=[new L6(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,Z=this.matrix;if(gW.setFromMatrixPosition(J.matrixWorld),Q.position.copy(gW),pW.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(pW),Q.updateMatrixWorld(),LQ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(LQ,Q.coordinateSystem,Q.reversedDepth),Q.reversedDepth)Z.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else Z.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);Z.multiply(LQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}class LJ extends YJ{constructor(J=-1,Q=1,Z=1,W=-1,H=0.1,$=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=Z,this.bottom=W,this.near=H,this.far=$,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,Z,W,H,$){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=W,this.view.width=H,this.view.height=$,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),Z=(this.right+this.left)/2,W=(this.top+this.bottom)/2,H=Z-J,$=Z+J,K=W+Q,X=W-Q;if(this.view!==null&&this.view.enabled){let U=(this.right-this.left)/this.view.fullWidth/this.zoom,Y=(this.top-this.bottom)/this.view.fullHeight/this.zoom;H+=U*this.view.offsetX,$=H+U*this.view.width,K-=Y*this.view.offsetY,X=K-Y*this.view.height}this.projectionMatrix.makeOrthographic(H,$,K,X,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class aH extends iH{constructor(){super(new LJ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class VJ extends RJ{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(w6.DEFAULT_UP),this.updateMatrix(),this.target=new w6,this.shadow=new aH}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class xZ extends b6{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J}}var bZ="\\[\\]\\.:\\/",JX=new RegExp("["+bZ+"]","g"),gZ="[^"+bZ+"]",QX="[^"+bZ.replace("\\.","")+"]",ZX=/((?:WC+[\/:])*)/.source.replace("WC",gZ),WX=/(WCOD+)?/.source.replace("WCOD",QX),HX=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gZ),$X=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gZ),KX=new RegExp("^"+ZX+WX+HX+$X+"$"),XX=["material","materials","bones","map"];class rH{constructor(J,Q,Z){let W=Z||W6.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,W)}getValue(J,Q){this.bind();let Z=this._targetGroup.nCachedObjects_,W=this._bindings[Z];if(W!==void 0)W.getValue(J,Q)}setValue(J,Q){let Z=this._bindings;for(let W=this._targetGroup.nCachedObjects_,H=Z.length;W!==H;++W)Z[W].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].unbind()}}class W6{constructor(J,Q,Z){this.path=Q,this.parsedPath=Z||W6.parseTrackName(Q),this.node=W6.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,Z){if(!(J&&J.isAnimationObjectGroup))return new W6(J,Q,Z);else return new W6.Composite(J,Q,Z)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(JX,"")}static parseTrackName(J){let Q=KX.exec(J);if(Q===null)throw Error("PropertyBinding: Cannot parse trackName: "+J);let Z={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},W=Z.nodeName&&Z.nodeName.lastIndexOf(".");if(W!==void 0&&W!==-1){let H=Z.nodeName.substring(W+1);if(XX.indexOf(H)!==-1)Z.nodeName=Z.nodeName.substring(0,W),Z.objectName=H}if(Z.propertyName===null||Z.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+J);return Z}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let Z=J.skeleton.getBoneByName(Q);if(Z!==void 0)return Z}if(J.children){let Z=function(H){for(let $=0;$<H.length;$++){let K=H[$];if(K.name===Q||K.uuid===Q)return K;let X=Z(K.children);if(X)return X}return null},W=Z(J.children);if(W)return W}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let Z=this.resolvedProperty;for(let W=0,H=Z.length;W!==H;++W)J[Q++]=Z[W]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let Z=this.resolvedProperty;for(let W=0,H=Z.length;W!==H;++W)Z[W]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let W=0,H=Z.length;W!==H;++W)Z[W]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let W=0,H=Z.length;W!==H;++W)Z[W]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,Z=Q.objectName,W=Q.propertyName,H=Q.propertyIndex;if(!J)J=W6.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(Z){let U=Q.objectIndex;switch(Z){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let Y=0;Y<J.length;Y++)if(J[Y].name===U){U=Y;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[Z]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[Z]}if(U!==void 0){if(J[U]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[U]}}let $=J[W];if($===void 0){let U=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+U+"."+W+" but it wasn't found.",J);return}let K=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)K=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)K=this.Versioning.MatrixWorldNeedsUpdate;let X=this.BindingType.Direct;if(H!==void 0){if(W==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[H]!==void 0)H=J.morphTargetDictionary[H]}X=this.BindingType.ArrayElement,this.resolvedProperty=$,this.propertyIndex=H}else if($.fromArray!==void 0&&$.toArray!==void 0)X=this.BindingType.HasFromToArray,this.resolvedProperty=$;else if(Array.isArray($))X=this.BindingType.EntireArray,this.resolvedProperty=$;else this.propertyName=W;this.getValue=this.GetterByBindingType[X],this.setValue=this.SetterByBindingTypeAndVersioning[X][K]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}W6.Composite=rH;W6.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};W6.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};W6.prototype.GetterByBindingType=[W6.prototype._getValue_direct,W6.prototype._getValue_array,W6.prototype._getValue_arrayElement,W6.prototype._getValue_toArray];W6.prototype.SetterByBindingTypeAndVersioning=[[W6.prototype._setValue_direct,W6.prototype._setValue_direct_setNeedsUpdate,W6.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[W6.prototype._setValue_array,W6.prototype._setValue_array_setNeedsUpdate,W6.prototype._setValue_array_setMatrixWorldNeedsUpdate],[W6.prototype._setValue_arrayElement,W6.prototype._setValue_arrayElement_setNeedsUpdate,W6.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[W6.prototype._setValue_fromArray,W6.prototype._setValue_fromArray_setNeedsUpdate,W6.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hE=new Float32Array(1);function pZ(J,Q,Z,W){let H=YX(W);switch(Z){case 1021:return J*Q;case 1028:return J*Q/H.components*H.byteLength;case 1029:return J*Q/H.components*H.byteLength;case 1030:return J*Q*2/H.components*H.byteLength;case 1031:return J*Q*2/H.components*H.byteLength;case 1022:return J*Q*3/H.components*H.byteLength;case 1023:return J*Q*4/H.components*H.byteLength;case 1033:return J*Q*4/H.components*H.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${Z} format.`)}function YX(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function k$(){let J=null,Q=!1,Z=null,W=null;function H($,K){Z($,K),W=J.requestAnimationFrame(H)}return{start:function(){if(Q===!0)return;if(Z===null)return;W=J.requestAnimationFrame(H),Q=!0},stop:function(){J.cancelAnimationFrame(W),Q=!1},setAnimationLoop:function($){Z=$},setContext:function($){J=$}}}function DX(J){let Q=new WeakMap;function Z(X,U){let{array:Y,usage:G}=X,N=Y.byteLength,E=J.createBuffer();J.bindBuffer(U,E),J.bufferData(U,Y,G),X.onUploadCallback();let q;if(Y instanceof Float32Array)q=J.FLOAT;else if(typeof Float16Array<"u"&&Y instanceof Float16Array)q=J.HALF_FLOAT;else if(Y instanceof Uint16Array)if(X.isFloat16BufferAttribute)q=J.HALF_FLOAT;else q=J.UNSIGNED_SHORT;else if(Y instanceof Int16Array)q=J.SHORT;else if(Y instanceof Uint32Array)q=J.UNSIGNED_INT;else if(Y instanceof Int32Array)q=J.INT;else if(Y instanceof Int8Array)q=J.BYTE;else if(Y instanceof Uint8Array)q=J.UNSIGNED_BYTE;else if(Y instanceof Uint8ClampedArray)q=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+Y);return{buffer:E,type:q,bytesPerElement:Y.BYTES_PER_ELEMENT,version:X.version,size:N}}function W(X,U,Y){let{array:G,updateRanges:N}=U;if(J.bindBuffer(Y,X),N.length===0)J.bufferSubData(Y,0,G);else{N.sort((q,V)=>q.start-V.start);let E=0;for(let q=1;q<N.length;q++){let V=N[E],R=N[q];if(R.start<=V.start+V.count+1)V.count=Math.max(V.count,R.start+R.count-V.start);else++E,N[E]=R}N.length=E+1;for(let q=0,V=N.length;q<V;q++){let R=N[q];J.bufferSubData(Y,R.start*G.BYTES_PER_ELEMENT,G,R.start,R.count)}U.clearUpdateRanges()}U.onUploadCallback()}function H(X){if(X.isInterleavedBufferAttribute)X=X.data;return Q.get(X)}function $(X){if(X.isInterleavedBufferAttribute)X=X.data;let U=Q.get(X);if(U)J.deleteBuffer(U.buffer),Q.delete(X)}function K(X,U){if(X.isInterleavedBufferAttribute)X=X.data;if(X.isGLBufferAttribute){let G=Q.get(X);if(!G||G.version<X.version)Q.set(X,{buffer:X.buffer,type:X.type,bytesPerElement:X.elementSize,version:X.version});return}let Y=Q.get(X);if(Y===void 0)Q.set(X,Z(X,U));else if(Y.version<X.version){if(Y.size!==X.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");W(Y.buffer,X,U),Y.version=X.version}}return{get:H,remove:$,update:K}}var OX=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,FX=`#ifdef USE_ALPHAHASH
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
#endif`,RX=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,MX=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,LX=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,VX=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kX=`#ifdef USE_AOMAP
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
#endif`,BX=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_X=`#ifdef USE_BATCHING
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
#endif`,CX=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zX=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,PX=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,IX=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wX=`#ifdef USE_IRIDESCENCE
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
#endif`,TX=`#ifdef USE_BUMPMAP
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
#endif`,AX=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,SX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vX=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fX=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yX=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hX=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xX=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bX=`#define PI 3.141592653589793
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
} // validated`,gX=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pX=`vec3 transformedNormal = objectNormal;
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
#endif`,lX=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dX=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uX=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mX=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cX="gl_FragColor = linearToOutputTexel( gl_FragColor );",nX=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sX=`#ifdef USE_ENVMAP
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
#endif`,oX=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,iX=`#ifdef USE_ENVMAP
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
#endif`,aX=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rX=`#ifdef USE_ENVMAP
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
#endif`,tX=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eX=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,JY=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,QY=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ZY=`#ifdef USE_GRADIENTMAP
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
}`,WY=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,HY=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$Y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,KY=`uniform bool receiveShadow;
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
#endif`,XY=`#ifdef USE_ENVMAP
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
#endif`,YY=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,UY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,GY=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,EY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,NY=`PhysicalMaterial material;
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
#endif`,qY=`struct PhysicalMaterial {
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
}`,DY=`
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
#endif`,OY=`#if defined( RE_IndirectDiffuse )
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
#endif`,FY=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,RY=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,MY=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,LY=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,VY=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kY=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,BY=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_Y=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,CY=`#if defined( USE_POINTS_UV )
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
#endif`,zY=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,PY=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,IY=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wY=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,TY=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AY=`#ifdef USE_MORPHTARGETS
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
#endif`,SY=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jY=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vY=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fY=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yY=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hY=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xY=`#ifdef USE_NORMALMAP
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
#endif`,bY=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gY=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pY=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lY=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dY=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uY=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mY=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cY=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nY=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sY=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,oY=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iY=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,aY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tY=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eY=`float getShadowMask() {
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
}`,JU=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,QU=`#ifdef USE_SKINNING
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
#endif`,ZU=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,WU=`#ifdef USE_SKINNING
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
#endif`,HU=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$U=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,KU=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,XU=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,YU=`#ifdef USE_TRANSMISSION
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
#endif`,UU=`#ifdef USE_TRANSMISSION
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
#endif`,GU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,EU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qU=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,DU=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,OU=`uniform sampler2D t2D;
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
}`,FU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RU=`#ifdef ENVMAP_TYPE_CUBE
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
}`,MU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LU=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VU=`#include <common>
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
}`,kU=`#if DEPTH_PACKING == 3200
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
}`,BU=`#define DISTANCE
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
}`,_U=`#define DISTANCE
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
}`,CU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zU=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PU=`uniform float scale;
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
}`,IU=`uniform vec3 diffuse;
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
}`,wU=`#include <common>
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
}`,TU=`uniform vec3 diffuse;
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
}`,AU=`#define LAMBERT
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
}`,SU=`#define LAMBERT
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
}`,jU=`#define MATCAP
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
}`,vU=`#define MATCAP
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
}`,fU=`#define NORMAL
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
}`,yU=`#define NORMAL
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
}`,hU=`#define PHONG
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
}`,xU=`#define PHONG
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
}`,bU=`#define STANDARD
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
}`,gU=`#define STANDARD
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
}`,pU=`#define TOON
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
}`,lU=`#define TOON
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
}`,dU=`uniform float size;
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
}`,uU=`uniform vec3 diffuse;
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
}`,mU=`#include <common>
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
}`,cU=`uniform vec3 color;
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
}`,nU=`uniform float rotation;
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
}`,sU=`uniform vec3 diffuse;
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
}`,s0={alphahash_fragment:OX,alphahash_pars_fragment:FX,alphamap_fragment:RX,alphamap_pars_fragment:MX,alphatest_fragment:LX,alphatest_pars_fragment:VX,aomap_fragment:kX,aomap_pars_fragment:BX,batching_pars_vertex:_X,batching_vertex:CX,begin_vertex:zX,beginnormal_vertex:PX,bsdfs:IX,iridescence_fragment:wX,bumpmap_pars_fragment:TX,clipping_planes_fragment:AX,clipping_planes_pars_fragment:SX,clipping_planes_pars_vertex:jX,clipping_planes_vertex:vX,color_fragment:fX,color_pars_fragment:yX,color_pars_vertex:hX,color_vertex:xX,common:bX,cube_uv_reflection_fragment:gX,defaultnormal_vertex:pX,displacementmap_pars_vertex:lX,displacementmap_vertex:dX,emissivemap_fragment:uX,emissivemap_pars_fragment:mX,colorspace_fragment:cX,colorspace_pars_fragment:nX,envmap_fragment:sX,envmap_common_pars_fragment:oX,envmap_pars_fragment:iX,envmap_pars_vertex:aX,envmap_physical_pars_fragment:XY,envmap_vertex:rX,fog_vertex:tX,fog_pars_vertex:eX,fog_fragment:JY,fog_pars_fragment:QY,gradientmap_pars_fragment:ZY,lightmap_pars_fragment:WY,lights_lambert_fragment:HY,lights_lambert_pars_fragment:$Y,lights_pars_begin:KY,lights_toon_fragment:YY,lights_toon_pars_fragment:UY,lights_phong_fragment:GY,lights_phong_pars_fragment:EY,lights_physical_fragment:NY,lights_physical_pars_fragment:qY,lights_fragment_begin:DY,lights_fragment_maps:OY,lights_fragment_end:FY,logdepthbuf_fragment:RY,logdepthbuf_pars_fragment:MY,logdepthbuf_pars_vertex:LY,logdepthbuf_vertex:VY,map_fragment:kY,map_pars_fragment:BY,map_particle_fragment:_Y,map_particle_pars_fragment:CY,metalnessmap_fragment:zY,metalnessmap_pars_fragment:PY,morphinstance_vertex:IY,morphcolor_vertex:wY,morphnormal_vertex:TY,morphtarget_pars_vertex:AY,morphtarget_vertex:SY,normal_fragment_begin:jY,normal_fragment_maps:vY,normal_pars_fragment:fY,normal_pars_vertex:yY,normal_vertex:hY,normalmap_pars_fragment:xY,clearcoat_normal_fragment_begin:bY,clearcoat_normal_fragment_maps:gY,clearcoat_pars_fragment:pY,iridescence_pars_fragment:lY,opaque_fragment:dY,packing:uY,premultiplied_alpha_fragment:mY,project_vertex:cY,dithering_fragment:nY,dithering_pars_fragment:sY,roughnessmap_fragment:oY,roughnessmap_pars_fragment:iY,shadowmap_pars_fragment:aY,shadowmap_pars_vertex:rY,shadowmap_vertex:tY,shadowmask_pars_fragment:eY,skinbase_vertex:JU,skinning_pars_vertex:QU,skinning_vertex:ZU,skinnormal_vertex:WU,specularmap_fragment:HU,specularmap_pars_fragment:$U,tonemapping_fragment:KU,tonemapping_pars_fragment:XU,transmission_fragment:YU,transmission_pars_fragment:UU,uv_pars_fragment:GU,uv_pars_vertex:EU,uv_vertex:NU,worldpos_vertex:qU,background_vert:DU,background_frag:OU,backgroundCube_vert:FU,backgroundCube_frag:RU,cube_vert:MU,cube_frag:LU,depth_vert:VU,depth_frag:kU,distanceRGBA_vert:BU,distanceRGBA_frag:_U,equirect_vert:CU,equirect_frag:zU,linedashed_vert:PU,linedashed_frag:IU,meshbasic_vert:wU,meshbasic_frag:TU,meshlambert_vert:AU,meshlambert_frag:SU,meshmatcap_vert:jU,meshmatcap_frag:vU,meshnormal_vert:fU,meshnormal_frag:yU,meshphong_vert:hU,meshphong_frag:xU,meshphysical_vert:bU,meshphysical_frag:gU,meshtoon_vert:pU,meshtoon_frag:lU,points_vert:dU,points_frag:uU,shadow_vert:mU,shadow_frag:cU,sprite_vert:nU,sprite_frag:sU},D0={common:{diffuse:{value:new i0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new n0},alphaMap:{value:null},alphaMapTransform:{value:new n0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new n0}},envmap:{envMap:{value:null},envMapRotation:{value:new n0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new n0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new n0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new n0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new n0},normalScale:{value:new y0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new n0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new n0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new n0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new n0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new i0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new i0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new n0},alphaTest:{value:0},uvTransform:{value:new n0}},sprite:{diffuse:{value:new i0(16777215)},opacity:{value:1},center:{value:new y0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new n0},alphaMap:{value:null},alphaMapTransform:{value:new n0},alphaTest:{value:0}}},V7={basic:{uniforms:h6([D0.common,D0.specularmap,D0.envmap,D0.aomap,D0.lightmap,D0.fog]),vertexShader:s0.meshbasic_vert,fragmentShader:s0.meshbasic_frag},lambert:{uniforms:h6([D0.common,D0.specularmap,D0.envmap,D0.aomap,D0.lightmap,D0.emissivemap,D0.bumpmap,D0.normalmap,D0.displacementmap,D0.fog,D0.lights,{emissive:{value:new i0(0)}}]),vertexShader:s0.meshlambert_vert,fragmentShader:s0.meshlambert_frag},phong:{uniforms:h6([D0.common,D0.specularmap,D0.envmap,D0.aomap,D0.lightmap,D0.emissivemap,D0.bumpmap,D0.normalmap,D0.displacementmap,D0.fog,D0.lights,{emissive:{value:new i0(0)},specular:{value:new i0(1118481)},shininess:{value:30}}]),vertexShader:s0.meshphong_vert,fragmentShader:s0.meshphong_frag},standard:{uniforms:h6([D0.common,D0.envmap,D0.aomap,D0.lightmap,D0.emissivemap,D0.bumpmap,D0.normalmap,D0.displacementmap,D0.roughnessmap,D0.metalnessmap,D0.fog,D0.lights,{emissive:{value:new i0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:s0.meshphysical_vert,fragmentShader:s0.meshphysical_frag},toon:{uniforms:h6([D0.common,D0.aomap,D0.lightmap,D0.emissivemap,D0.bumpmap,D0.normalmap,D0.displacementmap,D0.gradientmap,D0.fog,D0.lights,{emissive:{value:new i0(0)}}]),vertexShader:s0.meshtoon_vert,fragmentShader:s0.meshtoon_frag},matcap:{uniforms:h6([D0.common,D0.bumpmap,D0.normalmap,D0.displacementmap,D0.fog,{matcap:{value:null}}]),vertexShader:s0.meshmatcap_vert,fragmentShader:s0.meshmatcap_frag},points:{uniforms:h6([D0.points,D0.fog]),vertexShader:s0.points_vert,fragmentShader:s0.points_frag},dashed:{uniforms:h6([D0.common,D0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:s0.linedashed_vert,fragmentShader:s0.linedashed_frag},depth:{uniforms:h6([D0.common,D0.displacementmap]),vertexShader:s0.depth_vert,fragmentShader:s0.depth_frag},normal:{uniforms:h6([D0.common,D0.bumpmap,D0.normalmap,D0.displacementmap,{opacity:{value:1}}]),vertexShader:s0.meshnormal_vert,fragmentShader:s0.meshnormal_frag},sprite:{uniforms:h6([D0.sprite,D0.fog]),vertexShader:s0.sprite_vert,fragmentShader:s0.sprite_frag},background:{uniforms:{uvTransform:{value:new n0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:s0.background_vert,fragmentShader:s0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new n0}},vertexShader:s0.backgroundCube_vert,fragmentShader:s0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:s0.cube_vert,fragmentShader:s0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:s0.equirect_vert,fragmentShader:s0.equirect_frag},distanceRGBA:{uniforms:h6([D0.common,D0.displacementmap,{referencePosition:{value:new h},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:s0.distanceRGBA_vert,fragmentShader:s0.distanceRGBA_frag},shadow:{uniforms:h6([D0.lights,D0.fog,{color:{value:new i0(0)},opacity:{value:1}}]),vertexShader:s0.shadow_vert,fragmentShader:s0.shadow_frag}};V7.physical={uniforms:h6([V7.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new n0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new n0},clearcoatNormalScale:{value:new y0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new n0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new n0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new n0},sheen:{value:0},sheenColor:{value:new i0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new n0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new n0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new n0},transmissionSamplerSize:{value:new y0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new n0},attenuationDistance:{value:0},attenuationColor:{value:new i0(0)},specularColor:{value:new i0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new n0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new n0},anisotropyVector:{value:new y0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new n0}}]),vertexShader:s0.meshphysical_vert,fragmentShader:s0.meshphysical_frag};var kJ={r:0,b:0,g:0},C9=new E7,oU=new Y6;function iU(J,Q,Z,W,H,$,K){let X=new i0(0),U=$===!0?0:1,Y,G,N=null,E=0,q=null;function V(B){let C=B.isScene===!0?B.background:null;if(C&&C.isTexture)C=(B.backgroundBlurriness>0?Z:Q).get(C);return C}function R(B){let C=!1,A=V(B);if(A===null)D(X,U);else if(A&&A.isColor)D(A,1),C=!0;let T=J.xr.getEnvironmentBlendMode();if(T==="additive")W.buffers.color.setClear(0,0,0,1,K);else if(T==="alpha-blend")W.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||C)W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function O(B,C){let A=V(C);if(A&&(A.isCubeTexture||A.mapping===s8)){if(G===void 0)G=new y6(new Q9(1,1,1),new H7({name:"BackgroundCubeMaterial",uniforms:V9(V7.backgroundCube.uniforms),vertexShader:V7.backgroundCube.vertexShader,fragmentShader:V7.backgroundCube.fragmentShader,side:p6,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),G.geometry.deleteAttribute("normal"),G.geometry.deleteAttribute("uv"),G.onBeforeRender=function(T,w,l){this.matrixWorld.copyPosition(l.matrixWorld)},Object.defineProperty(G.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),H.update(G);if(C9.copy(C.backgroundRotation),C9.x*=-1,C9.y*=-1,C9.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1)C9.y*=-1,C9.z*=-1;if(G.material.uniforms.envMap.value=A,G.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,G.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,G.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,G.material.uniforms.backgroundRotation.value.setFromMatrix4(oU.makeRotationFromEuler(C9)),G.material.toneMapped=e0.getTransfer(A.colorSpace)!==D6,N!==A||E!==A.version||q!==J.toneMapping)G.material.needsUpdate=!0,N=A,E=A.version,q=J.toneMapping;G.layers.enableAll(),B.unshift(G,G.geometry,G.material,0,0,null)}else if(A&&A.isTexture){if(Y===void 0)Y=new y6(new H1(2,2),new H7({name:"BackgroundMaterial",uniforms:V9(V7.background.uniforms),vertexShader:V7.background.vertexShader,fragmentShader:V7.background.fragmentShader,side:K8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Y.geometry.deleteAttribute("normal"),Object.defineProperty(Y.material,"map",{get:function(){return this.uniforms.t2D.value}}),H.update(Y);if(Y.material.uniforms.t2D.value=A,Y.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,Y.material.toneMapped=e0.getTransfer(A.colorSpace)!==D6,A.matrixAutoUpdate===!0)A.updateMatrix();if(Y.material.uniforms.uvTransform.value.copy(A.matrix),N!==A||E!==A.version||q!==J.toneMapping)Y.material.needsUpdate=!0,N=A,E=A.version,q=J.toneMapping;Y.layers.enableAll(),B.unshift(Y,Y.geometry,Y.material,0,0,null)}}function D(B,C){B.getRGB(kJ,DZ(J)),W.buffers.color.setClear(kJ.r,kJ.g,kJ.b,C,K)}function P(){if(G!==void 0)G.geometry.dispose(),G.material.dispose(),G=void 0;if(Y!==void 0)Y.geometry.dispose(),Y.material.dispose(),Y=void 0}return{getClearColor:function(){return X},setClearColor:function(B,C=1){X.set(B),U=C,D(X,U)},getClearAlpha:function(){return U},setClearAlpha:function(B){U=B,D(X,U)},render:R,addToRenderList:O,dispose:P}}function aU(J,Q){let Z=J.getParameter(J.MAX_VERTEX_ATTRIBS),W={},H=E(null),$=H,K=!1;function X(L,I,v,b,f){let s=!1,n=N(b,v,I);if($!==n)$=n,Y($.object);if(s=q(L,b,v,f),s)V(L,b,v,f);if(f!==null)Q.update(f,J.ELEMENT_ARRAY_BUFFER);if(s||K){if(K=!1,C(L,I,v,b),f!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(f).buffer)}}function U(){return J.createVertexArray()}function Y(L){return J.bindVertexArray(L)}function G(L){return J.deleteVertexArray(L)}function N(L,I,v){let b=v.wireframe===!0,f=W[L.id];if(f===void 0)f={},W[L.id]=f;let s=f[I.id];if(s===void 0)s={},f[I.id]=s;let n=s[b];if(n===void 0)n=E(U()),s[b]=n;return n}function E(L){let I=[],v=[],b=[];for(let f=0;f<Z;f++)I[f]=0,v[f]=0,b[f]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:v,attributeDivisors:b,object:L,attributes:{},index:null}}function q(L,I,v,b){let f=$.attributes,s=I.attributes,n=0,Z0=v.getAttributes();for(let t in Z0)if(Z0[t].location>=0){let O0=f[t],w0=s[t];if(w0===void 0){if(t==="instanceMatrix"&&L.instanceMatrix)w0=L.instanceMatrix;if(t==="instanceColor"&&L.instanceColor)w0=L.instanceColor}if(O0===void 0)return!0;if(O0.attribute!==w0)return!0;if(w0&&O0.data!==w0.data)return!0;n++}if($.attributesNum!==n)return!0;if($.index!==b)return!0;return!1}function V(L,I,v,b){let f={},s=I.attributes,n=0,Z0=v.getAttributes();for(let t in Z0)if(Z0[t].location>=0){let O0=s[t];if(O0===void 0){if(t==="instanceMatrix"&&L.instanceMatrix)O0=L.instanceMatrix;if(t==="instanceColor"&&L.instanceColor)O0=L.instanceColor}let w0={};if(w0.attribute=O0,O0&&O0.data)w0.data=O0.data;f[t]=w0,n++}$.attributes=f,$.attributesNum=n,$.index=b}function R(){let L=$.newAttributes;for(let I=0,v=L.length;I<v;I++)L[I]=0}function O(L){D(L,0)}function D(L,I){let{newAttributes:v,enabledAttributes:b,attributeDivisors:f}=$;if(v[L]=1,b[L]===0)J.enableVertexAttribArray(L),b[L]=1;if(f[L]!==I)J.vertexAttribDivisor(L,I),f[L]=I}function P(){let{newAttributes:L,enabledAttributes:I}=$;for(let v=0,b=I.length;v<b;v++)if(I[v]!==L[v])J.disableVertexAttribArray(v),I[v]=0}function B(L,I,v,b,f,s,n){if(n===!0)J.vertexAttribIPointer(L,I,v,f,s);else J.vertexAttribPointer(L,I,v,b,f,s)}function C(L,I,v,b){R();let f=b.attributes,s=v.getAttributes(),n=I.defaultAttributeValues;for(let Z0 in s){let t=s[Z0];if(t.location>=0){let E0=f[Z0];if(E0===void 0){if(Z0==="instanceMatrix"&&L.instanceMatrix)E0=L.instanceMatrix;if(Z0==="instanceColor"&&L.instanceColor)E0=L.instanceColor}if(E0!==void 0){let{normalized:O0,itemSize:w0}=E0,c0=Q.get(E0);if(c0===void 0)continue;let{buffer:q6,type:J0,bytesPerElement:d}=c0,r=J0===J.INT||J0===J.UNSIGNED_INT||E0.gpuType===zQ;if(E0.isInterleavedBufferAttribute){let c=E0.data,Q0=c.stride,W0=E0.offset;if(c.isInstancedInterleavedBuffer){for(let Y0=0;Y0<t.locationSize;Y0++)D(t.location+Y0,c.meshPerAttribute);if(L.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=c.meshPerAttribute*c.count}else for(let Y0=0;Y0<t.locationSize;Y0++)O(t.location+Y0);J.bindBuffer(J.ARRAY_BUFFER,q6);for(let Y0=0;Y0<t.locationSize;Y0++)B(t.location+Y0,w0/t.locationSize,J0,O0,Q0*d,(W0+w0/t.locationSize*Y0)*d,r)}else{if(E0.isInstancedBufferAttribute){for(let c=0;c<t.locationSize;c++)D(t.location+c,E0.meshPerAttribute);if(L.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=E0.meshPerAttribute*E0.count}else for(let c=0;c<t.locationSize;c++)O(t.location+c);J.bindBuffer(J.ARRAY_BUFFER,q6);for(let c=0;c<t.locationSize;c++)B(t.location+c,w0/t.locationSize,J0,O0,w0*d,w0/t.locationSize*c*d,r)}}else if(n!==void 0){let O0=n[Z0];if(O0!==void 0)switch(O0.length){case 2:J.vertexAttrib2fv(t.location,O0);break;case 3:J.vertexAttrib3fv(t.location,O0);break;case 4:J.vertexAttrib4fv(t.location,O0);break;default:J.vertexAttrib1fv(t.location,O0)}}}}P()}function A(){l();for(let L in W){let I=W[L];for(let v in I){let b=I[v];for(let f in b)G(b[f].object),delete b[f];delete I[v]}delete W[L]}}function T(L){if(W[L.id]===void 0)return;let I=W[L.id];for(let v in I){let b=I[v];for(let f in b)G(b[f].object),delete b[f];delete I[v]}delete W[L.id]}function w(L){for(let I in W){let v=W[I];if(v[L.id]===void 0)continue;let b=v[L.id];for(let f in b)G(b[f].object),delete b[f];delete v[L.id]}}function l(){if(_(),K=!0,$===H)return;$=H,Y($.object)}function _(){H.geometry=null,H.program=null,H.wireframe=!1}return{setup:X,reset:l,resetDefaultState:_,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:R,enableAttribute:O,disableUnusedAttributes:P}}function rU(J,Q,Z){let W;function H(Y){W=Y}function $(Y,G){J.drawArrays(W,Y,G),Z.update(G,W,1)}function K(Y,G,N){if(N===0)return;J.drawArraysInstanced(W,Y,G,N),Z.update(G,W,N)}function X(Y,G,N){if(N===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(W,Y,0,G,0,N);let q=0;for(let V=0;V<N;V++)q+=G[V];Z.update(q,W,1)}function U(Y,G,N,E){if(N===0)return;let q=Q.get("WEBGL_multi_draw");if(q===null)for(let V=0;V<Y.length;V++)K(Y[V],G[V],E[V]);else{q.multiDrawArraysInstancedWEBGL(W,Y,0,G,0,E,0,N);let V=0;for(let R=0;R<N;R++)V+=G[R]*E[R];Z.update(V,W,1)}}this.setMode=H,this.render=$,this.renderInstances=K,this.renderMultiDraw=X,this.renderMultiDrawInstances=U}function tU(J,Q,Z,W){let H;function $(){if(H!==void 0)return H;if(Q.has("EXT_texture_filter_anisotropic")===!0){let w=Q.get("EXT_texture_filter_anisotropic");H=J.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else H=0;return H}function K(w){if(w!==L7&&W.convert(w)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function X(w){let l=w===a8&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(w!==r7&&W.convert(w)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==t7&&!l)return!1;return!0}function U(w){if(w==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";w="mediump"}if(w==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let Y=Z.precision!==void 0?Z.precision:"highp",G=U(Y);if(G!==Y)console.warn("THREE.WebGLRenderer:",Y,"not supported, using",G,"instead."),Y=G;let N=Z.logarithmicDepthBuffer===!0,E=Z.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),q=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_TEXTURE_SIZE),O=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),D=J.getParameter(J.MAX_VERTEX_ATTRIBS),P=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),B=J.getParameter(J.MAX_VARYING_VECTORS),C=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),A=V>0,T=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:$,getMaxPrecision:U,textureFormatReadable:K,textureTypeReadable:X,precision:Y,logarithmicDepthBuffer:N,reversedDepthBuffer:E,maxTextures:q,maxVertexTextures:V,maxTextureSize:R,maxCubemapSize:O,maxAttributes:D,maxVertexUniforms:P,maxVaryings:B,maxFragmentUniforms:C,vertexTextures:A,maxSamples:T}}function eU(J){let Q=this,Z=null,W=0,H=!1,$=!1,K=new A7,X=new n0,U={value:null,needsUpdate:!1};this.uniform=U,this.numPlanes=0,this.numIntersection=0,this.init=function(N,E){let q=N.length!==0||E||W!==0||H;return H=E,W=N.length,q},this.beginShadows=function(){$=!0,G(null)},this.endShadows=function(){$=!1},this.setGlobalState=function(N,E){Z=G(N,E,0)},this.setState=function(N,E,q){let{clippingPlanes:V,clipIntersection:R,clipShadows:O}=N,D=J.get(N);if(!H||V===null||V.length===0||$&&!O)if($)G(null);else Y();else{let P=$?0:W,B=P*4,C=D.clippingState||null;U.value=C,C=G(V,E,B,q);for(let A=0;A!==B;++A)C[A]=Z[A];D.clippingState=C,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=P}};function Y(){if(U.value!==Z)U.value=Z,U.needsUpdate=W>0;Q.numPlanes=W,Q.numIntersection=0}function G(N,E,q,V){let R=N!==null?N.length:0,O=null;if(R!==0){if(O=U.value,V!==!0||O===null){let D=q+R*4,P=E.matrixWorldInverse;if(X.getNormalMatrix(P),O===null||O.length<D)O=new Float32Array(D);for(let B=0,C=q;B!==R;++B,C+=4)K.copy(N[B]).applyMatrix4(P,X),K.normal.toArray(O,C),O[C+3]=K.constant}U.value=O,U.needsUpdate=!0}return Q.numPlanes=R,Q.numIntersection=0,O}}function J5(J){let Q=new WeakMap;function Z(K,X){if(X===i1)K.mapping=Y8;else if(X===a1)K.mapping=O9;return K}function W(K){if(K&&K.isTexture){let X=K.mapping;if(X===i1||X===a1)if(Q.has(K)){let U=Q.get(K).texture;return Z(U,K.mapping)}else{let U=K.image;if(U&&U.height>0){let Y=new FZ(U.height);return Y.fromEquirectangularTexture(J,K),Q.set(K,Y),K.addEventListener("dispose",H),Z(Y.texture,K.mapping)}else return null}}return K}function H(K){let X=K.target;X.removeEventListener("dispose",H);let U=Q.get(X);if(U!==void 0)Q.delete(X),U.dispose()}function $(){Q=new WeakMap}return{get:W,dispose:$}}var M8=4,tH=[0.125,0.215,0.35,0.446,0.526,0.582],I9=20,lZ=new LJ,eH=new i0,dZ=null,uZ=0,mZ=0,cZ=!1,P9=(1+Math.sqrt(5))/2,R8=1/P9,J$=[new h(-P9,R8,0),new h(P9,R8,0),new h(-R8,0,P9),new h(R8,0,P9),new h(0,P9,-R8),new h(0,P9,R8),new h(-1,1,-1),new h(1,1,-1),new h(-1,1,1),new h(1,1,1)],Q5=new h;class sZ{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,Z=0.1,W=100,H={}){let{size:$=256,position:K=Q5}=H;dZ=this._renderer.getRenderTarget(),uZ=this._renderer.getActiveCubeFace(),mZ=this._renderer.getActiveMipmapLevel(),cZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize($);let X=this._allocateTargets();if(X.depthBuffer=!0,this._sceneToCubeUV(J,Z,W,X,K),Q>0)this._blur(X,0,0,Q);return this._applyPMREM(X),this._cleanup(X),X}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=W$(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Z$(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(dZ,uZ,mZ),this._renderer.xr.enabled=cZ,J.scissorTest=!1,BJ(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===Y8||J.mapping===O9)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);dZ=this._renderer.getRenderTarget(),uZ=this._renderer.getActiveCubeFace(),mZ=this._renderer.getActiveMipmapLevel(),cZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let Z=Q||this._allocateTargets();return this._textureToCubeUV(J,Z),this._applyPMREM(Z),this._cleanup(Z),Z}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,Z={magFilter:F9,minFilter:F9,generateMipmaps:!1,type:a8,format:L7,colorSpace:t8,depthBuffer:!1},W=Q$(J,Q,Z);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Q$(J,Q,Z);let{_lodMax:H}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Z5(H)),this._blurMaterial=W5(H,J,Q)}return W}_compileMaterial(J){let Q=new y6(this._lodPlanes[0],J);this._renderer.compile(Q,lZ)}_sceneToCubeUV(J,Q,Z,W,H){let X=new b6(90,1,Q,Z),U=[1,-1,1,1,1,1],Y=[1,1,1,-1,-1,-1],G=this._renderer,N=G.autoClear,E=G.toneMapping;if(G.getClearColor(eH),G.toneMapping=j7,G.autoClear=!1,G.state.buffers.depth.getReversed())G.setRenderTarget(W),G.clearDepth(),G.setRenderTarget(null);let V=new $J({name:"PMREM.Background",side:p6,depthWrite:!1,depthTest:!1}),R=new y6(new Q9,V),O=!1,D=J.background;if(D){if(D.isColor)V.color.copy(D),J.background=null,O=!0}else V.color.copy(eH),O=!0;for(let P=0;P<6;P++){let B=P%3;if(B===0)X.up.set(0,U[P],0),X.position.set(H.x,H.y,H.z),X.lookAt(H.x+Y[P],H.y,H.z);else if(B===1)X.up.set(0,0,U[P]),X.position.set(H.x,H.y,H.z),X.lookAt(H.x,H.y+Y[P],H.z);else X.up.set(0,U[P],0),X.position.set(H.x,H.y,H.z),X.lookAt(H.x,H.y,H.z+Y[P]);let C=this._cubeSize;if(BJ(W,B*C,P>2?C:0,C,C),G.setRenderTarget(W),O)G.render(R,X);G.render(J,X)}R.geometry.dispose(),R.material.dispose(),G.toneMapping=E,G.autoClear=N,J.background=D}_textureToCubeUV(J,Q){let Z=this._renderer,W=J.mapping===Y8||J.mapping===O9;if(W){if(this._cubemapMaterial===null)this._cubemapMaterial=W$();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=Z$();let H=W?this._cubemapMaterial:this._equirectMaterial,$=new y6(this._lodPlanes[0],H),K=H.uniforms;K.envMap.value=J;let X=this._cubeSize;BJ(Q,0,0,3*X,2*X),Z.setRenderTarget(Q),Z.render($,lZ)}_applyPMREM(J){let Q=this._renderer,Z=Q.autoClear;Q.autoClear=!1;let W=this._lodPlanes.length;for(let H=1;H<W;H++){let $=Math.sqrt(this._sigmas[H]*this._sigmas[H]-this._sigmas[H-1]*this._sigmas[H-1]),K=J$[(W-H-1)%J$.length];this._blur(J,H-1,H,$,K)}Q.autoClear=Z}_blur(J,Q,Z,W,H){let $=this._pingPongRenderTarget;this._halfBlur(J,$,Q,Z,W,"latitudinal",H),this._halfBlur($,J,Z,Z,W,"longitudinal",H)}_halfBlur(J,Q,Z,W,H,$,K){let X=this._renderer,U=this._blurMaterial;if($!=="latitudinal"&&$!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let Y=3,G=new y6(this._lodPlanes[W],U),N=U.uniforms,E=this._sizeLods[Z]-1,q=isFinite(H)?Math.PI/(2*E):2*Math.PI/(2*I9-1),V=H/q,R=isFinite(H)?1+Math.floor(Y*V):I9;if(R>I9)console.warn(`sigmaRadians, ${H}, is too large and will clip, as it requested ${R} samples when the maximum is set to ${I9}`);let O=[],D=0;for(let T=0;T<I9;++T){let w=T/V,l=Math.exp(-w*w/2);if(O.push(l),T===0)D+=l;else if(T<R)D+=2*l}for(let T=0;T<O.length;T++)O[T]=O[T]/D;if(N.envMap.value=J.texture,N.samples.value=R,N.weights.value=O,N.latitudinal.value=$==="latitudinal",K)N.poleAxis.value=K;let{_lodMax:P}=this;N.dTheta.value=q,N.mipInt.value=P-Z;let B=this._sizeLods[W],C=3*B*(W>P-M8?W-P+M8:0),A=4*(this._cubeSize-B);BJ(Q,C,A,3*B,2*B),X.setRenderTarget(Q),X.render(G,lZ)}}function Z5(J){let Q=[],Z=[],W=[],H=J,$=J-M8+1+tH.length;for(let K=0;K<$;K++){let X=Math.pow(2,H);Z.push(X);let U=1/X;if(K>J-M8)U=tH[K-J+M8-1];else if(K===0)U=0;W.push(U);let Y=1/(X-2),G=-Y,N=1+Y,E=[G,G,N,G,N,N,G,G,N,N,G,N],q=6,V=6,R=3,O=2,D=1,P=new Float32Array(R*V*q),B=new Float32Array(O*V*q),C=new Float32Array(D*V*q);for(let T=0;T<q;T++){let w=T%3*2/3-1,l=T>2?0:-1,_=[w,l,0,w+0.6666666666666666,l,0,w+0.6666666666666666,l+1,0,w,l,0,w+0.6666666666666666,l+1,0,w,l+1,0];P.set(_,R*V*T),B.set(E,O*V*T);let L=[T,T,T,T,T,T];C.set(L,D*V*T)}let A=new r6;if(A.setAttribute("position",new g6(P,R)),A.setAttribute("uv",new g6(B,O)),A.setAttribute("faceIndex",new g6(C,D)),Q.push(A),H>M8)H--}return{lodPlanes:Q,sizeLods:Z,sigmas:W}}function Q$(J,Q,Z){let W=new v7(J,Q,Z);return W.texture.mapping=s8,W.texture.name="PMREM.cubeUv",W.scissorTest=!0,W}function BJ(J,Q,Z,W,H){J.viewport.set(Q,Z,W,H),J.scissor.set(Q,Z,W,H)}function W5(J,Q,Z){let W=new Float32Array(I9),H=new h(0,1,0);return new H7({name:"SphericalGaussianBlur",defines:{n:I9,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/Z,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:W},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:H}},vertexShader:iZ(),fragmentShader:`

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
		`,blending:a7,depthTest:!1,depthWrite:!1})}function Z$(){return new H7({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:iZ(),fragmentShader:`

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
		`,blending:a7,depthTest:!1,depthWrite:!1})}function W$(){return new H7({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:iZ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:a7,depthTest:!1,depthWrite:!1})}function iZ(){return`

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
	`}function H5(J){let Q=new WeakMap,Z=null;function W(X){if(X&&X.isTexture){let U=X.mapping,Y=U===i1||U===a1,G=U===Y8||U===O9;if(Y||G){let N=Q.get(X),E=N!==void 0?N.texture.pmremVersion:0;if(X.isRenderTargetTexture&&X.pmremVersion!==E){if(Z===null)Z=new sZ(J);return N=Y?Z.fromEquirectangular(X,N):Z.fromCubemap(X,N),N.texture.pmremVersion=X.pmremVersion,Q.set(X,N),N.texture}else if(N!==void 0)return N.texture;else{let q=X.image;if(Y&&q&&q.height>0||G&&q&&H(q)){if(Z===null)Z=new sZ(J);return N=Y?Z.fromEquirectangular(X):Z.fromCubemap(X),N.texture.pmremVersion=X.pmremVersion,Q.set(X,N),X.addEventListener("dispose",$),N.texture}else return null}}}return X}function H(X){let U=0,Y=6;for(let G=0;G<Y;G++)if(X[G]!==void 0)U++;return U===Y}function $(X){let U=X.target;U.removeEventListener("dispose",$);let Y=Q.get(U);if(Y!==void 0)Q.delete(U),Y.dispose()}function K(){if(Q=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:W,dispose:K}}function $5(J){let Q={};function Z(W){if(Q[W]!==void 0)return Q[W];let H;switch(W){case"WEBGL_depth_texture":H=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":H=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":H=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":H=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:H=J.getExtension(W)}return Q[W]=H,H}return{has:function(W){return Z(W)!==null},init:function(){Z("EXT_color_buffer_float"),Z("WEBGL_clip_cull_distance"),Z("OES_texture_float_linear"),Z("EXT_color_buffer_half_float"),Z("WEBGL_multisampled_render_to_texture"),Z("WEBGL_render_shared_exponent")},get:function(W){let H=Z(W);if(H===null)$8("THREE.WebGLRenderer: "+W+" extension not supported.");return H}}}function K5(J,Q,Z,W){let H={},$=new WeakMap;function K(N){let E=N.target;if(E.index!==null)Q.remove(E.index);for(let V in E.attributes)Q.remove(E.attributes[V]);E.removeEventListener("dispose",K),delete H[E.id];let q=$.get(E);if(q)Q.remove(q),$.delete(E);if(W.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0)delete E._maxInstanceCount;Z.memory.geometries--}function X(N,E){if(H[E.id]===!0)return E;return E.addEventListener("dispose",K),H[E.id]=!0,Z.memory.geometries++,E}function U(N){let E=N.attributes;for(let q in E)Q.update(E[q],J.ARRAY_BUFFER)}function Y(N){let E=[],q=N.index,V=N.attributes.position,R=0;if(q!==null){let P=q.array;R=q.version;for(let B=0,C=P.length;B<C;B+=3){let A=P[B+0],T=P[B+1],w=P[B+2];E.push(A,T,T,w,w,A)}}else if(V!==void 0){let P=V.array;R=V.version;for(let B=0,C=P.length/3-1;B<C;B+=3){let A=B+0,T=B+1,w=B+2;E.push(A,T,T,w,w,A)}}else return;let O=new((UZ(E))?XJ:KJ)(E,1);O.version=R;let D=$.get(N);if(D)Q.remove(D);$.set(N,O)}function G(N){let E=$.get(N);if(E){let q=N.index;if(q!==null){if(E.version<q.version)Y(N)}}else Y(N);return $.get(N)}return{get:X,update:U,getWireframeAttribute:G}}function X5(J,Q,Z){let W;function H(E){W=E}let $,K;function X(E){$=E.type,K=E.bytesPerElement}function U(E,q){J.drawElements(W,q,$,E*K),Z.update(q,W,1)}function Y(E,q,V){if(V===0)return;J.drawElementsInstanced(W,q,$,E*K,V),Z.update(q,W,V)}function G(E,q,V){if(V===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(W,q,0,$,E,0,V);let O=0;for(let D=0;D<V;D++)O+=q[D];Z.update(O,W,1)}function N(E,q,V,R){if(V===0)return;let O=Q.get("WEBGL_multi_draw");if(O===null)for(let D=0;D<E.length;D++)Y(E[D]/K,q[D],R[D]);else{O.multiDrawElementsInstancedWEBGL(W,q,0,$,E,0,R,0,V);let D=0;for(let P=0;P<V;P++)D+=q[P]*R[P];Z.update(D,W,1)}}this.setMode=H,this.setIndex=X,this.render=U,this.renderInstances=Y,this.renderMultiDraw=G,this.renderMultiDrawInstances=N}function Y5(J){let Q={geometries:0,textures:0},Z={frame:0,calls:0,triangles:0,points:0,lines:0};function W($,K,X){switch(Z.calls++,K){case J.TRIANGLES:Z.triangles+=X*($/3);break;case J.LINES:Z.lines+=X*($/2);break;case J.LINE_STRIP:Z.lines+=X*($-1);break;case J.LINE_LOOP:Z.lines+=X*$;break;case J.POINTS:Z.points+=X*$;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",K);break}}function H(){Z.calls=0,Z.triangles=0,Z.points=0,Z.lines=0}return{memory:Q,render:Z,programs:null,autoReset:!0,reset:H,update:W}}function U5(J,Q,Z){let W=new WeakMap,H=new L6;function $(K,X,U){let Y=K.morphTargetInfluences,G=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,N=G!==void 0?G.length:0,E=W.get(X);if(E===void 0||E.count!==N){let _=function(){w.dispose(),W.delete(X),X.removeEventListener("dispose",_)};if(E!==void 0)E.texture.dispose();let q=X.morphAttributes.position!==void 0,V=X.morphAttributes.normal!==void 0,R=X.morphAttributes.color!==void 0,O=X.morphAttributes.position||[],D=X.morphAttributes.normal||[],P=X.morphAttributes.color||[],B=0;if(q===!0)B=1;if(V===!0)B=2;if(R===!0)B=3;let C=X.attributes.position.count*B,A=1;if(C>Q.maxTextureSize)A=Math.ceil(C/Q.maxTextureSize),C=Q.maxTextureSize;let T=new Float32Array(C*A*4*N),w=new WJ(T,C,A,N);w.type=t7,w.needsUpdate=!0;let l=B*4;for(let L=0;L<N;L++){let I=O[L],v=D[L],b=P[L],f=C*A*4*L;for(let s=0;s<I.count;s++){let n=s*l;if(q===!0)H.fromBufferAttribute(I,s),T[f+n+0]=H.x,T[f+n+1]=H.y,T[f+n+2]=H.z,T[f+n+3]=0;if(V===!0)H.fromBufferAttribute(v,s),T[f+n+4]=H.x,T[f+n+5]=H.y,T[f+n+6]=H.z,T[f+n+7]=0;if(R===!0)H.fromBufferAttribute(b,s),T[f+n+8]=H.x,T[f+n+9]=H.y,T[f+n+10]=H.z,T[f+n+11]=b.itemSize===4?H.w:1}}E={count:N,texture:w,size:new y0(C,A)},W.set(X,E),X.addEventListener("dispose",_)}if(K.isInstancedMesh===!0&&K.morphTexture!==null)U.getUniforms().setValue(J,"morphTexture",K.morphTexture,Z);else{let q=0;for(let R=0;R<Y.length;R++)q+=Y[R];let V=X.morphTargetsRelative?1:1-q;U.getUniforms().setValue(J,"morphTargetBaseInfluence",V),U.getUniforms().setValue(J,"morphTargetInfluences",Y)}U.getUniforms().setValue(J,"morphTargetsTexture",E.texture,Z),U.getUniforms().setValue(J,"morphTargetsTextureSize",E.size)}return{update:$}}function G5(J,Q,Z,W){let H=new WeakMap;function $(U){let Y=W.render.frame,G=U.geometry,N=Q.get(U,G);if(H.get(N)!==Y)Q.update(N),H.set(N,Y);if(U.isInstancedMesh){if(U.hasEventListener("dispose",X)===!1)U.addEventListener("dispose",X);if(H.get(U)!==Y){if(Z.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)Z.update(U.instanceColor,J.ARRAY_BUFFER);H.set(U,Y)}}if(U.isSkinnedMesh){let E=U.skeleton;if(H.get(E)!==Y)E.update(),H.set(E,Y)}return N}function K(){H=new WeakMap}function X(U){let Y=U.target;if(Y.removeEventListener("dispose",X),Z.remove(Y.instanceMatrix),Y.instanceColor!==null)Z.remove(Y.instanceColor)}return{update:$,dispose:K}}var B$=new f6,H$=new NJ(1,1),_$=new WJ,C$=new NZ,z$=new UJ,$$=[],K$=[],X$=new Float32Array(16),Y$=new Float32Array(9),U$=new Float32Array(4);function L8(J,Q,Z){let W=J[0];if(W<=0||W>0)return J;let H=Q*Z,$=$$[H];if($===void 0)$=new Float32Array(H),$$[H]=$;if(Q!==0){W.toArray($,0);for(let K=1,X=0;K!==Q;++K)X+=Z,J[K].toArray($,X)}return $}function z6(J,Q){if(J.length!==Q.length)return!1;for(let Z=0,W=J.length;Z<W;Z++)if(J[Z]!==Q[Z])return!1;return!0}function P6(J,Q){for(let Z=0,W=Q.length;Z<W;Z++)J[Z]=Q[Z]}function CJ(J,Q){let Z=K$[Q];if(Z===void 0)Z=new Int32Array(Q),K$[Q]=Z;for(let W=0;W!==Q;++W)Z[W]=J.allocateTextureUnit();return Z}function E5(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1f(this.addr,Q),Z[0]=Q}function N5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(z6(Z,Q))return;J.uniform2fv(this.addr,Q),P6(Z,Q)}}function q5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else if(Q.r!==void 0){if(Z[0]!==Q.r||Z[1]!==Q.g||Z[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),Z[0]=Q.r,Z[1]=Q.g,Z[2]=Q.b}else{if(z6(Z,Q))return;J.uniform3fv(this.addr,Q),P6(Z,Q)}}function D5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(z6(Z,Q))return;J.uniform4fv(this.addr,Q),P6(Z,Q)}}function O5(J,Q){let Z=this.cache,W=Q.elements;if(W===void 0){if(z6(Z,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),P6(Z,Q)}else{if(z6(Z,W))return;U$.set(W),J.uniformMatrix2fv(this.addr,!1,U$),P6(Z,W)}}function F5(J,Q){let Z=this.cache,W=Q.elements;if(W===void 0){if(z6(Z,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),P6(Z,Q)}else{if(z6(Z,W))return;Y$.set(W),J.uniformMatrix3fv(this.addr,!1,Y$),P6(Z,W)}}function R5(J,Q){let Z=this.cache,W=Q.elements;if(W===void 0){if(z6(Z,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),P6(Z,Q)}else{if(z6(Z,W))return;X$.set(W),J.uniformMatrix4fv(this.addr,!1,X$),P6(Z,W)}}function M5(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1i(this.addr,Q),Z[0]=Q}function L5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(z6(Z,Q))return;J.uniform2iv(this.addr,Q),P6(Z,Q)}}function V5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(z6(Z,Q))return;J.uniform3iv(this.addr,Q),P6(Z,Q)}}function k5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(z6(Z,Q))return;J.uniform4iv(this.addr,Q),P6(Z,Q)}}function B5(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1ui(this.addr,Q),Z[0]=Q}function _5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(z6(Z,Q))return;J.uniform2uiv(this.addr,Q),P6(Z,Q)}}function C5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(z6(Z,Q))return;J.uniform3uiv(this.addr,Q),P6(Z,Q)}}function z5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(z6(Z,Q))return;J.uniform4uiv(this.addr,Q),P6(Z,Q)}}function P5(J,Q,Z){let W=this.cache,H=Z.allocateTextureUnit();if(W[0]!==H)J.uniform1i(this.addr,H),W[0]=H;let $;if(this.type===J.SAMPLER_2D_SHADOW)H$.compareFunction=KZ,$=H$;else $=B$;Z.setTexture2D(Q||$,H)}function I5(J,Q,Z){let W=this.cache,H=Z.allocateTextureUnit();if(W[0]!==H)J.uniform1i(this.addr,H),W[0]=H;Z.setTexture3D(Q||C$,H)}function w5(J,Q,Z){let W=this.cache,H=Z.allocateTextureUnit();if(W[0]!==H)J.uniform1i(this.addr,H),W[0]=H;Z.setTextureCube(Q||z$,H)}function T5(J,Q,Z){let W=this.cache,H=Z.allocateTextureUnit();if(W[0]!==H)J.uniform1i(this.addr,H),W[0]=H;Z.setTexture2DArray(Q||_$,H)}function A5(J){switch(J){case 5126:return E5;case 35664:return N5;case 35665:return q5;case 35666:return D5;case 35674:return O5;case 35675:return F5;case 35676:return R5;case 5124:case 35670:return M5;case 35667:case 35671:return L5;case 35668:case 35672:return V5;case 35669:case 35673:return k5;case 5125:return B5;case 36294:return _5;case 36295:return C5;case 36296:return z5;case 35678:case 36198:case 36298:case 36306:case 35682:return P5;case 35679:case 36299:case 36307:return I5;case 35680:case 36300:case 36308:case 36293:return w5;case 36289:case 36303:case 36311:case 36292:return T5}}function S5(J,Q){J.uniform1fv(this.addr,Q)}function j5(J,Q){let Z=L8(Q,this.size,2);J.uniform2fv(this.addr,Z)}function v5(J,Q){let Z=L8(Q,this.size,3);J.uniform3fv(this.addr,Z)}function f5(J,Q){let Z=L8(Q,this.size,4);J.uniform4fv(this.addr,Z)}function y5(J,Q){let Z=L8(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,Z)}function h5(J,Q){let Z=L8(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,Z)}function x5(J,Q){let Z=L8(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,Z)}function b5(J,Q){J.uniform1iv(this.addr,Q)}function g5(J,Q){J.uniform2iv(this.addr,Q)}function p5(J,Q){J.uniform3iv(this.addr,Q)}function l5(J,Q){J.uniform4iv(this.addr,Q)}function d5(J,Q){J.uniform1uiv(this.addr,Q)}function u5(J,Q){J.uniform2uiv(this.addr,Q)}function m5(J,Q){J.uniform3uiv(this.addr,Q)}function c5(J,Q){J.uniform4uiv(this.addr,Q)}function n5(J,Q,Z){let W=this.cache,H=Q.length,$=CJ(Z,H);if(!z6(W,$))J.uniform1iv(this.addr,$),P6(W,$);for(let K=0;K!==H;++K)Z.setTexture2D(Q[K]||B$,$[K])}function s5(J,Q,Z){let W=this.cache,H=Q.length,$=CJ(Z,H);if(!z6(W,$))J.uniform1iv(this.addr,$),P6(W,$);for(let K=0;K!==H;++K)Z.setTexture3D(Q[K]||C$,$[K])}function o5(J,Q,Z){let W=this.cache,H=Q.length,$=CJ(Z,H);if(!z6(W,$))J.uniform1iv(this.addr,$),P6(W,$);for(let K=0;K!==H;++K)Z.setTextureCube(Q[K]||z$,$[K])}function i5(J,Q,Z){let W=this.cache,H=Q.length,$=CJ(Z,H);if(!z6(W,$))J.uniform1iv(this.addr,$),P6(W,$);for(let K=0;K!==H;++K)Z.setTexture2DArray(Q[K]||_$,$[K])}function a5(J){switch(J){case 5126:return S5;case 35664:return j5;case 35665:return v5;case 35666:return f5;case 35674:return y5;case 35675:return h5;case 35676:return x5;case 5124:case 35670:return b5;case 35667:case 35671:return g5;case 35668:case 35672:return p5;case 35669:case 35673:return l5;case 5125:return d5;case 36294:return u5;case 36295:return m5;case 36296:return c5;case 35678:case 36198:case 36298:case 36306:case 35682:return n5;case 35679:case 36299:case 36307:return s5;case 35680:case 36300:case 36308:case 36293:return o5;case 36289:case 36303:case 36311:case 36292:return i5}}class P${constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.setValue=A5(Q.type)}}class I${constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=a5(Q.type)}}class w${constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,Z){let W=this.seq;for(let H=0,$=W.length;H!==$;++H){let K=W[H];K.setValue(J,Q[K.id],Z)}}}var nZ=/(\w+)(\])?(\[|\.)?/g;function G$(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function r5(J,Q,Z){let W=J.name,H=W.length;nZ.lastIndex=0;while(!0){let $=nZ.exec(W),K=nZ.lastIndex,X=$[1],U=$[2]==="]",Y=$[3];if(U)X=X|0;if(Y===void 0||Y==="["&&K+2===H){G$(Z,Y===void 0?new P$(X,J,Q):new I$(X,J,Q));break}else{let N=Z.map[X];if(N===void 0)N=new w$(X),G$(Z,N);Z=N}}}class X1{constructor(J,Q){this.seq=[],this.map={};let Z=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let W=0;W<Z;++W){let H=J.getActiveUniform(Q,W),$=J.getUniformLocation(Q,H.name);r5(H,$,this)}}setValue(J,Q,Z,W){let H=this.map[Q];if(H!==void 0)H.setValue(J,Z,W)}setOptional(J,Q,Z){let W=Q[Z];if(W!==void 0)this.setValue(J,Z,W)}static upload(J,Q,Z,W){for(let H=0,$=Q.length;H!==$;++H){let K=Q[H],X=Z[K.id];if(X.needsUpdate!==!1)K.setValue(J,X.value,W)}}static seqWithValue(J,Q){let Z=[];for(let W=0,H=J.length;W!==H;++W){let $=J[W];if($.id in Q)Z.push($)}return Z}}function E$(J,Q,Z){let W=J.createShader(Q);return J.shaderSource(W,Z),J.compileShader(W),W}var t5=37297,e5=0;function JG(J,Q){let Z=J.split(`
`),W=[],H=Math.max(Q-6,0),$=Math.min(Q+6,Z.length);for(let K=H;K<$;K++){let X=K+1;W.push(`${X===Q?">":" "} ${X}: ${Z[K]}`)}return W.join(`
`)}var N$=new n0;function QG(J){e0._getMatrix(N$,e0.workingColorSpace,J);let Q=`mat3( ${N$.elements.map((Z)=>Z.toFixed(4))} )`;switch(e0.getTransfer(J)){case $Z:return[Q,"LinearTransferOETF"];case D6:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function q$(J,Q,Z){let W=J.getShaderParameter(Q,J.COMPILE_STATUS),$=(J.getShaderInfoLog(Q)||"").trim();if(W&&$==="")return"";let K=/ERROR: 0:(\d+)/.exec($);if(K){let X=parseInt(K[1]);return Z.toUpperCase()+`

`+$+`

`+JG(J.getShaderSource(Q),X)}else return $}function ZG(J,Q){let Z=QG(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${Z[1]}( vec4( value.rgb * ${Z[0]}, value.a ) );`,"}"].join(`
`)}function WG(J,Q){let Z;switch(Q){case DH:Z="Linear";break;case OH:Z="Reinhard";break;case FH:Z="Cineon";break;case RH:Z="ACESFilmic";break;case LH:Z="AgX";break;case VH:Z="Neutral";break;case MH:Z="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),Z="Linear"}return"vec3 "+J+"( vec3 color ) { return "+Z+"ToneMapping( color ); }"}var _J=new h;function HG(){e0.getLuminanceCoefficients(_J);let J=_J.x.toFixed(4),Q=_J.y.toFixed(4),Z=_J.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${Z} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function $G(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(K1).join(`
`)}function KG(J){let Q=[];for(let Z in J){let W=J[Z];if(W===!1)continue;Q.push("#define "+Z+" "+W)}return Q.join(`
`)}function XG(J,Q){let Z={},W=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let H=0;H<W;H++){let $=J.getActiveAttrib(Q,H),K=$.name,X=1;if($.type===J.FLOAT_MAT2)X=2;if($.type===J.FLOAT_MAT3)X=3;if($.type===J.FLOAT_MAT4)X=4;Z[K]={type:$.type,location:J.getAttribLocation(Q,K),locationSize:X}}return Z}function K1(J){return J!==""}function D$(J,Q){let Z=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Z).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function O$(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var YG=/^[ \t]*#include +<([\w\d./]+)>/gm;function oZ(J){return J.replace(YG,GG)}var UG=new Map;function GG(J,Q){let Z=s0[Q];if(Z===void 0){let W=UG.get(Q);if(W!==void 0)Z=s0[W],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,W);else throw Error("Can not resolve #include <"+Q+">")}return oZ(Z)}var EG=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function F$(J){return J.replace(EG,NG)}function NG(J,Q,Z,W){let H="";for(let $=parseInt(Q);$<parseInt(Z);$++)H+=W.replace(/\[\s*i\s*\]/g,"[ "+$+" ]").replace(/UNROLLED_LOOP_INDEX/g,$);return H}function R$(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}function qG(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===kQ)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===mW)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===R7)Q="SHADOWMAP_TYPE_VSM";return Q}function DG(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case Y8:case O9:Q="ENVMAP_TYPE_CUBE";break;case s8:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function OG(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case O9:Q="ENVMAP_MODE_REFRACTION";break}return Q}function FG(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case EH:Q="ENVMAP_BLENDING_MULTIPLY";break;case NH:Q="ENVMAP_BLENDING_MIX";break;case qH:Q="ENVMAP_BLENDING_ADD";break}return Q}function RG(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let Z=Math.log2(Q)-2,W=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,Z),112)),texelHeight:W,maxMip:Z}}function MG(J,Q,Z,W){let H=J.getContext(),$=Z.defines,K=Z.vertexShader,X=Z.fragmentShader,U=qG(Z),Y=DG(Z),G=OG(Z),N=FG(Z),E=RG(Z),q=$G(Z),V=KG($),R=H.createProgram(),O,D,P=Z.glslVersion?"#version "+Z.glslVersion+`
`:"";if(Z.isRawShaderMaterial){if(O=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,V].filter(K1).join(`
`),O.length>0)O+=`
`;if(D=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,V].filter(K1).join(`
`),D.length>0)D+=`
`}else O=[R$(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,V,Z.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Z.batching?"#define USE_BATCHING":"",Z.batchingColor?"#define USE_BATCHING_COLOR":"",Z.instancing?"#define USE_INSTANCING":"",Z.instancingColor?"#define USE_INSTANCING_COLOR":"",Z.instancingMorph?"#define USE_INSTANCING_MORPH":"",Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.map?"#define USE_MAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+G:"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.displacementMap?"#define USE_DISPLACEMENTMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.mapUv?"#define MAP_UV "+Z.mapUv:"",Z.alphaMapUv?"#define ALPHAMAP_UV "+Z.alphaMapUv:"",Z.lightMapUv?"#define LIGHTMAP_UV "+Z.lightMapUv:"",Z.aoMapUv?"#define AOMAP_UV "+Z.aoMapUv:"",Z.emissiveMapUv?"#define EMISSIVEMAP_UV "+Z.emissiveMapUv:"",Z.bumpMapUv?"#define BUMPMAP_UV "+Z.bumpMapUv:"",Z.normalMapUv?"#define NORMALMAP_UV "+Z.normalMapUv:"",Z.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Z.displacementMapUv:"",Z.metalnessMapUv?"#define METALNESSMAP_UV "+Z.metalnessMapUv:"",Z.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Z.roughnessMapUv:"",Z.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Z.anisotropyMapUv:"",Z.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Z.clearcoatMapUv:"",Z.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Z.clearcoatNormalMapUv:"",Z.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Z.clearcoatRoughnessMapUv:"",Z.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Z.iridescenceMapUv:"",Z.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Z.iridescenceThicknessMapUv:"",Z.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Z.sheenColorMapUv:"",Z.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Z.sheenRoughnessMapUv:"",Z.specularMapUv?"#define SPECULARMAP_UV "+Z.specularMapUv:"",Z.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Z.specularColorMapUv:"",Z.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Z.specularIntensityMapUv:"",Z.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Z.transmissionMapUv:"",Z.thicknessMapUv?"#define THICKNESSMAP_UV "+Z.thicknessMapUv:"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.flatShading?"#define FLAT_SHADED":"",Z.skinning?"#define USE_SKINNING":"",Z.morphTargets?"#define USE_MORPHTARGETS":"",Z.morphNormals&&Z.flatShading===!1?"#define USE_MORPHNORMALS":"",Z.morphColors?"#define USE_MORPHCOLORS":"",Z.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Z.morphTextureStride:"",Z.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Z.morphTargetsCount:"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+U:"",Z.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(K1).join(`
`),D=[R$(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,V,Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Z.map?"#define USE_MAP":"",Z.matcap?"#define USE_MATCAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+Y:"",Z.envMap?"#define "+G:"",Z.envMap?"#define "+N:"",E?"#define CUBEUV_TEXEL_WIDTH "+E.texelWidth:"",E?"#define CUBEUV_TEXEL_HEIGHT "+E.texelHeight:"",E?"#define CUBEUV_MAX_MIP "+E.maxMip+".0":"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoat?"#define USE_CLEARCOAT":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.dispersion?"#define USE_DISPERSION":"",Z.iridescence?"#define USE_IRIDESCENCE":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaTest?"#define USE_ALPHATEST":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.sheen?"#define USE_SHEEN":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors||Z.instancingColor||Z.batchingColor?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.gradientMap?"#define USE_GRADIENTMAP":"",Z.flatShading?"#define FLAT_SHADED":"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+U:"",Z.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Z.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Z.toneMapping!==j7?"#define TONE_MAPPING":"",Z.toneMapping!==j7?s0.tonemapping_pars_fragment:"",Z.toneMapping!==j7?WG("toneMapping",Z.toneMapping):"",Z.dithering?"#define DITHERING":"",Z.opaque?"#define OPAQUE":"",s0.colorspace_pars_fragment,ZG("linearToOutputTexel",Z.outputColorSpace),HG(),Z.useDepthPacking?"#define DEPTH_PACKING "+Z.depthPacking:"",`
`].filter(K1).join(`
`);if(K=oZ(K),K=D$(K,Z),K=O$(K,Z),X=oZ(X),X=D$(X,Z),X=O$(X,Z),K=F$(K),X=F$(X),Z.isRawShaderMaterial!==!0)P=`#version 300 es
`,O=[q,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+O,D=["#define varying in",Z.glslVersion===XZ?"":"layout(location = 0) out highp vec4 pc_fragColor;",Z.glslVersion===XZ?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D;let B=P+O+K,C=P+D+X,A=E$(H,H.VERTEX_SHADER,B),T=E$(H,H.FRAGMENT_SHADER,C);if(H.attachShader(R,A),H.attachShader(R,T),Z.index0AttributeName!==void 0)H.bindAttribLocation(R,0,Z.index0AttributeName);else if(Z.morphTargets===!0)H.bindAttribLocation(R,0,"position");H.linkProgram(R);function w(I){if(J.debug.checkShaderErrors){let v=H.getProgramInfoLog(R)||"",b=H.getShaderInfoLog(A)||"",f=H.getShaderInfoLog(T)||"",s=v.trim(),n=b.trim(),Z0=f.trim(),t=!0,E0=!0;if(H.getProgramParameter(R,H.LINK_STATUS)===!1)if(t=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(H,R,A,T);else{let O0=q$(H,A,"vertex"),w0=q$(H,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+H.getError()+" - VALIDATE_STATUS "+H.getProgramParameter(R,H.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+s+`
`+O0+`
`+w0)}else if(s!=="")console.warn("THREE.WebGLProgram: Program Info Log:",s);else if(n===""||Z0==="")E0=!1;if(E0)I.diagnostics={runnable:t,programLog:s,vertexShader:{log:n,prefix:O},fragmentShader:{log:Z0,prefix:D}}}H.deleteShader(A),H.deleteShader(T),l=new X1(H,R),_=XG(H,R)}let l;this.getUniforms=function(){if(l===void 0)w(this);return l};let _;this.getAttributes=function(){if(_===void 0)w(this);return _};let L=Z.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(L===!1)L=H.getProgramParameter(R,t5);return L},this.destroy=function(){W.releaseStatesOfProgram(this),H.deleteProgram(R),this.program=void 0},this.type=Z.shaderType,this.name=Z.shaderName,this.id=e5++,this.cacheKey=Q,this.usedTimes=1,this.program=R,this.vertexShader=A,this.fragmentShader=T,this}var LG=0;class T${constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:Z}=J,W=this._getShaderStage(Q),H=this._getShaderStage(Z),$=this._getShaderCacheForMaterial(J);if($.has(W)===!1)$.add(W),W.usedTimes++;if($.has(H)===!1)$.add(H),H.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let Z of Q)if(Z.usedTimes--,Z.usedTimes===0)this.shaderCache.delete(Z.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,Z=Q.get(J);if(Z===void 0)Z=new Set,Q.set(J,Z);return Z}_getShaderStage(J){let Q=this.shaderCache,Z=Q.get(J);if(Z===void 0)Z=new A$(J),Q.set(J,Z);return Z}}class A${constructor(J){this.id=LG++,this.code=J,this.usedTimes=0}}function VG(J,Q,Z,W,H,$,K){let X=new HJ,U=new T$,Y=new Set,G=[],N=H.logarithmicDepthBuffer,E=H.vertexTextures,q=H.precision,V={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(_){if(Y.add(_),_===0)return"uv";return`uv${_}`}function O(_,L,I,v,b){let f=v.fog,s=b.geometry,n=_.isMeshStandardMaterial?v.environment:null,Z0=(_.isMeshStandardMaterial?Z:Q).get(_.envMap||n),t=!!Z0&&Z0.mapping===s8?Z0.image.height:null,E0=V[_.type];if(_.precision!==null){if(q=H.getMaxPrecision(_.precision),q!==_.precision)console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead.")}let O0=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,w0=O0!==void 0?O0.length:0,c0=0;if(s.morphAttributes.position!==void 0)c0=1;if(s.morphAttributes.normal!==void 0)c0=2;if(s.morphAttributes.color!==void 0)c0=3;let q6,J0,d,r;if(E0){let K6=V7[E0];q6=K6.vertexShader,J0=K6.fragmentShader}else q6=_.vertexShader,J0=_.fragmentShader,U.update(_),d=U.getVertexShaderID(_),r=U.getFragmentShaderID(_);let c=J.getRenderTarget(),Q0=J.state.buffers.depth.getReversed(),W0=b.isInstancedMesh===!0,Y0=b.isBatchedMesh===!0,g0=!!_.map,z=!!_.matcap,d0=!!Z0,A0=!!_.aoMap,h0=!!_.lightMap,z0=!!_.bumpMap,Z6=!!_.normalMap,T0=!!_.displacementMap,v0=!!_.emissiveMap,B6=!!_.metalnessMap,S=!!_.roughnessMap,x=_.anisotropy>0,M=_.clearcoat>0,F=_.dispersion>0,y=_.iridescence>0,a=_.sheen>0,u=_.transmission>0,m=x&&!!_.anisotropyMap,U0=M&&!!_.clearcoatMap,H0=M&&!!_.clearcoatNormalMap,k0=M&&!!_.clearcoatRoughnessMap,b0=y&&!!_.iridescenceMap,$0=y&&!!_.iridescenceThicknessMap,F0=a&&!!_.sheenColorMap,S0=a&&!!_.sheenRoughnessMap,j0=!!_.specularMap,L0=!!_.specularColorMap,o0=!!_.specularIntensityMap,j=u&&!!_.transmissionMap,R0=u&&!!_.thicknessMap,N0=!!_.gradientMap,_0=!!_.alphaMap,K0=_.alphaTest>0,e=!!_.alphaHash,I0=!!_.extensions,m0=j7;if(_.toneMapped){if(c===null||c.isXRRenderTarget===!0)m0=J.toneMapping}let G6={shaderID:E0,shaderType:_.type,shaderName:_.name,vertexShader:q6,fragmentShader:J0,defines:_.defines,customVertexShaderID:d,customFragmentShaderID:r,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:Y0,batchingColor:Y0&&b._colorsTexture!==null,instancing:W0,instancingColor:W0&&b.instanceColor!==null,instancingMorph:W0&&b.morphTexture!==null,supportsVertexTextures:E,outputColorSpace:c===null?J.outputColorSpace:c.isXRRenderTarget===!0?c.texture.colorSpace:t8,alphaToCoverage:!!_.alphaToCoverage,map:g0,matcap:z,envMap:d0,envMapMode:d0&&Z0.mapping,envMapCubeUVHeight:t,aoMap:A0,lightMap:h0,bumpMap:z0,normalMap:Z6,displacementMap:E&&T0,emissiveMap:v0,normalMapObjectSpace:Z6&&_.normalMapType===yH,normalMapTangentSpace:Z6&&_.normalMapType===fH,metalnessMap:B6,roughnessMap:S,anisotropy:x,anisotropyMap:m,clearcoat:M,clearcoatMap:U0,clearcoatNormalMap:H0,clearcoatRoughnessMap:k0,dispersion:F,iridescence:y,iridescenceMap:b0,iridescenceThicknessMap:$0,sheen:a,sheenColorMap:F0,sheenRoughnessMap:S0,specularMap:j0,specularColorMap:L0,specularIntensityMap:o0,transmission:u,transmissionMap:j,thicknessMap:R0,gradientMap:N0,opaque:_.transparent===!1&&_.blending===c8&&_.alphaToCoverage===!1,alphaMap:_0,alphaTest:K0,alphaHash:e,combine:_.combine,mapUv:g0&&R(_.map.channel),aoMapUv:A0&&R(_.aoMap.channel),lightMapUv:h0&&R(_.lightMap.channel),bumpMapUv:z0&&R(_.bumpMap.channel),normalMapUv:Z6&&R(_.normalMap.channel),displacementMapUv:T0&&R(_.displacementMap.channel),emissiveMapUv:v0&&R(_.emissiveMap.channel),metalnessMapUv:B6&&R(_.metalnessMap.channel),roughnessMapUv:S&&R(_.roughnessMap.channel),anisotropyMapUv:m&&R(_.anisotropyMap.channel),clearcoatMapUv:U0&&R(_.clearcoatMap.channel),clearcoatNormalMapUv:H0&&R(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k0&&R(_.clearcoatRoughnessMap.channel),iridescenceMapUv:b0&&R(_.iridescenceMap.channel),iridescenceThicknessMapUv:$0&&R(_.iridescenceThicknessMap.channel),sheenColorMapUv:F0&&R(_.sheenColorMap.channel),sheenRoughnessMapUv:S0&&R(_.sheenRoughnessMap.channel),specularMapUv:j0&&R(_.specularMap.channel),specularColorMapUv:L0&&R(_.specularColorMap.channel),specularIntensityMapUv:o0&&R(_.specularIntensityMap.channel),transmissionMapUv:j&&R(_.transmissionMap.channel),thicknessMapUv:R0&&R(_.thicknessMap.channel),alphaMapUv:_0&&R(_.alphaMap.channel),vertexTangents:!!s.attributes.tangent&&(Z6||x),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!s.attributes.color&&s.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!s.attributes.uv&&(g0||_0),fog:!!f,useFog:_.fog===!0,fogExp2:!!f&&f.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:Q0,skinning:b.isSkinnedMesh===!0,morphTargets:s.morphAttributes.position!==void 0,morphNormals:s.morphAttributes.normal!==void 0,morphColors:s.morphAttributes.color!==void 0,morphTargetsCount:w0,morphTextureStride:c0,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:_.dithering,shadowMapEnabled:J.shadowMap.enabled&&I.length>0,shadowMapType:J.shadowMap.type,toneMapping:m0,decodeVideoTexture:g0&&_.map.isVideoTexture===!0&&e0.getTransfer(_.map.colorSpace)===D6,decodeVideoTextureEmissive:v0&&_.emissiveMap.isVideoTexture===!0&&e0.getTransfer(_.emissiveMap.colorSpace)===D6,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===M7,flipSided:_.side===p6,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:I0&&_.extensions.clipCullDistance===!0&&W.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(I0&&_.extensions.multiDraw===!0||Y0)&&W.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:W.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return G6.vertexUv1s=Y.has(1),G6.vertexUv2s=Y.has(2),G6.vertexUv3s=Y.has(3),Y.clear(),G6}function D(_){let L=[];if(_.shaderID)L.push(_.shaderID);else L.push(_.customVertexShaderID),L.push(_.customFragmentShaderID);if(_.defines!==void 0)for(let I in _.defines)L.push(I),L.push(_.defines[I]);if(_.isRawShaderMaterial===!1)P(L,_),B(L,_),L.push(J.outputColorSpace);return L.push(_.customProgramCacheKey),L.join()}function P(_,L){_.push(L.precision),_.push(L.outputColorSpace),_.push(L.envMapMode),_.push(L.envMapCubeUVHeight),_.push(L.mapUv),_.push(L.alphaMapUv),_.push(L.lightMapUv),_.push(L.aoMapUv),_.push(L.bumpMapUv),_.push(L.normalMapUv),_.push(L.displacementMapUv),_.push(L.emissiveMapUv),_.push(L.metalnessMapUv),_.push(L.roughnessMapUv),_.push(L.anisotropyMapUv),_.push(L.clearcoatMapUv),_.push(L.clearcoatNormalMapUv),_.push(L.clearcoatRoughnessMapUv),_.push(L.iridescenceMapUv),_.push(L.iridescenceThicknessMapUv),_.push(L.sheenColorMapUv),_.push(L.sheenRoughnessMapUv),_.push(L.specularMapUv),_.push(L.specularColorMapUv),_.push(L.specularIntensityMapUv),_.push(L.transmissionMapUv),_.push(L.thicknessMapUv),_.push(L.combine),_.push(L.fogExp2),_.push(L.sizeAttenuation),_.push(L.morphTargetsCount),_.push(L.morphAttributeCount),_.push(L.numDirLights),_.push(L.numPointLights),_.push(L.numSpotLights),_.push(L.numSpotLightMaps),_.push(L.numHemiLights),_.push(L.numRectAreaLights),_.push(L.numDirLightShadows),_.push(L.numPointLightShadows),_.push(L.numSpotLightShadows),_.push(L.numSpotLightShadowsWithMaps),_.push(L.numLightProbes),_.push(L.shadowMapType),_.push(L.toneMapping),_.push(L.numClippingPlanes),_.push(L.numClipIntersection),_.push(L.depthPacking)}function B(_,L){if(X.disableAll(),L.supportsVertexTextures)X.enable(0);if(L.instancing)X.enable(1);if(L.instancingColor)X.enable(2);if(L.instancingMorph)X.enable(3);if(L.matcap)X.enable(4);if(L.envMap)X.enable(5);if(L.normalMapObjectSpace)X.enable(6);if(L.normalMapTangentSpace)X.enable(7);if(L.clearcoat)X.enable(8);if(L.iridescence)X.enable(9);if(L.alphaTest)X.enable(10);if(L.vertexColors)X.enable(11);if(L.vertexAlphas)X.enable(12);if(L.vertexUv1s)X.enable(13);if(L.vertexUv2s)X.enable(14);if(L.vertexUv3s)X.enable(15);if(L.vertexTangents)X.enable(16);if(L.anisotropy)X.enable(17);if(L.alphaHash)X.enable(18);if(L.batching)X.enable(19);if(L.dispersion)X.enable(20);if(L.batchingColor)X.enable(21);if(L.gradientMap)X.enable(22);if(_.push(X.mask),X.disableAll(),L.fog)X.enable(0);if(L.useFog)X.enable(1);if(L.flatShading)X.enable(2);if(L.logarithmicDepthBuffer)X.enable(3);if(L.reversedDepthBuffer)X.enable(4);if(L.skinning)X.enable(5);if(L.morphTargets)X.enable(6);if(L.morphNormals)X.enable(7);if(L.morphColors)X.enable(8);if(L.premultipliedAlpha)X.enable(9);if(L.shadowMapEnabled)X.enable(10);if(L.doubleSided)X.enable(11);if(L.flipSided)X.enable(12);if(L.useDepthPacking)X.enable(13);if(L.dithering)X.enable(14);if(L.transmission)X.enable(15);if(L.sheen)X.enable(16);if(L.opaque)X.enable(17);if(L.pointsUvs)X.enable(18);if(L.decodeVideoTexture)X.enable(19);if(L.decodeVideoTextureEmissive)X.enable(20);if(L.alphaToCoverage)X.enable(21);_.push(X.mask)}function C(_){let L=V[_.type],I;if(L){let v=V7[L];I=sH.clone(v.uniforms)}else I=_.uniforms;return I}function A(_,L){let I;for(let v=0,b=G.length;v<b;v++){let f=G[v];if(f.cacheKey===L){I=f,++I.usedTimes;break}}if(I===void 0)I=new MG(J,L,_,$),G.push(I);return I}function T(_){if(--_.usedTimes===0){let L=G.indexOf(_);G[L]=G[G.length-1],G.pop(),_.destroy()}}function w(_){U.remove(_)}function l(){U.dispose()}return{getParameters:O,getProgramCacheKey:D,getUniforms:C,acquireProgram:A,releaseProgram:T,releaseShaderCache:w,programs:G,dispose:l}}function kG(){let J=new WeakMap;function Q(K){return J.has(K)}function Z(K){let X=J.get(K);if(X===void 0)X={},J.set(K,X);return X}function W(K){J.delete(K)}function H(K,X,U){J.get(K)[X]=U}function $(){J=new WeakMap}return{has:Q,get:Z,remove:W,update:H,dispose:$}}function BG(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function M$(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function L$(){let J=[],Q=0,Z=[],W=[],H=[];function $(){Q=0,Z.length=0,W.length=0,H.length=0}function K(N,E,q,V,R,O){let D=J[Q];if(D===void 0)D={id:N.id,object:N,geometry:E,material:q,groupOrder:V,renderOrder:N.renderOrder,z:R,group:O},J[Q]=D;else D.id=N.id,D.object=N,D.geometry=E,D.material=q,D.groupOrder=V,D.renderOrder=N.renderOrder,D.z=R,D.group=O;return Q++,D}function X(N,E,q,V,R,O){let D=K(N,E,q,V,R,O);if(q.transmission>0)W.push(D);else if(q.transparent===!0)H.push(D);else Z.push(D)}function U(N,E,q,V,R,O){let D=K(N,E,q,V,R,O);if(q.transmission>0)W.unshift(D);else if(q.transparent===!0)H.unshift(D);else Z.unshift(D)}function Y(N,E){if(Z.length>1)Z.sort(N||BG);if(W.length>1)W.sort(E||M$);if(H.length>1)H.sort(E||M$)}function G(){for(let N=Q,E=J.length;N<E;N++){let q=J[N];if(q.id===null)break;q.id=null,q.object=null,q.geometry=null,q.material=null,q.group=null}}return{opaque:Z,transmissive:W,transparent:H,init:$,push:X,unshift:U,finish:G,sort:Y}}function _G(){let J=new WeakMap;function Q(W,H){let $=J.get(W),K;if($===void 0)K=new L$,J.set(W,[K]);else if(H>=$.length)K=new L$,$.push(K);else K=$[H];return K}function Z(){J=new WeakMap}return{get:Q,dispose:Z}}function CG(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"DirectionalLight":Z={direction:new h,color:new i0};break;case"SpotLight":Z={position:new h,direction:new h,color:new i0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Z={position:new h,color:new i0,distance:0,decay:0};break;case"HemisphereLight":Z={direction:new h,skyColor:new i0,groundColor:new i0};break;case"RectAreaLight":Z={color:new i0,position:new h,halfWidth:new h,halfHeight:new h};break}return J[Q.id]=Z,Z}}}function zG(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"DirectionalLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new y0};break;case"SpotLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new y0};break;case"PointLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new y0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=Z,Z}}}var PG=0;function IG(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function wG(J){let Q=new CG,Z=zG(),W={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let Y=0;Y<9;Y++)W.probe.push(new h);let H=new h,$=new Y6,K=new Y6;function X(Y){let G=0,N=0,E=0;for(let _=0;_<9;_++)W.probe[_].set(0,0,0);let q=0,V=0,R=0,O=0,D=0,P=0,B=0,C=0,A=0,T=0,w=0;Y.sort(IG);for(let _=0,L=Y.length;_<L;_++){let I=Y[_],v=I.color,b=I.intensity,f=I.distance,s=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)G+=v.r*b,N+=v.g*b,E+=v.b*b;else if(I.isLightProbe){for(let n=0;n<9;n++)W.probe[n].addScaledVector(I.sh.coefficients[n],b);w++}else if(I.isDirectionalLight){let n=Q.get(I);if(n.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z0=I.shadow,t=Z.get(I);t.shadowIntensity=Z0.intensity,t.shadowBias=Z0.bias,t.shadowNormalBias=Z0.normalBias,t.shadowRadius=Z0.radius,t.shadowMapSize=Z0.mapSize,W.directionalShadow[q]=t,W.directionalShadowMap[q]=s,W.directionalShadowMatrix[q]=I.shadow.matrix,P++}W.directional[q]=n,q++}else if(I.isSpotLight){let n=Q.get(I);n.position.setFromMatrixPosition(I.matrixWorld),n.color.copy(v).multiplyScalar(b),n.distance=f,n.coneCos=Math.cos(I.angle),n.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),n.decay=I.decay,W.spot[R]=n;let Z0=I.shadow;if(I.map){if(W.spotLightMap[A]=I.map,A++,Z0.updateMatrices(I),I.castShadow)T++}if(W.spotLightMatrix[R]=Z0.matrix,I.castShadow){let t=Z.get(I);t.shadowIntensity=Z0.intensity,t.shadowBias=Z0.bias,t.shadowNormalBias=Z0.normalBias,t.shadowRadius=Z0.radius,t.shadowMapSize=Z0.mapSize,W.spotShadow[R]=t,W.spotShadowMap[R]=s,C++}R++}else if(I.isRectAreaLight){let n=Q.get(I);n.color.copy(v).multiplyScalar(b),n.halfWidth.set(I.width*0.5,0,0),n.halfHeight.set(0,I.height*0.5,0),W.rectArea[O]=n,O++}else if(I.isPointLight){let n=Q.get(I);if(n.color.copy(I.color).multiplyScalar(I.intensity),n.distance=I.distance,n.decay=I.decay,I.castShadow){let Z0=I.shadow,t=Z.get(I);t.shadowIntensity=Z0.intensity,t.shadowBias=Z0.bias,t.shadowNormalBias=Z0.normalBias,t.shadowRadius=Z0.radius,t.shadowMapSize=Z0.mapSize,t.shadowCameraNear=Z0.camera.near,t.shadowCameraFar=Z0.camera.far,W.pointShadow[V]=t,W.pointShadowMap[V]=s,W.pointShadowMatrix[V]=I.shadow.matrix,B++}W.point[V]=n,V++}else if(I.isHemisphereLight){let n=Q.get(I);n.skyColor.copy(I.color).multiplyScalar(b),n.groundColor.copy(I.groundColor).multiplyScalar(b),W.hemi[D]=n,D++}}if(O>0)if(J.has("OES_texture_float_linear")===!0)W.rectAreaLTC1=D0.LTC_FLOAT_1,W.rectAreaLTC2=D0.LTC_FLOAT_2;else W.rectAreaLTC1=D0.LTC_HALF_1,W.rectAreaLTC2=D0.LTC_HALF_2;W.ambient[0]=G,W.ambient[1]=N,W.ambient[2]=E;let l=W.hash;if(l.directionalLength!==q||l.pointLength!==V||l.spotLength!==R||l.rectAreaLength!==O||l.hemiLength!==D||l.numDirectionalShadows!==P||l.numPointShadows!==B||l.numSpotShadows!==C||l.numSpotMaps!==A||l.numLightProbes!==w)W.directional.length=q,W.spot.length=R,W.rectArea.length=O,W.point.length=V,W.hemi.length=D,W.directionalShadow.length=P,W.directionalShadowMap.length=P,W.pointShadow.length=B,W.pointShadowMap.length=B,W.spotShadow.length=C,W.spotShadowMap.length=C,W.directionalShadowMatrix.length=P,W.pointShadowMatrix.length=B,W.spotLightMatrix.length=C+A-T,W.spotLightMap.length=A,W.numSpotLightShadowsWithMaps=T,W.numLightProbes=w,l.directionalLength=q,l.pointLength=V,l.spotLength=R,l.rectAreaLength=O,l.hemiLength=D,l.numDirectionalShadows=P,l.numPointShadows=B,l.numSpotShadows=C,l.numSpotMaps=A,l.numLightProbes=w,W.version=PG++}function U(Y,G){let N=0,E=0,q=0,V=0,R=0,O=G.matrixWorldInverse;for(let D=0,P=Y.length;D<P;D++){let B=Y[D];if(B.isDirectionalLight){let C=W.directional[N];C.direction.setFromMatrixPosition(B.matrixWorld),H.setFromMatrixPosition(B.target.matrixWorld),C.direction.sub(H),C.direction.transformDirection(O),N++}else if(B.isSpotLight){let C=W.spot[q];C.position.setFromMatrixPosition(B.matrixWorld),C.position.applyMatrix4(O),C.direction.setFromMatrixPosition(B.matrixWorld),H.setFromMatrixPosition(B.target.matrixWorld),C.direction.sub(H),C.direction.transformDirection(O),q++}else if(B.isRectAreaLight){let C=W.rectArea[V];C.position.setFromMatrixPosition(B.matrixWorld),C.position.applyMatrix4(O),K.identity(),$.copy(B.matrixWorld),$.premultiply(O),K.extractRotation($),C.halfWidth.set(B.width*0.5,0,0),C.halfHeight.set(0,B.height*0.5,0),C.halfWidth.applyMatrix4(K),C.halfHeight.applyMatrix4(K),V++}else if(B.isPointLight){let C=W.point[E];C.position.setFromMatrixPosition(B.matrixWorld),C.position.applyMatrix4(O),E++}else if(B.isHemisphereLight){let C=W.hemi[R];C.direction.setFromMatrixPosition(B.matrixWorld),C.direction.transformDirection(O),R++}}}return{setup:X,setupView:U,state:W}}function V$(J){let Q=new wG(J),Z=[],W=[];function H(G){Y.camera=G,Z.length=0,W.length=0}function $(G){Z.push(G)}function K(G){W.push(G)}function X(){Q.setup(Z)}function U(G){Q.setupView(Z,G)}let Y={lightsArray:Z,shadowsArray:W,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:H,state:Y,setupLights:X,setupLightsView:U,pushLight:$,pushShadow:K}}function TG(J){let Q=new WeakMap;function Z(H,$=0){let K=Q.get(H),X;if(K===void 0)X=new V$(J),Q.set(H,[X]);else if($>=K.length)X=new V$(J),K.push(X);else X=K[$];return X}function W(){Q=new WeakMap}return{get:Z,dispose:W}}var AG=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SG=`uniform sampler2D shadow_pass;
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
}`;function jG(J,Q,Z){let W=new W1,H=new y0,$=new y0,K=new L6,X=new PZ({depthPacking:vH}),U=new IZ,Y={},G=Z.maxTextureSize,N={[K8]:p6,[p6]:K8,[M7]:M7},E=new H7({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new y0},radius:{value:4}},vertexShader:AG,fragmentShader:SG}),q=E.clone();q.defines.HORIZONTAL_PASS=1;let V=new r6;V.setAttribute("position",new g6(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new y6(V,E),O=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kQ;let D=this.type;this.render=function(T,w,l){if(O.enabled===!1)return;if(O.autoUpdate===!1&&O.needsUpdate===!1)return;if(T.length===0)return;let _=J.getRenderTarget(),L=J.getActiveCubeFace(),I=J.getActiveMipmapLevel(),v=J.state;if(v.setBlending(a7),v.buffers.depth.getReversed()===!0)v.buffers.color.setClear(0,0,0,0);else v.buffers.color.setClear(1,1,1,1);v.buffers.depth.setTest(!0),v.setScissorTest(!1);let b=D!==R7&&this.type===R7,f=D===R7&&this.type!==R7;for(let s=0,n=T.length;s<n;s++){let Z0=T[s],t=Z0.shadow;if(t===void 0){console.warn("THREE.WebGLShadowMap:",Z0,"has no shadow.");continue}if(t.autoUpdate===!1&&t.needsUpdate===!1)continue;H.copy(t.mapSize);let E0=t.getFrameExtents();if(H.multiply(E0),$.copy(t.mapSize),H.x>G||H.y>G){if(H.x>G)$.x=Math.floor(G/E0.x),H.x=$.x*E0.x,t.mapSize.x=$.x;if(H.y>G)$.y=Math.floor(G/E0.y),H.y=$.y*E0.y,t.mapSize.y=$.y}if(t.map===null||b===!0||f===!0){let w0=this.type!==R7?{minFilter:U8,magFilter:U8}:{};if(t.map!==null)t.map.dispose();t.map=new v7(H.x,H.y,w0),t.map.texture.name=Z0.name+".shadowMap",t.camera.updateProjectionMatrix()}J.setRenderTarget(t.map),J.clear();let O0=t.getViewportCount();for(let w0=0;w0<O0;w0++){let c0=t.getViewport(w0);K.set($.x*c0.x,$.y*c0.y,$.x*c0.z,$.y*c0.w),v.viewport(K),t.updateMatrices(Z0,w0),W=t.getFrustum(),C(w,l,t.camera,Z0,this.type)}if(t.isPointLightShadow!==!0&&this.type===R7)P(t,l);t.needsUpdate=!1}D=this.type,O.needsUpdate=!1,J.setRenderTarget(_,L,I)};function P(T,w){let l=Q.update(R);if(E.defines.VSM_SAMPLES!==T.blurSamples)E.defines.VSM_SAMPLES=T.blurSamples,q.defines.VSM_SAMPLES=T.blurSamples,E.needsUpdate=!0,q.needsUpdate=!0;if(T.mapPass===null)T.mapPass=new v7(H.x,H.y);E.uniforms.shadow_pass.value=T.map.texture,E.uniforms.resolution.value=T.mapSize,E.uniforms.radius.value=T.radius,J.setRenderTarget(T.mapPass),J.clear(),J.renderBufferDirect(w,null,l,E,R,null),q.uniforms.shadow_pass.value=T.mapPass.texture,q.uniforms.resolution.value=T.mapSize,q.uniforms.radius.value=T.radius,J.setRenderTarget(T.map),J.clear(),J.renderBufferDirect(w,null,l,q,R,null)}function B(T,w,l,_){let L=null,I=l.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)L=I;else if(L=l.isPointLight===!0?U:X,J.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let v=L.uuid,b=w.uuid,f=Y[v];if(f===void 0)f={},Y[v]=f;let s=f[b];if(s===void 0)s=L.clone(),f[b]=s,w.addEventListener("dispose",A);L=s}if(L.visible=w.visible,L.wireframe=w.wireframe,_===R7)L.side=w.shadowSide!==null?w.shadowSide:w.side;else L.side=w.shadowSide!==null?w.shadowSide:N[w.side];if(L.alphaMap=w.alphaMap,L.alphaTest=w.alphaToCoverage===!0?0.5:w.alphaTest,L.map=w.map,L.clipShadows=w.clipShadows,L.clippingPlanes=w.clippingPlanes,L.clipIntersection=w.clipIntersection,L.displacementMap=w.displacementMap,L.displacementScale=w.displacementScale,L.displacementBias=w.displacementBias,L.wireframeLinewidth=w.wireframeLinewidth,L.linewidth=w.linewidth,l.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let v=J.properties.get(L);v.light=l}return L}function C(T,w,l,_,L){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)){if((T.castShadow||T.receiveShadow&&L===R7)&&(!T.frustumCulled||W.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(l.matrixWorldInverse,T.matrixWorld);let b=Q.update(T),f=T.material;if(Array.isArray(f)){let s=b.groups;for(let n=0,Z0=s.length;n<Z0;n++){let t=s[n],E0=f[t.materialIndex];if(E0&&E0.visible){let O0=B(T,E0,_,L);T.onBeforeShadow(J,T,w,l,b,O0,t),J.renderBufferDirect(l,null,b,O0,T,t),T.onAfterShadow(J,T,w,l,b,O0,t)}}}else if(f.visible){let s=B(T,f,_,L);T.onBeforeShadow(J,T,w,l,b,s,null),J.renderBufferDirect(l,null,b,s,T,null),T.onAfterShadow(J,T,w,l,b,s,null)}}}let v=T.children;for(let b=0,f=v.length;b<f;b++)C(v[b],w,l,_,L)}function A(T){T.target.removeEventListener("dispose",A);for(let l in Y){let _=Y[l],L=T.target.uuid;if(L in _)_[L].dispose(),delete _[L]}}}var vG={[d1]:u1,[m1]:s1,[c1]:o1,[n8]:n1,[u1]:d1,[s1]:m1,[o1]:c1,[n1]:n8};function fG(J,Q){function Z(){let j=!1,R0=new L6,N0=null,_0=new L6(0,0,0,0);return{setMask:function(K0){if(N0!==K0&&!j)J.colorMask(K0,K0,K0,K0),N0=K0},setLocked:function(K0){j=K0},setClear:function(K0,e,I0,m0,G6){if(G6===!0)K0*=m0,e*=m0,I0*=m0;if(R0.set(K0,e,I0,m0),_0.equals(R0)===!1)J.clearColor(K0,e,I0,m0),_0.copy(R0)},reset:function(){j=!1,N0=null,_0.set(-1,0,0,0)}}}function W(){let j=!1,R0=!1,N0=null,_0=null,K0=null;return{setReversed:function(e){if(R0!==e){let I0=Q.get("EXT_clip_control");if(e)I0.clipControlEXT(I0.LOWER_LEFT_EXT,I0.ZERO_TO_ONE_EXT);else I0.clipControlEXT(I0.LOWER_LEFT_EXT,I0.NEGATIVE_ONE_TO_ONE_EXT);R0=e;let m0=K0;K0=null,this.setClear(m0)}},getReversed:function(){return R0},setTest:function(e){if(e)c(J.DEPTH_TEST);else Q0(J.DEPTH_TEST)},setMask:function(e){if(N0!==e&&!j)J.depthMask(e),N0=e},setFunc:function(e){if(R0)e=vG[e];if(_0!==e){switch(e){case d1:J.depthFunc(J.NEVER);break;case u1:J.depthFunc(J.ALWAYS);break;case m1:J.depthFunc(J.LESS);break;case n8:J.depthFunc(J.LEQUAL);break;case c1:J.depthFunc(J.EQUAL);break;case n1:J.depthFunc(J.GEQUAL);break;case s1:J.depthFunc(J.GREATER);break;case o1:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}_0=e}},setLocked:function(e){j=e},setClear:function(e){if(K0!==e){if(R0)e=1-e;J.clearDepth(e),K0=e}},reset:function(){j=!1,N0=null,_0=null,K0=null,R0=!1}}}function H(){let j=!1,R0=null,N0=null,_0=null,K0=null,e=null,I0=null,m0=null,G6=null;return{setTest:function(K6){if(!j)if(K6)c(J.STENCIL_TEST);else Q0(J.STENCIL_TEST)},setMask:function(K6){if(R0!==K6&&!j)J.stencilMask(K6),R0=K6},setFunc:function(K6,O7,F7){if(N0!==K6||_0!==O7||K0!==F7)J.stencilFunc(K6,O7,F7),N0=K6,_0=O7,K0=F7},setOp:function(K6,O7,F7){if(e!==K6||I0!==O7||m0!==F7)J.stencilOp(K6,O7,F7),e=K6,I0=O7,m0=F7},setLocked:function(K6){j=K6},setClear:function(K6){if(G6!==K6)J.clearStencil(K6),G6=K6},reset:function(){j=!1,R0=null,N0=null,_0=null,K0=null,e=null,I0=null,m0=null,G6=null}}}let $=new Z,K=new W,X=new H,U=new WeakMap,Y=new WeakMap,G={},N={},E=new WeakMap,q=[],V=null,R=!1,O=null,D=null,P=null,B=null,C=null,A=null,T=null,w=new i0(0,0,0),l=0,_=!1,L=null,I=null,v=null,b=null,f=null,s=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),n=!1,Z0=0,t=J.getParameter(J.VERSION);if(t.indexOf("WebGL")!==-1)Z0=parseFloat(/^WebGL (\d)/.exec(t)[1]),n=Z0>=1;else if(t.indexOf("OpenGL ES")!==-1)Z0=parseFloat(/^OpenGL ES (\d)/.exec(t)[1]),n=Z0>=2;let E0=null,O0={},w0=J.getParameter(J.SCISSOR_BOX),c0=J.getParameter(J.VIEWPORT),q6=new L6().fromArray(w0),J0=new L6().fromArray(c0);function d(j,R0,N0,_0){let K0=new Uint8Array(4),e=J.createTexture();J.bindTexture(j,e),J.texParameteri(j,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(j,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let I0=0;I0<N0;I0++)if(j===J.TEXTURE_3D||j===J.TEXTURE_2D_ARRAY)J.texImage3D(R0,0,J.RGBA,1,1,_0,0,J.RGBA,J.UNSIGNED_BYTE,K0);else J.texImage2D(R0+I0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,K0);return e}let r={};r[J.TEXTURE_2D]=d(J.TEXTURE_2D,J.TEXTURE_2D,1),r[J.TEXTURE_CUBE_MAP]=d(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),r[J.TEXTURE_2D_ARRAY]=d(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),r[J.TEXTURE_3D]=d(J.TEXTURE_3D,J.TEXTURE_3D,1,1),$.setClear(0,0,0,1),K.setClear(1),X.setClear(0),c(J.DEPTH_TEST),K.setFunc(n8),z0(!1),Z6(VQ),c(J.CULL_FACE),A0(a7);function c(j){if(G[j]!==!0)J.enable(j),G[j]=!0}function Q0(j){if(G[j]!==!1)J.disable(j),G[j]=!1}function W0(j,R0){if(N[j]!==R0){if(J.bindFramebuffer(j,R0),N[j]=R0,j===J.DRAW_FRAMEBUFFER)N[J.FRAMEBUFFER]=R0;if(j===J.FRAMEBUFFER)N[J.DRAW_FRAMEBUFFER]=R0;return!0}return!1}function Y0(j,R0){let N0=q,_0=!1;if(j){if(N0=E.get(R0),N0===void 0)N0=[],E.set(R0,N0);let K0=j.textures;if(N0.length!==K0.length||N0[0]!==J.COLOR_ATTACHMENT0){for(let e=0,I0=K0.length;e<I0;e++)N0[e]=J.COLOR_ATTACHMENT0+e;N0.length=K0.length,_0=!0}}else if(N0[0]!==J.BACK)N0[0]=J.BACK,_0=!0;if(_0)J.drawBuffers(N0)}function g0(j){if(V!==j)return J.useProgram(j),V=j,!0;return!1}let z={[X8]:J.FUNC_ADD,[nW]:J.FUNC_SUBTRACT,[sW]:J.FUNC_REVERSE_SUBTRACT};z[oW]=J.MIN,z[iW]=J.MAX;let d0={[aW]:J.ZERO,[rW]:J.ONE,[tW]:J.SRC_COLOR,[JH]:J.SRC_ALPHA,[KH]:J.SRC_ALPHA_SATURATE,[HH]:J.DST_COLOR,[ZH]:J.DST_ALPHA,[eW]:J.ONE_MINUS_SRC_COLOR,[QH]:J.ONE_MINUS_SRC_ALPHA,[$H]:J.ONE_MINUS_DST_COLOR,[WH]:J.ONE_MINUS_DST_ALPHA,[XH]:J.CONSTANT_COLOR,[YH]:J.ONE_MINUS_CONSTANT_COLOR,[UH]:J.CONSTANT_ALPHA,[GH]:J.ONE_MINUS_CONSTANT_ALPHA};function A0(j,R0,N0,_0,K0,e,I0,m0,G6,K6){if(j===a7){if(R===!0)Q0(J.BLEND),R=!1;return}if(R===!1)c(J.BLEND),R=!0;if(j!==cW){if(j!==O||K6!==_){if(D!==X8||C!==X8)J.blendEquation(J.FUNC_ADD),D=X8,C=X8;if(K6)switch(j){case c8:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case BQ:J.blendFunc(J.ONE,J.ONE);break;case _Q:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case CQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case c8:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case BQ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case _Q:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case CQ:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}P=null,B=null,A=null,T=null,w.set(0,0,0),l=0,O=j,_=K6}return}if(K0=K0||R0,e=e||N0,I0=I0||_0,R0!==D||K0!==C)J.blendEquationSeparate(z[R0],z[K0]),D=R0,C=K0;if(N0!==P||_0!==B||e!==A||I0!==T)J.blendFuncSeparate(d0[N0],d0[_0],d0[e],d0[I0]),P=N0,B=_0,A=e,T=I0;if(m0.equals(w)===!1||G6!==l)J.blendColor(m0.r,m0.g,m0.b,G6),w.copy(m0),l=G6;O=j,_=!1}function h0(j,R0){j.side===M7?Q0(J.CULL_FACE):c(J.CULL_FACE);let N0=j.side===p6;if(R0)N0=!N0;z0(N0),j.blending===c8&&j.transparent===!1?A0(a7):A0(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),K.setFunc(j.depthFunc),K.setTest(j.depthTest),K.setMask(j.depthWrite),$.setMask(j.colorWrite);let _0=j.stencilWrite;if(X.setTest(_0),_0)X.setMask(j.stencilWriteMask),X.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),X.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass);v0(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?c(J.SAMPLE_ALPHA_TO_COVERAGE):Q0(J.SAMPLE_ALPHA_TO_COVERAGE)}function z0(j){if(L!==j){if(j)J.frontFace(J.CW);else J.frontFace(J.CCW);L=j}}function Z6(j){if(j!==dW){if(c(J.CULL_FACE),j!==I)if(j===VQ)J.cullFace(J.BACK);else if(j===uW)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else Q0(J.CULL_FACE);I=j}function T0(j){if(j!==v){if(n)J.lineWidth(j);v=j}}function v0(j,R0,N0){if(j){if(c(J.POLYGON_OFFSET_FILL),b!==R0||f!==N0)J.polygonOffset(R0,N0),b=R0,f=N0}else Q0(J.POLYGON_OFFSET_FILL)}function B6(j){if(j)c(J.SCISSOR_TEST);else Q0(J.SCISSOR_TEST)}function S(j){if(j===void 0)j=J.TEXTURE0+s-1;if(E0!==j)J.activeTexture(j),E0=j}function x(j,R0,N0){if(N0===void 0)if(E0===null)N0=J.TEXTURE0+s-1;else N0=E0;let _0=O0[N0];if(_0===void 0)_0={type:void 0,texture:void 0},O0[N0]=_0;if(_0.type!==j||_0.texture!==R0){if(E0!==N0)J.activeTexture(N0),E0=N0;J.bindTexture(j,R0||r[j]),_0.type=j,_0.texture=R0}}function M(){let j=O0[E0];if(j!==void 0&&j.type!==void 0)J.bindTexture(j.type,null),j.type=void 0,j.texture=void 0}function F(){try{J.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function y(){try{J.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function a(){try{J.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function u(){try{J.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function m(){try{J.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function U0(){try{J.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function H0(){try{J.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function k0(){try{J.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function b0(){try{J.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function $0(){try{J.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function F0(j){if(q6.equals(j)===!1)J.scissor(j.x,j.y,j.z,j.w),q6.copy(j)}function S0(j){if(J0.equals(j)===!1)J.viewport(j.x,j.y,j.z,j.w),J0.copy(j)}function j0(j,R0){let N0=Y.get(R0);if(N0===void 0)N0=new WeakMap,Y.set(R0,N0);let _0=N0.get(j);if(_0===void 0)_0=J.getUniformBlockIndex(R0,j.name),N0.set(j,_0)}function L0(j,R0){let _0=Y.get(R0).get(j);if(U.get(R0)!==_0)J.uniformBlockBinding(R0,_0,j.__bindingPointIndex),U.set(R0,_0)}function o0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),K.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),G={},E0=null,O0={},N={},E=new WeakMap,q=[],V=null,R=!1,O=null,D=null,P=null,B=null,C=null,A=null,T=null,w=new i0(0,0,0),l=0,_=!1,L=null,I=null,v=null,b=null,f=null,q6.set(0,0,J.canvas.width,J.canvas.height),J0.set(0,0,J.canvas.width,J.canvas.height),$.reset(),K.reset(),X.reset()}return{buffers:{color:$,depth:K,stencil:X},enable:c,disable:Q0,bindFramebuffer:W0,drawBuffers:Y0,useProgram:g0,setBlending:A0,setMaterial:h0,setFlipSided:z0,setCullFace:Z6,setLineWidth:T0,setPolygonOffset:v0,setScissorTest:B6,activeTexture:S,bindTexture:x,unbindTexture:M,compressedTexImage2D:F,compressedTexImage3D:y,texImage2D:b0,texImage3D:$0,updateUBOMapping:j0,uniformBlockBinding:L0,texStorage2D:H0,texStorage3D:k0,texSubImage2D:a,texSubImage3D:u,compressedTexSubImage2D:m,compressedTexSubImage3D:U0,scissor:F0,viewport:S0,reset:o0}}function yG(J,Q,Z,W,H,$,K){let X=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,U=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),Y=new y0,G=new WeakMap,N,E=new WeakMap,q=!1;try{q=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(M){}function V(M,F){return q?new OffscreenCanvas(M,F):u8("canvas")}function R(M,F,y){let a=1,u=x(M);if(u.width>y||u.height>y)a=y/Math.max(u.width,u.height);if(a<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let m=Math.floor(a*u.width),U0=Math.floor(a*u.height);if(N===void 0)N=V(m,U0);let H0=F?V(m,U0):N;return H0.width=m,H0.height=U0,H0.getContext("2d").drawImage(M,0,0,m,U0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+u.width+"x"+u.height+") to ("+m+"x"+U0+")."),H0}else{if("data"in M)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+u.width+"x"+u.height+").");return M}return M}function O(M){return M.generateMipmaps}function D(M){J.generateMipmap(M)}function P(M){if(M.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(M.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function B(M,F,y,a,u=!1){if(M!==null){if(J[M]!==void 0)return J[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let m=F;if(F===J.RED){if(y===J.FLOAT)m=J.R32F;if(y===J.HALF_FLOAT)m=J.R16F;if(y===J.UNSIGNED_BYTE)m=J.R8}if(F===J.RED_INTEGER){if(y===J.UNSIGNED_BYTE)m=J.R8UI;if(y===J.UNSIGNED_SHORT)m=J.R16UI;if(y===J.UNSIGNED_INT)m=J.R32UI;if(y===J.BYTE)m=J.R8I;if(y===J.SHORT)m=J.R16I;if(y===J.INT)m=J.R32I}if(F===J.RG){if(y===J.FLOAT)m=J.RG32F;if(y===J.HALF_FLOAT)m=J.RG16F;if(y===J.UNSIGNED_BYTE)m=J.RG8}if(F===J.RG_INTEGER){if(y===J.UNSIGNED_BYTE)m=J.RG8UI;if(y===J.UNSIGNED_SHORT)m=J.RG16UI;if(y===J.UNSIGNED_INT)m=J.RG32UI;if(y===J.BYTE)m=J.RG8I;if(y===J.SHORT)m=J.RG16I;if(y===J.INT)m=J.RG32I}if(F===J.RGB_INTEGER){if(y===J.UNSIGNED_BYTE)m=J.RGB8UI;if(y===J.UNSIGNED_SHORT)m=J.RGB16UI;if(y===J.UNSIGNED_INT)m=J.RGB32UI;if(y===J.BYTE)m=J.RGB8I;if(y===J.SHORT)m=J.RGB16I;if(y===J.INT)m=J.RGB32I}if(F===J.RGBA_INTEGER){if(y===J.UNSIGNED_BYTE)m=J.RGBA8UI;if(y===J.UNSIGNED_SHORT)m=J.RGBA16UI;if(y===J.UNSIGNED_INT)m=J.RGBA32UI;if(y===J.BYTE)m=J.RGBA8I;if(y===J.SHORT)m=J.RGBA16I;if(y===J.INT)m=J.RGBA32I}if(F===J.RGB){if(y===J.UNSIGNED_INT_5_9_9_9_REV)m=J.RGB9_E5;if(y===J.UNSIGNED_INT_10F_11F_11F_REV)m=J.R11F_G11F_B10F}if(F===J.RGBA){let U0=u?$Z:e0.getTransfer(a);if(y===J.FLOAT)m=J.RGBA32F;if(y===J.HALF_FLOAT)m=J.RGBA16F;if(y===J.UNSIGNED_BYTE)m=U0===D6?J.SRGB8_ALPHA8:J.RGBA8;if(y===J.UNSIGNED_SHORT_4_4_4_4)m=J.RGBA4;if(y===J.UNSIGNED_SHORT_5_5_5_1)m=J.RGB5_A1}if(m===J.R16F||m===J.R32F||m===J.RG16F||m===J.RG32F||m===J.RGBA16F||m===J.RGBA32F)Q.get("EXT_color_buffer_float");return m}function C(M,F){let y;if(M){if(F===null||F===E8||F===N8)y=J.DEPTH24_STENCIL8;else if(F===t7)y=J.DEPTH32F_STENCIL8;else if(F===i8)y=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(F===null||F===E8||F===N8)y=J.DEPTH_COMPONENT24;else if(F===t7)y=J.DEPTH_COMPONENT32F;else if(F===i8)y=J.DEPTH_COMPONENT16;return y}function A(M,F){if(O(M)===!0||M.isFramebufferTexture&&M.minFilter!==U8&&M.minFilter!==F9)return Math.log2(Math.max(F.width,F.height))+1;else if(M.mipmaps!==void 0&&M.mipmaps.length>0)return M.mipmaps.length;else if(M.isCompressedTexture&&Array.isArray(M.image))return F.mipmaps.length;else return 1}function T(M){let F=M.target;if(F.removeEventListener("dispose",T),l(F),F.isVideoTexture)G.delete(F)}function w(M){let F=M.target;F.removeEventListener("dispose",w),L(F)}function l(M){let F=W.get(M);if(F.__webglInit===void 0)return;let y=M.source,a=E.get(y);if(a){let u=a[F.__cacheKey];if(u.usedTimes--,u.usedTimes===0)_(M);if(Object.keys(a).length===0)E.delete(y)}W.remove(M)}function _(M){let F=W.get(M);J.deleteTexture(F.__webglTexture);let y=M.source,a=E.get(y);delete a[F.__cacheKey],K.memory.textures--}function L(M){let F=W.get(M);if(M.depthTexture)M.depthTexture.dispose(),W.remove(M.depthTexture);if(M.isWebGLCubeRenderTarget)for(let a=0;a<6;a++){if(Array.isArray(F.__webglFramebuffer[a]))for(let u=0;u<F.__webglFramebuffer[a].length;u++)J.deleteFramebuffer(F.__webglFramebuffer[a][u]);else J.deleteFramebuffer(F.__webglFramebuffer[a]);if(F.__webglDepthbuffer)J.deleteRenderbuffer(F.__webglDepthbuffer[a])}else{if(Array.isArray(F.__webglFramebuffer))for(let a=0;a<F.__webglFramebuffer.length;a++)J.deleteFramebuffer(F.__webglFramebuffer[a]);else J.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer)J.deleteRenderbuffer(F.__webglDepthbuffer);if(F.__webglMultisampledFramebuffer)J.deleteFramebuffer(F.__webglMultisampledFramebuffer);if(F.__webglColorRenderbuffer){for(let a=0;a<F.__webglColorRenderbuffer.length;a++)if(F.__webglColorRenderbuffer[a])J.deleteRenderbuffer(F.__webglColorRenderbuffer[a])}if(F.__webglDepthRenderbuffer)J.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let y=M.textures;for(let a=0,u=y.length;a<u;a++){let m=W.get(y[a]);if(m.__webglTexture)J.deleteTexture(m.__webglTexture),K.memory.textures--;W.remove(y[a])}W.remove(M)}let I=0;function v(){I=0}function b(){let M=I;if(M>=H.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+H.maxTextures);return I+=1,M}function f(M){let F=[];return F.push(M.wrapS),F.push(M.wrapT),F.push(M.wrapR||0),F.push(M.magFilter),F.push(M.minFilter),F.push(M.anisotropy),F.push(M.internalFormat),F.push(M.format),F.push(M.type),F.push(M.generateMipmaps),F.push(M.premultiplyAlpha),F.push(M.flipY),F.push(M.unpackAlignment),F.push(M.colorSpace),F.join()}function s(M,F){let y=W.get(M);if(M.isVideoTexture)B6(M);if(M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&y.__version!==M.version){let a=M.image;if(a===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(a.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{r(y,M,F);return}}else if(M.isExternalTexture)y.__webglTexture=M.sourceTexture?M.sourceTexture:null;Z.bindTexture(J.TEXTURE_2D,y.__webglTexture,J.TEXTURE0+F)}function n(M,F){let y=W.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&y.__version!==M.version){r(y,M,F);return}Z.bindTexture(J.TEXTURE_2D_ARRAY,y.__webglTexture,J.TEXTURE0+F)}function Z0(M,F){let y=W.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&y.__version!==M.version){r(y,M,F);return}Z.bindTexture(J.TEXTURE_3D,y.__webglTexture,J.TEXTURE0+F)}function t(M,F){let y=W.get(M);if(M.version>0&&y.__version!==M.version){c(y,M,F);return}Z.bindTexture(J.TEXTURE_CUBE_MAP,y.__webglTexture,J.TEXTURE0+F)}let E0={[kH]:J.REPEAT,[BH]:J.CLAMP_TO_EDGE,[_H]:J.MIRRORED_REPEAT},O0={[U8]:J.NEAREST,[CH]:J.NEAREST_MIPMAP_NEAREST,[o8]:J.NEAREST_MIPMAP_LINEAR,[F9]:J.LINEAR,[r1]:J.LINEAR_MIPMAP_NEAREST,[G8]:J.LINEAR_MIPMAP_LINEAR},w0={[xH]:J.NEVER,[uH]:J.ALWAYS,[bH]:J.LESS,[KZ]:J.LEQUAL,[gH]:J.EQUAL,[dH]:J.GEQUAL,[pH]:J.GREATER,[lH]:J.NOTEQUAL};function c0(M,F){if(F.type===t7&&Q.has("OES_texture_float_linear")===!1&&(F.magFilter===F9||F.magFilter===r1||F.magFilter===o8||F.magFilter===G8||F.minFilter===F9||F.minFilter===r1||F.minFilter===o8||F.minFilter===G8))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(M,J.TEXTURE_WRAP_S,E0[F.wrapS]),J.texParameteri(M,J.TEXTURE_WRAP_T,E0[F.wrapT]),M===J.TEXTURE_3D||M===J.TEXTURE_2D_ARRAY)J.texParameteri(M,J.TEXTURE_WRAP_R,E0[F.wrapR]);if(J.texParameteri(M,J.TEXTURE_MAG_FILTER,O0[F.magFilter]),J.texParameteri(M,J.TEXTURE_MIN_FILTER,O0[F.minFilter]),F.compareFunction)J.texParameteri(M,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(M,J.TEXTURE_COMPARE_FUNC,w0[F.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(F.magFilter===U8)return;if(F.minFilter!==o8&&F.minFilter!==G8)return;if(F.type===t7&&Q.has("OES_texture_float_linear")===!1)return;if(F.anisotropy>1||W.get(F).__currentAnisotropy){let y=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(M,y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(F.anisotropy,H.getMaxAnisotropy())),W.get(F).__currentAnisotropy=F.anisotropy}}}function q6(M,F){let y=!1;if(M.__webglInit===void 0)M.__webglInit=!0,F.addEventListener("dispose",T);let a=F.source,u=E.get(a);if(u===void 0)u={},E.set(a,u);let m=f(F);if(m!==M.__cacheKey){if(u[m]===void 0)u[m]={texture:J.createTexture(),usedTimes:0},K.memory.textures++,y=!0;u[m].usedTimes++;let U0=u[M.__cacheKey];if(U0!==void 0){if(u[M.__cacheKey].usedTimes--,U0.usedTimes===0)_(F)}M.__cacheKey=m,M.__webglTexture=u[m].texture}return y}function J0(M,F,y){return Math.floor(Math.floor(M/y)/F)}function d(M,F,y,a){let m=M.updateRanges;if(m.length===0)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,F.width,F.height,y,a,F.data);else{m.sort(($0,F0)=>$0.start-F0.start);let U0=0;for(let $0=1;$0<m.length;$0++){let F0=m[U0],S0=m[$0],j0=F0.start+F0.count,L0=J0(S0.start,F.width,4),o0=J0(F0.start,F.width,4);if(S0.start<=j0+1&&L0===o0&&J0(S0.start+S0.count-1,F.width,4)===L0)F0.count=Math.max(F0.count,S0.start+S0.count-F0.start);else++U0,m[U0]=S0}m.length=U0+1;let H0=J.getParameter(J.UNPACK_ROW_LENGTH),k0=J.getParameter(J.UNPACK_SKIP_PIXELS),b0=J.getParameter(J.UNPACK_SKIP_ROWS);J.pixelStorei(J.UNPACK_ROW_LENGTH,F.width);for(let $0=0,F0=m.length;$0<F0;$0++){let S0=m[$0],j0=Math.floor(S0.start/4),L0=Math.ceil(S0.count/4),o0=j0%F.width,j=Math.floor(j0/F.width),R0=L0,N0=1;J.pixelStorei(J.UNPACK_SKIP_PIXELS,o0),J.pixelStorei(J.UNPACK_SKIP_ROWS,j),Z.texSubImage2D(J.TEXTURE_2D,0,o0,j,R0,1,y,a,F.data)}M.clearUpdateRanges(),J.pixelStorei(J.UNPACK_ROW_LENGTH,H0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,k0),J.pixelStorei(J.UNPACK_SKIP_ROWS,b0)}}function r(M,F,y){let a=J.TEXTURE_2D;if(F.isDataArrayTexture||F.isCompressedArrayTexture)a=J.TEXTURE_2D_ARRAY;if(F.isData3DTexture)a=J.TEXTURE_3D;let u=q6(M,F),m=F.source;Z.bindTexture(a,M.__webglTexture,J.TEXTURE0+y);let U0=W.get(m);if(m.version!==U0.__version||u===!0){Z.activeTexture(J.TEXTURE0+y);let H0=e0.getPrimaries(e0.workingColorSpace),k0=F.colorSpace===R9?null:e0.getPrimaries(F.colorSpace),b0=F.colorSpace===R9||H0===k0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,F.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,F.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,b0);let $0=R(F.image,!1,H.maxTextureSize);$0=S(F,$0);let F0=$.convert(F.format,F.colorSpace),S0=$.convert(F.type),j0=B(F.internalFormat,F0,S0,F.colorSpace,F.isVideoTexture);c0(a,F);let L0,o0=F.mipmaps,j=F.isVideoTexture!==!0,R0=U0.__version===void 0||u===!0,N0=m.dataReady,_0=A(F,$0);if(F.isDepthTexture){if(j0=C(F.format===r8,F.type),R0)if(j)Z.texStorage2D(J.TEXTURE_2D,1,j0,$0.width,$0.height);else Z.texImage2D(J.TEXTURE_2D,0,j0,$0.width,$0.height,0,F0,S0,null)}else if(F.isDataTexture)if(o0.length>0){if(j&&R0)Z.texStorage2D(J.TEXTURE_2D,_0,j0,o0[0].width,o0[0].height);for(let K0=0,e=o0.length;K0<e;K0++)if(L0=o0[K0],j){if(N0)Z.texSubImage2D(J.TEXTURE_2D,K0,0,0,L0.width,L0.height,F0,S0,L0.data)}else Z.texImage2D(J.TEXTURE_2D,K0,j0,L0.width,L0.height,0,F0,S0,L0.data);F.generateMipmaps=!1}else if(j){if(R0)Z.texStorage2D(J.TEXTURE_2D,_0,j0,$0.width,$0.height);if(N0)d(F,$0,F0,S0)}else Z.texImage2D(J.TEXTURE_2D,0,j0,$0.width,$0.height,0,F0,S0,$0.data);else if(F.isCompressedTexture)if(F.isCompressedArrayTexture){if(j&&R0)Z.texStorage3D(J.TEXTURE_2D_ARRAY,_0,j0,o0[0].width,o0[0].height,$0.depth);for(let K0=0,e=o0.length;K0<e;K0++)if(L0=o0[K0],F.format!==L7)if(F0!==null)if(j){if(N0)if(F.layerUpdates.size>0){let I0=pZ(L0.width,L0.height,F.format,F.type);for(let m0 of F.layerUpdates){let G6=L0.data.subarray(m0*I0/L0.data.BYTES_PER_ELEMENT,(m0+1)*I0/L0.data.BYTES_PER_ELEMENT);Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,K0,0,0,m0,L0.width,L0.height,1,F0,G6)}F.clearLayerUpdates()}else Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,K0,0,0,0,L0.width,L0.height,$0.depth,F0,L0.data)}else Z.compressedTexImage3D(J.TEXTURE_2D_ARRAY,K0,j0,L0.width,L0.height,$0.depth,0,L0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(j){if(N0)Z.texSubImage3D(J.TEXTURE_2D_ARRAY,K0,0,0,0,L0.width,L0.height,$0.depth,F0,S0,L0.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,K0,j0,L0.width,L0.height,$0.depth,0,F0,S0,L0.data)}else{if(j&&R0)Z.texStorage2D(J.TEXTURE_2D,_0,j0,o0[0].width,o0[0].height);for(let K0=0,e=o0.length;K0<e;K0++)if(L0=o0[K0],F.format!==L7)if(F0!==null)if(j){if(N0)Z.compressedTexSubImage2D(J.TEXTURE_2D,K0,0,0,L0.width,L0.height,F0,L0.data)}else Z.compressedTexImage2D(J.TEXTURE_2D,K0,j0,L0.width,L0.height,0,L0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(j){if(N0)Z.texSubImage2D(J.TEXTURE_2D,K0,0,0,L0.width,L0.height,F0,S0,L0.data)}else Z.texImage2D(J.TEXTURE_2D,K0,j0,L0.width,L0.height,0,F0,S0,L0.data)}else if(F.isDataArrayTexture)if(j){if(R0)Z.texStorage3D(J.TEXTURE_2D_ARRAY,_0,j0,$0.width,$0.height,$0.depth);if(N0)if(F.layerUpdates.size>0){let K0=pZ($0.width,$0.height,F.format,F.type);for(let e of F.layerUpdates){let I0=$0.data.subarray(e*K0/$0.data.BYTES_PER_ELEMENT,(e+1)*K0/$0.data.BYTES_PER_ELEMENT);Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,e,$0.width,$0.height,1,F0,S0,I0)}F.clearLayerUpdates()}else Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,$0.width,$0.height,$0.depth,F0,S0,$0.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,0,j0,$0.width,$0.height,$0.depth,0,F0,S0,$0.data);else if(F.isData3DTexture)if(j){if(R0)Z.texStorage3D(J.TEXTURE_3D,_0,j0,$0.width,$0.height,$0.depth);if(N0)Z.texSubImage3D(J.TEXTURE_3D,0,0,0,0,$0.width,$0.height,$0.depth,F0,S0,$0.data)}else Z.texImage3D(J.TEXTURE_3D,0,j0,$0.width,$0.height,$0.depth,0,F0,S0,$0.data);else if(F.isFramebufferTexture){if(R0)if(j)Z.texStorage2D(J.TEXTURE_2D,_0,j0,$0.width,$0.height);else{let{width:K0,height:e}=$0;for(let I0=0;I0<_0;I0++)Z.texImage2D(J.TEXTURE_2D,I0,j0,K0,e,0,F0,S0,null),K0>>=1,e>>=1}}else if(o0.length>0){if(j&&R0){let K0=x(o0[0]);Z.texStorage2D(J.TEXTURE_2D,_0,j0,K0.width,K0.height)}for(let K0=0,e=o0.length;K0<e;K0++)if(L0=o0[K0],j){if(N0)Z.texSubImage2D(J.TEXTURE_2D,K0,0,0,F0,S0,L0)}else Z.texImage2D(J.TEXTURE_2D,K0,j0,F0,S0,L0);F.generateMipmaps=!1}else if(j){if(R0){let K0=x($0);Z.texStorage2D(J.TEXTURE_2D,_0,j0,K0.width,K0.height)}if(N0)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,F0,S0,$0)}else Z.texImage2D(J.TEXTURE_2D,0,j0,F0,S0,$0);if(O(F))D(a);if(U0.__version=m.version,F.onUpdate)F.onUpdate(F)}M.__version=F.version}function c(M,F,y){if(F.image.length!==6)return;let a=q6(M,F),u=F.source;Z.bindTexture(J.TEXTURE_CUBE_MAP,M.__webglTexture,J.TEXTURE0+y);let m=W.get(u);if(u.version!==m.__version||a===!0){Z.activeTexture(J.TEXTURE0+y);let U0=e0.getPrimaries(e0.workingColorSpace),H0=F.colorSpace===R9?null:e0.getPrimaries(F.colorSpace),k0=F.colorSpace===R9||U0===H0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,F.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,F.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,k0);let b0=F.isCompressedTexture||F.image[0].isCompressedTexture,$0=F.image[0]&&F.image[0].isDataTexture,F0=[];for(let e=0;e<6;e++){if(!b0&&!$0)F0[e]=R(F.image[e],!0,H.maxCubemapSize);else F0[e]=$0?F.image[e].image:F.image[e];F0[e]=S(F,F0[e])}let S0=F0[0],j0=$.convert(F.format,F.colorSpace),L0=$.convert(F.type),o0=B(F.internalFormat,j0,L0,F.colorSpace),j=F.isVideoTexture!==!0,R0=m.__version===void 0||a===!0,N0=u.dataReady,_0=A(F,S0);c0(J.TEXTURE_CUBE_MAP,F);let K0;if(b0){if(j&&R0)Z.texStorage2D(J.TEXTURE_CUBE_MAP,_0,o0,S0.width,S0.height);for(let e=0;e<6;e++){K0=F0[e].mipmaps;for(let I0=0;I0<K0.length;I0++){let m0=K0[I0];if(F.format!==L7)if(j0!==null)if(j){if(N0)Z.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,I0,0,0,m0.width,m0.height,j0,m0.data)}else Z.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,I0,o0,m0.width,m0.height,0,m0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(j){if(N0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,I0,0,0,m0.width,m0.height,j0,L0,m0.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,I0,o0,m0.width,m0.height,0,j0,L0,m0.data)}}}else{if(K0=F.mipmaps,j&&R0){if(K0.length>0)_0++;let e=x(F0[0]);Z.texStorage2D(J.TEXTURE_CUBE_MAP,_0,o0,e.width,e.height)}for(let e=0;e<6;e++)if($0){if(j){if(N0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,F0[e].width,F0[e].height,j0,L0,F0[e].data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,o0,F0[e].width,F0[e].height,0,j0,L0,F0[e].data);for(let I0=0;I0<K0.length;I0++){let G6=K0[I0].image[e].image;if(j){if(N0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,I0+1,0,0,G6.width,G6.height,j0,L0,G6.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,I0+1,o0,G6.width,G6.height,0,j0,L0,G6.data)}}else{if(j){if(N0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,j0,L0,F0[e])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,o0,j0,L0,F0[e]);for(let I0=0;I0<K0.length;I0++){let m0=K0[I0];if(j){if(N0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,I0+1,0,0,j0,L0,m0.image[e])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,I0+1,o0,j0,L0,m0.image[e])}}}if(O(F))D(J.TEXTURE_CUBE_MAP);if(m.__version=u.version,F.onUpdate)F.onUpdate(F)}M.__version=F.version}function Q0(M,F,y,a,u,m){let U0=$.convert(y.format,y.colorSpace),H0=$.convert(y.type),k0=B(y.internalFormat,U0,H0,y.colorSpace),b0=W.get(F),$0=W.get(y);if($0.__renderTarget=F,!b0.__hasExternalTextures){let F0=Math.max(1,F.width>>m),S0=Math.max(1,F.height>>m);if(u===J.TEXTURE_3D||u===J.TEXTURE_2D_ARRAY)Z.texImage3D(u,m,k0,F0,S0,F.depth,0,U0,H0,null);else Z.texImage2D(u,m,k0,F0,S0,0,U0,H0,null)}if(Z.bindFramebuffer(J.FRAMEBUFFER,M),v0(F))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,a,u,$0.__webglTexture,0,T0(F));else if(u===J.TEXTURE_2D||u>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&u<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,a,u,$0.__webglTexture,m);Z.bindFramebuffer(J.FRAMEBUFFER,null)}function W0(M,F,y){if(J.bindRenderbuffer(J.RENDERBUFFER,M),F.depthBuffer){let a=F.depthTexture,u=a&&a.isDepthTexture?a.type:null,m=C(F.stencilBuffer,u),U0=F.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,H0=T0(F);if(v0(F))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,H0,m,F.width,F.height);else if(y)J.renderbufferStorageMultisample(J.RENDERBUFFER,H0,m,F.width,F.height);else J.renderbufferStorage(J.RENDERBUFFER,m,F.width,F.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,U0,J.RENDERBUFFER,M)}else{let a=F.textures;for(let u=0;u<a.length;u++){let m=a[u],U0=$.convert(m.format,m.colorSpace),H0=$.convert(m.type),k0=B(m.internalFormat,U0,H0,m.colorSpace),b0=T0(F);if(y&&v0(F)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,b0,k0,F.width,F.height);else if(v0(F))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,b0,k0,F.width,F.height);else J.renderbufferStorage(J.RENDERBUFFER,k0,F.width,F.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function Y0(M,F){if(F&&F.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(Z.bindFramebuffer(J.FRAMEBUFFER,M),!(F.depthTexture&&F.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let a=W.get(F.depthTexture);if(a.__renderTarget=F,!a.__webglTexture||F.depthTexture.image.width!==F.width||F.depthTexture.image.height!==F.height)F.depthTexture.image.width=F.width,F.depthTexture.image.height=F.height,F.depthTexture.needsUpdate=!0;s(F.depthTexture,0);let u=a.__webglTexture,m=T0(F);if(F.depthTexture.format===t1)if(v0(F))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,u,0,m);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,u,0);else if(F.depthTexture.format===r8)if(v0(F))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,u,0,m);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,u,0);else throw Error("Unknown depthTexture format")}function g0(M){let F=W.get(M),y=M.isWebGLCubeRenderTarget===!0;if(F.__boundDepthTexture!==M.depthTexture){let a=M.depthTexture;if(F.__depthDisposeCallback)F.__depthDisposeCallback();if(a){let u=()=>{delete F.__boundDepthTexture,delete F.__depthDisposeCallback,a.removeEventListener("dispose",u)};a.addEventListener("dispose",u),F.__depthDisposeCallback=u}F.__boundDepthTexture=a}if(M.depthTexture&&!F.__autoAllocateDepthBuffer){if(y)throw Error("target.depthTexture not supported in Cube render targets");let a=M.texture.mipmaps;if(a&&a.length>0)Y0(F.__webglFramebuffer[0],M);else Y0(F.__webglFramebuffer,M)}else if(y){F.__webglDepthbuffer=[];for(let a=0;a<6;a++)if(Z.bindFramebuffer(J.FRAMEBUFFER,F.__webglFramebuffer[a]),F.__webglDepthbuffer[a]===void 0)F.__webglDepthbuffer[a]=J.createRenderbuffer(),W0(F.__webglDepthbuffer[a],M,!1);else{let u=M.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,m=F.__webglDepthbuffer[a];J.bindRenderbuffer(J.RENDERBUFFER,m),J.framebufferRenderbuffer(J.FRAMEBUFFER,u,J.RENDERBUFFER,m)}}else{let a=M.texture.mipmaps;if(a&&a.length>0)Z.bindFramebuffer(J.FRAMEBUFFER,F.__webglFramebuffer[0]);else Z.bindFramebuffer(J.FRAMEBUFFER,F.__webglFramebuffer);if(F.__webglDepthbuffer===void 0)F.__webglDepthbuffer=J.createRenderbuffer(),W0(F.__webglDepthbuffer,M,!1);else{let u=M.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,m=F.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,m),J.framebufferRenderbuffer(J.FRAMEBUFFER,u,J.RENDERBUFFER,m)}}Z.bindFramebuffer(J.FRAMEBUFFER,null)}function z(M,F,y){let a=W.get(M);if(F!==void 0)Q0(a.__webglFramebuffer,M,M.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(y!==void 0)g0(M)}function d0(M){let F=M.texture,y=W.get(M),a=W.get(F);M.addEventListener("dispose",w);let u=M.textures,m=M.isWebGLCubeRenderTarget===!0,U0=u.length>1;if(!U0){if(a.__webglTexture===void 0)a.__webglTexture=J.createTexture();a.__version=F.version,K.memory.textures++}if(m){y.__webglFramebuffer=[];for(let H0=0;H0<6;H0++)if(F.mipmaps&&F.mipmaps.length>0){y.__webglFramebuffer[H0]=[];for(let k0=0;k0<F.mipmaps.length;k0++)y.__webglFramebuffer[H0][k0]=J.createFramebuffer()}else y.__webglFramebuffer[H0]=J.createFramebuffer()}else{if(F.mipmaps&&F.mipmaps.length>0){y.__webglFramebuffer=[];for(let H0=0;H0<F.mipmaps.length;H0++)y.__webglFramebuffer[H0]=J.createFramebuffer()}else y.__webglFramebuffer=J.createFramebuffer();if(U0)for(let H0=0,k0=u.length;H0<k0;H0++){let b0=W.get(u[H0]);if(b0.__webglTexture===void 0)b0.__webglTexture=J.createTexture(),K.memory.textures++}if(M.samples>0&&v0(M)===!1){y.__webglMultisampledFramebuffer=J.createFramebuffer(),y.__webglColorRenderbuffer=[],Z.bindFramebuffer(J.FRAMEBUFFER,y.__webglMultisampledFramebuffer);for(let H0=0;H0<u.length;H0++){let k0=u[H0];y.__webglColorRenderbuffer[H0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,y.__webglColorRenderbuffer[H0]);let b0=$.convert(k0.format,k0.colorSpace),$0=$.convert(k0.type),F0=B(k0.internalFormat,b0,$0,k0.colorSpace,M.isXRRenderTarget===!0),S0=T0(M);J.renderbufferStorageMultisample(J.RENDERBUFFER,S0,F0,M.width,M.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+H0,J.RENDERBUFFER,y.__webglColorRenderbuffer[H0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),M.depthBuffer)y.__webglDepthRenderbuffer=J.createRenderbuffer(),W0(y.__webglDepthRenderbuffer,M,!0);Z.bindFramebuffer(J.FRAMEBUFFER,null)}}if(m){Z.bindTexture(J.TEXTURE_CUBE_MAP,a.__webglTexture),c0(J.TEXTURE_CUBE_MAP,F);for(let H0=0;H0<6;H0++)if(F.mipmaps&&F.mipmaps.length>0)for(let k0=0;k0<F.mipmaps.length;k0++)Q0(y.__webglFramebuffer[H0][k0],M,F,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+H0,k0);else Q0(y.__webglFramebuffer[H0],M,F,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+H0,0);if(O(F))D(J.TEXTURE_CUBE_MAP);Z.unbindTexture()}else if(U0){for(let H0=0,k0=u.length;H0<k0;H0++){let b0=u[H0],$0=W.get(b0),F0=J.TEXTURE_2D;if(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)F0=M.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(F0,$0.__webglTexture),c0(F0,b0),Q0(y.__webglFramebuffer,M,b0,J.COLOR_ATTACHMENT0+H0,F0,0),O(b0))D(F0)}Z.unbindTexture()}else{let H0=J.TEXTURE_2D;if(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)H0=M.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(H0,a.__webglTexture),c0(H0,F),F.mipmaps&&F.mipmaps.length>0)for(let k0=0;k0<F.mipmaps.length;k0++)Q0(y.__webglFramebuffer[k0],M,F,J.COLOR_ATTACHMENT0,H0,k0);else Q0(y.__webglFramebuffer,M,F,J.COLOR_ATTACHMENT0,H0,0);if(O(F))D(H0);Z.unbindTexture()}if(M.depthBuffer)g0(M)}function A0(M){let F=M.textures;for(let y=0,a=F.length;y<a;y++){let u=F[y];if(O(u)){let m=P(M),U0=W.get(u).__webglTexture;Z.bindTexture(m,U0),D(m),Z.unbindTexture()}}}let h0=[],z0=[];function Z6(M){if(M.samples>0){if(v0(M)===!1){let{textures:F,width:y,height:a}=M,u=J.COLOR_BUFFER_BIT,m=M.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,U0=W.get(M),H0=F.length>1;if(H0)for(let b0=0;b0<F.length;b0++)Z.bindFramebuffer(J.FRAMEBUFFER,U0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+b0,J.RENDERBUFFER,null),Z.bindFramebuffer(J.FRAMEBUFFER,U0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+b0,J.TEXTURE_2D,null,0);Z.bindFramebuffer(J.READ_FRAMEBUFFER,U0.__webglMultisampledFramebuffer);let k0=M.texture.mipmaps;if(k0&&k0.length>0)Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,U0.__webglFramebuffer[0]);else Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,U0.__webglFramebuffer);for(let b0=0;b0<F.length;b0++){if(M.resolveDepthBuffer){if(M.depthBuffer)u|=J.DEPTH_BUFFER_BIT;if(M.stencilBuffer&&M.resolveStencilBuffer)u|=J.STENCIL_BUFFER_BIT}if(H0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,U0.__webglColorRenderbuffer[b0]);let $0=W.get(F[b0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,$0,0)}if(J.blitFramebuffer(0,0,y,a,0,0,y,a,u,J.NEAREST),U===!0){if(h0.length=0,z0.length=0,h0.push(J.COLOR_ATTACHMENT0+b0),M.depthBuffer&&M.resolveDepthBuffer===!1)h0.push(m),z0.push(m),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,z0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,h0)}}if(Z.bindFramebuffer(J.READ_FRAMEBUFFER,null),Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),H0)for(let b0=0;b0<F.length;b0++){Z.bindFramebuffer(J.FRAMEBUFFER,U0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+b0,J.RENDERBUFFER,U0.__webglColorRenderbuffer[b0]);let $0=W.get(F[b0]).__webglTexture;Z.bindFramebuffer(J.FRAMEBUFFER,U0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+b0,J.TEXTURE_2D,$0,0)}Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,U0.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&U){let F=M.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[F])}}}function T0(M){return Math.min(H.maxSamples,M.samples)}function v0(M){let F=W.get(M);return M.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&F.__useRenderToTexture!==!1}function B6(M){let F=K.render.frame;if(G.get(M)!==F)G.set(M,F),M.update()}function S(M,F){let{colorSpace:y,format:a,type:u}=M;if(M.isCompressedTexture===!0||M.isVideoTexture===!0)return F;if(y!==t8&&y!==R9)if(e0.getTransfer(y)===D6){if(a!==L7||u!==r7)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",y);return F}function x(M){if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement)Y.width=M.naturalWidth||M.width,Y.height=M.naturalHeight||M.height;else if(typeof VideoFrame<"u"&&M instanceof VideoFrame)Y.width=M.displayWidth,Y.height=M.displayHeight;else Y.width=M.width,Y.height=M.height;return Y}this.allocateTextureUnit=b,this.resetTextureUnits=v,this.setTexture2D=s,this.setTexture2DArray=n,this.setTexture3D=Z0,this.setTextureCube=t,this.rebindTextures=z,this.setupRenderTarget=d0,this.updateRenderTargetMipmap=A0,this.updateMultisampleRenderTarget=Z6,this.setupDepthRenderbuffer=g0,this.setupFrameBufferTexture=Q0,this.useMultisampledRTT=v0}function hG(J,Q){function Z(W,H=R9){let $,K=e0.getTransfer(H);if(W===r7)return J.UNSIGNED_BYTE;if(W===PQ)return J.UNSIGNED_SHORT_4_4_4_4;if(W===IQ)return J.UNSIGNED_SHORT_5_5_5_1;if(W===IH)return J.UNSIGNED_INT_5_9_9_9_REV;if(W===wH)return J.UNSIGNED_INT_10F_11F_11F_REV;if(W===zH)return J.BYTE;if(W===PH)return J.SHORT;if(W===i8)return J.UNSIGNED_SHORT;if(W===zQ)return J.INT;if(W===E8)return J.UNSIGNED_INT;if(W===t7)return J.FLOAT;if(W===a8)return J.HALF_FLOAT;if(W===TH)return J.ALPHA;if(W===AH)return J.RGB;if(W===L7)return J.RGBA;if(W===t1)return J.DEPTH_COMPONENT;if(W===r8)return J.DEPTH_STENCIL;if(W===SH)return J.RED;if(W===wQ)return J.RED_INTEGER;if(W===jH)return J.RG;if(W===TQ)return J.RG_INTEGER;if(W===AQ)return J.RGBA_INTEGER;if(W===e1||W===JJ||W===QJ||W===ZJ)if(K===D6)if($=Q.get("WEBGL_compressed_texture_s3tc_srgb"),$!==null){if(W===e1)return $.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(W===JJ)return $.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(W===QJ)return $.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(W===ZJ)return $.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if($=Q.get("WEBGL_compressed_texture_s3tc"),$!==null){if(W===e1)return $.COMPRESSED_RGB_S3TC_DXT1_EXT;if(W===JJ)return $.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(W===QJ)return $.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(W===ZJ)return $.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(W===SQ||W===jQ||W===vQ||W===fQ)if($=Q.get("WEBGL_compressed_texture_pvrtc"),$!==null){if(W===SQ)return $.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(W===jQ)return $.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(W===vQ)return $.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(W===fQ)return $.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(W===yQ||W===hQ||W===xQ)if($=Q.get("WEBGL_compressed_texture_etc"),$!==null){if(W===yQ||W===hQ)return K===D6?$.COMPRESSED_SRGB8_ETC2:$.COMPRESSED_RGB8_ETC2;if(W===xQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:$.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(W===bQ||W===gQ||W===pQ||W===lQ||W===dQ||W===uQ||W===mQ||W===cQ||W===nQ||W===sQ||W===oQ||W===iQ||W===aQ||W===rQ)if($=Q.get("WEBGL_compressed_texture_astc"),$!==null){if(W===bQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:$.COMPRESSED_RGBA_ASTC_4x4_KHR;if(W===gQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:$.COMPRESSED_RGBA_ASTC_5x4_KHR;if(W===pQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:$.COMPRESSED_RGBA_ASTC_5x5_KHR;if(W===lQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:$.COMPRESSED_RGBA_ASTC_6x5_KHR;if(W===dQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:$.COMPRESSED_RGBA_ASTC_6x6_KHR;if(W===uQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:$.COMPRESSED_RGBA_ASTC_8x5_KHR;if(W===mQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:$.COMPRESSED_RGBA_ASTC_8x6_KHR;if(W===cQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:$.COMPRESSED_RGBA_ASTC_8x8_KHR;if(W===nQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:$.COMPRESSED_RGBA_ASTC_10x5_KHR;if(W===sQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:$.COMPRESSED_RGBA_ASTC_10x6_KHR;if(W===oQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:$.COMPRESSED_RGBA_ASTC_10x8_KHR;if(W===iQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:$.COMPRESSED_RGBA_ASTC_10x10_KHR;if(W===aQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:$.COMPRESSED_RGBA_ASTC_12x10_KHR;if(W===rQ)return K===D6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:$.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(W===tQ||W===eQ||W===JZ)if($=Q.get("EXT_texture_compression_bptc"),$!==null){if(W===tQ)return K===D6?$.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:$.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(W===eQ)return $.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(W===JZ)return $.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(W===QZ||W===ZZ||W===WZ||W===HZ)if($=Q.get("EXT_texture_compression_rgtc"),$!==null){if(W===QZ)return $.COMPRESSED_RED_RGTC1_EXT;if(W===ZZ)return $.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(W===WZ)return $.COMPRESSED_RED_GREEN_RGTC2_EXT;if(W===HZ)return $.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(W===N8)return J.UNSIGNED_INT_24_8;return J[W]!==void 0?J[W]:null}return{convert:Z}}var xG=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bG=`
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

}`;class S${constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let Z=new qJ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=Z}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,Z=new H7({vertexShader:xG,fragmentShader:bG,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new y6(new H1(20,20),Z)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class j$ extends e7{constructor(J,Q){super();let Z=this,W=null,H=1,$=null,K="local-floor",X=1,U=null,Y=null,G=null,N=null,E=null,q=null,V=typeof XRWebGLBinding<"u",R=new S$,O={},D=Q.getContextAttributes(),P=null,B=null,C=[],A=[],T=new y0,w=null,l=new b6;l.viewport=new L6;let _=new b6;_.viewport=new L6;let L=[l,_],I=new xZ,v=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(d){let r=C[d];if(r===void 0)r=new Q1,C[d]=r;return r.getTargetRaySpace()},this.getControllerGrip=function(d){let r=C[d];if(r===void 0)r=new Q1,C[d]=r;return r.getGripSpace()},this.getHand=function(d){let r=C[d];if(r===void 0)r=new Q1,C[d]=r;return r.getHandSpace()};function f(d){let r=A.indexOf(d.inputSource);if(r===-1)return;let c=C[r];if(c!==void 0)c.update(d.inputSource,d.frame,U||$),c.dispatchEvent({type:d.type,data:d.inputSource})}function s(){W.removeEventListener("select",f),W.removeEventListener("selectstart",f),W.removeEventListener("selectend",f),W.removeEventListener("squeeze",f),W.removeEventListener("squeezestart",f),W.removeEventListener("squeezeend",f),W.removeEventListener("end",s),W.removeEventListener("inputsourceschange",n);for(let d=0;d<C.length;d++){let r=A[d];if(r===null)continue;A[d]=null,C[d].disconnect(r)}v=null,b=null,R.reset();for(let d in O)delete O[d];J.setRenderTarget(P),E=null,N=null,G=null,W=null,B=null,J0.stop(),Z.isPresenting=!1,J.setPixelRatio(w),J.setSize(T.width,T.height,!1),Z.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(d){if(H=d,Z.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(d){if(K=d,Z.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return U||$},this.setReferenceSpace=function(d){U=d},this.getBaseLayer=function(){return N!==null?N:E},this.getBinding=function(){if(G===null&&V)G=new XRWebGLBinding(W,Q);return G},this.getFrame=function(){return q},this.getSession=function(){return W},this.setSession=async function(d){if(W=d,W!==null){if(P=J.getRenderTarget(),W.addEventListener("select",f),W.addEventListener("selectstart",f),W.addEventListener("selectend",f),W.addEventListener("squeeze",f),W.addEventListener("squeezestart",f),W.addEventListener("squeezeend",f),W.addEventListener("end",s),W.addEventListener("inputsourceschange",n),D.xrCompatible!==!0)await Q.makeXRCompatible();if(w=J.getPixelRatio(),J.getSize(T),!(V&&("createProjectionLayer"in XRWebGLBinding.prototype))){let c={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:H};E=new XRWebGLLayer(W,Q,c),W.updateRenderState({baseLayer:E}),J.setPixelRatio(1),J.setSize(E.framebufferWidth,E.framebufferHeight,!1),B=new v7(E.framebufferWidth,E.framebufferHeight,{format:L7,type:r7,colorSpace:J.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1})}else{let c=null,Q0=null,W0=null;if(D.depth)W0=D.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,c=D.stencil?r8:t1,Q0=D.stencil?N8:E8;let Y0={colorFormat:Q.RGBA8,depthFormat:W0,scaleFactor:H};G=this.getBinding(),N=G.createProjectionLayer(Y0),W.updateRenderState({layers:[N]}),J.setPixelRatio(1),J.setSize(N.textureWidth,N.textureHeight,!1),B=new v7(N.textureWidth,N.textureHeight,{format:L7,type:r7,depthTexture:new NJ(N.textureWidth,N.textureHeight,Q0,void 0,void 0,void 0,void 0,void 0,void 0,c),stencilBuffer:D.stencil,colorSpace:J.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(X),U=null,$=await W.requestReferenceSpace(K),J0.setContext(W),J0.start(),Z.isPresenting=!0,Z.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(W!==null)return W.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function n(d){for(let r=0;r<d.removed.length;r++){let c=d.removed[r],Q0=A.indexOf(c);if(Q0>=0)A[Q0]=null,C[Q0].disconnect(c)}for(let r=0;r<d.added.length;r++){let c=d.added[r],Q0=A.indexOf(c);if(Q0===-1){for(let Y0=0;Y0<C.length;Y0++)if(Y0>=A.length){A.push(c),Q0=Y0;break}else if(A[Y0]===null){A[Y0]=c,Q0=Y0;break}if(Q0===-1)break}let W0=C[Q0];if(W0)W0.connect(c)}}let Z0=new h,t=new h;function E0(d,r,c){Z0.setFromMatrixPosition(r.matrixWorld),t.setFromMatrixPosition(c.matrixWorld);let Q0=Z0.distanceTo(t),W0=r.projectionMatrix.elements,Y0=c.projectionMatrix.elements,g0=W0[14]/(W0[10]-1),z=W0[14]/(W0[10]+1),d0=(W0[9]+1)/W0[5],A0=(W0[9]-1)/W0[5],h0=(W0[8]-1)/W0[0],z0=(Y0[8]+1)/Y0[0],Z6=g0*h0,T0=g0*z0,v0=Q0/(-h0+z0),B6=v0*-h0;if(r.matrixWorld.decompose(d.position,d.quaternion,d.scale),d.translateX(B6),d.translateZ(v0),d.matrixWorld.compose(d.position,d.quaternion,d.scale),d.matrixWorldInverse.copy(d.matrixWorld).invert(),W0[10]===-1)d.projectionMatrix.copy(r.projectionMatrix),d.projectionMatrixInverse.copy(r.projectionMatrixInverse);else{let S=g0+v0,x=z+v0,M=Z6-B6,F=T0+(Q0-B6),y=d0*z/x*S,a=A0*z/x*S;d.projectionMatrix.makePerspective(M,F,y,a,S,x),d.projectionMatrixInverse.copy(d.projectionMatrix).invert()}}function O0(d,r){if(r===null)d.matrixWorld.copy(d.matrix);else d.matrixWorld.multiplyMatrices(r.matrixWorld,d.matrix);d.matrixWorldInverse.copy(d.matrixWorld).invert()}this.updateCamera=function(d){if(W===null)return;let{near:r,far:c}=d;if(R.texture!==null){if(R.depthNear>0)r=R.depthNear;if(R.depthFar>0)c=R.depthFar}if(I.near=_.near=l.near=r,I.far=_.far=l.far=c,v!==I.near||b!==I.far)W.updateRenderState({depthNear:I.near,depthFar:I.far}),v=I.near,b=I.far;I.layers.mask=d.layers.mask|6,l.layers.mask=I.layers.mask&3,_.layers.mask=I.layers.mask&5;let Q0=d.parent,W0=I.cameras;O0(I,Q0);for(let Y0=0;Y0<W0.length;Y0++)O0(W0[Y0],Q0);if(W0.length===2)E0(I,l,_);else I.projectionMatrix.copy(l.projectionMatrix);w0(d,I,Q0)};function w0(d,r,c){if(c===null)d.matrix.copy(r.matrixWorld);else d.matrix.copy(c.matrixWorld),d.matrix.invert(),d.matrix.multiply(r.matrixWorld);if(d.matrix.decompose(d.position,d.quaternion,d.scale),d.updateMatrixWorld(!0),d.projectionMatrix.copy(r.projectionMatrix),d.projectionMatrixInverse.copy(r.projectionMatrixInverse),d.isPerspectiveCamera)d.fov=l1*2*Math.atan(1/d.projectionMatrix.elements[5]),d.zoom=1}this.getCamera=function(){return I},this.getFoveation=function(){if(N===null&&E===null)return;return X},this.setFoveation=function(d){if(X=d,N!==null)N.fixedFoveation=d;if(E!==null&&E.fixedFoveation!==void 0)E.fixedFoveation=d},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(I)},this.getCameraTexture=function(d){return O[d]};let c0=null;function q6(d,r){if(Y=r.getViewerPose(U||$),q=r,Y!==null){let c=Y.views;if(E!==null)J.setRenderTargetFramebuffer(B,E.framebuffer),J.setRenderTarget(B);let Q0=!1;if(c.length!==I.cameras.length)I.cameras.length=0,Q0=!0;for(let z=0;z<c.length;z++){let d0=c[z],A0=null;if(E!==null)A0=E.getViewport(d0);else{let z0=G.getViewSubImage(N,d0);if(A0=z0.viewport,z===0)J.setRenderTargetTextures(B,z0.colorTexture,z0.depthStencilTexture),J.setRenderTarget(B)}let h0=L[z];if(h0===void 0)h0=new b6,h0.layers.enable(z),h0.viewport=new L6,L[z]=h0;if(h0.matrix.fromArray(d0.transform.matrix),h0.matrix.decompose(h0.position,h0.quaternion,h0.scale),h0.projectionMatrix.fromArray(d0.projectionMatrix),h0.projectionMatrixInverse.copy(h0.projectionMatrix).invert(),h0.viewport.set(A0.x,A0.y,A0.width,A0.height),z===0)I.matrix.copy(h0.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale);if(Q0===!0)I.cameras.push(h0)}let W0=W.enabledFeatures;if(W0&&W0.includes("depth-sensing")&&W.depthUsage=="gpu-optimized"&&V){G=Z.getBinding();let z=G.getDepthInformation(c[0]);if(z&&z.isValid&&z.texture)R.init(z,W.renderState)}if(W0&&W0.includes("camera-access")&&V){J.state.unbindTexture(),G=Z.getBinding();for(let z=0;z<c.length;z++){let d0=c[z].camera;if(d0){let A0=O[d0];if(!A0)A0=new qJ,O[d0]=A0;let h0=G.getCameraImage(d0);A0.sourceTexture=h0}}}}for(let c=0;c<C.length;c++){let Q0=A[c],W0=C[c];if(Q0!==null&&W0!==void 0)W0.update(Q0,r,U||$)}if(c0)c0(d,r);if(r.detectedPlanes)Z.dispatchEvent({type:"planesdetected",data:r});q=null}let J0=new k$;J0.setAnimationLoop(q6),this.setAnimationLoop=function(d){c0=d},this.dispose=function(){}}}var z9=new E7,gG=new Y6;function pG(J,Q){function Z(O,D){if(O.matrixAutoUpdate===!0)O.updateMatrix();D.value.copy(O.matrix)}function W(O,D){if(D.color.getRGB(O.fogColor.value,DZ(J)),D.isFog)O.fogNear.value=D.near,O.fogFar.value=D.far;else if(D.isFogExp2)O.fogDensity.value=D.density}function H(O,D,P,B,C){if(D.isMeshBasicMaterial)$(O,D);else if(D.isMeshLambertMaterial)$(O,D);else if(D.isMeshToonMaterial)$(O,D),N(O,D);else if(D.isMeshPhongMaterial)$(O,D),G(O,D);else if(D.isMeshStandardMaterial){if($(O,D),E(O,D),D.isMeshPhysicalMaterial)q(O,D,C)}else if(D.isMeshMatcapMaterial)$(O,D),V(O,D);else if(D.isMeshDepthMaterial)$(O,D);else if(D.isMeshDistanceMaterial)$(O,D),R(O,D);else if(D.isMeshNormalMaterial)$(O,D);else if(D.isLineBasicMaterial){if(K(O,D),D.isLineDashedMaterial)X(O,D)}else if(D.isPointsMaterial)U(O,D,P,B);else if(D.isSpriteMaterial)Y(O,D);else if(D.isShadowMaterial)O.color.value.copy(D.color),O.opacity.value=D.opacity;else if(D.isShaderMaterial)D.uniformsNeedUpdate=!1}function $(O,D){if(O.opacity.value=D.opacity,D.color)O.diffuse.value.copy(D.color);if(D.emissive)O.emissive.value.copy(D.emissive).multiplyScalar(D.emissiveIntensity);if(D.map)O.map.value=D.map,Z(D.map,O.mapTransform);if(D.alphaMap)O.alphaMap.value=D.alphaMap,Z(D.alphaMap,O.alphaMapTransform);if(D.bumpMap){if(O.bumpMap.value=D.bumpMap,Z(D.bumpMap,O.bumpMapTransform),O.bumpScale.value=D.bumpScale,D.side===p6)O.bumpScale.value*=-1}if(D.normalMap){if(O.normalMap.value=D.normalMap,Z(D.normalMap,O.normalMapTransform),O.normalScale.value.copy(D.normalScale),D.side===p6)O.normalScale.value.negate()}if(D.displacementMap)O.displacementMap.value=D.displacementMap,Z(D.displacementMap,O.displacementMapTransform),O.displacementScale.value=D.displacementScale,O.displacementBias.value=D.displacementBias;if(D.emissiveMap)O.emissiveMap.value=D.emissiveMap,Z(D.emissiveMap,O.emissiveMapTransform);if(D.specularMap)O.specularMap.value=D.specularMap,Z(D.specularMap,O.specularMapTransform);if(D.alphaTest>0)O.alphaTest.value=D.alphaTest;let P=Q.get(D),B=P.envMap,C=P.envMapRotation;if(B){if(O.envMap.value=B,z9.copy(C),z9.x*=-1,z9.y*=-1,z9.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1)z9.y*=-1,z9.z*=-1;O.envMapRotation.value.setFromMatrix4(gG.makeRotationFromEuler(z9)),O.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,O.reflectivity.value=D.reflectivity,O.ior.value=D.ior,O.refractionRatio.value=D.refractionRatio}if(D.lightMap)O.lightMap.value=D.lightMap,O.lightMapIntensity.value=D.lightMapIntensity,Z(D.lightMap,O.lightMapTransform);if(D.aoMap)O.aoMap.value=D.aoMap,O.aoMapIntensity.value=D.aoMapIntensity,Z(D.aoMap,O.aoMapTransform)}function K(O,D){if(O.diffuse.value.copy(D.color),O.opacity.value=D.opacity,D.map)O.map.value=D.map,Z(D.map,O.mapTransform)}function X(O,D){O.dashSize.value=D.dashSize,O.totalSize.value=D.dashSize+D.gapSize,O.scale.value=D.scale}function U(O,D,P,B){if(O.diffuse.value.copy(D.color),O.opacity.value=D.opacity,O.size.value=D.size*P,O.scale.value=B*0.5,D.map)O.map.value=D.map,Z(D.map,O.uvTransform);if(D.alphaMap)O.alphaMap.value=D.alphaMap,Z(D.alphaMap,O.alphaMapTransform);if(D.alphaTest>0)O.alphaTest.value=D.alphaTest}function Y(O,D){if(O.diffuse.value.copy(D.color),O.opacity.value=D.opacity,O.rotation.value=D.rotation,D.map)O.map.value=D.map,Z(D.map,O.mapTransform);if(D.alphaMap)O.alphaMap.value=D.alphaMap,Z(D.alphaMap,O.alphaMapTransform);if(D.alphaTest>0)O.alphaTest.value=D.alphaTest}function G(O,D){O.specular.value.copy(D.specular),O.shininess.value=Math.max(D.shininess,0.0001)}function N(O,D){if(D.gradientMap)O.gradientMap.value=D.gradientMap}function E(O,D){if(O.metalness.value=D.metalness,D.metalnessMap)O.metalnessMap.value=D.metalnessMap,Z(D.metalnessMap,O.metalnessMapTransform);if(O.roughness.value=D.roughness,D.roughnessMap)O.roughnessMap.value=D.roughnessMap,Z(D.roughnessMap,O.roughnessMapTransform);if(D.envMap)O.envMapIntensity.value=D.envMapIntensity}function q(O,D,P){if(O.ior.value=D.ior,D.sheen>0){if(O.sheenColor.value.copy(D.sheenColor).multiplyScalar(D.sheen),O.sheenRoughness.value=D.sheenRoughness,D.sheenColorMap)O.sheenColorMap.value=D.sheenColorMap,Z(D.sheenColorMap,O.sheenColorMapTransform);if(D.sheenRoughnessMap)O.sheenRoughnessMap.value=D.sheenRoughnessMap,Z(D.sheenRoughnessMap,O.sheenRoughnessMapTransform)}if(D.clearcoat>0){if(O.clearcoat.value=D.clearcoat,O.clearcoatRoughness.value=D.clearcoatRoughness,D.clearcoatMap)O.clearcoatMap.value=D.clearcoatMap,Z(D.clearcoatMap,O.clearcoatMapTransform);if(D.clearcoatRoughnessMap)O.clearcoatRoughnessMap.value=D.clearcoatRoughnessMap,Z(D.clearcoatRoughnessMap,O.clearcoatRoughnessMapTransform);if(D.clearcoatNormalMap){if(O.clearcoatNormalMap.value=D.clearcoatNormalMap,Z(D.clearcoatNormalMap,O.clearcoatNormalMapTransform),O.clearcoatNormalScale.value.copy(D.clearcoatNormalScale),D.side===p6)O.clearcoatNormalScale.value.negate()}}if(D.dispersion>0)O.dispersion.value=D.dispersion;if(D.iridescence>0){if(O.iridescence.value=D.iridescence,O.iridescenceIOR.value=D.iridescenceIOR,O.iridescenceThicknessMinimum.value=D.iridescenceThicknessRange[0],O.iridescenceThicknessMaximum.value=D.iridescenceThicknessRange[1],D.iridescenceMap)O.iridescenceMap.value=D.iridescenceMap,Z(D.iridescenceMap,O.iridescenceMapTransform);if(D.iridescenceThicknessMap)O.iridescenceThicknessMap.value=D.iridescenceThicknessMap,Z(D.iridescenceThicknessMap,O.iridescenceThicknessMapTransform)}if(D.transmission>0){if(O.transmission.value=D.transmission,O.transmissionSamplerMap.value=P.texture,O.transmissionSamplerSize.value.set(P.width,P.height),D.transmissionMap)O.transmissionMap.value=D.transmissionMap,Z(D.transmissionMap,O.transmissionMapTransform);if(O.thickness.value=D.thickness,D.thicknessMap)O.thicknessMap.value=D.thicknessMap,Z(D.thicknessMap,O.thicknessMapTransform);O.attenuationDistance.value=D.attenuationDistance,O.attenuationColor.value.copy(D.attenuationColor)}if(D.anisotropy>0){if(O.anisotropyVector.value.set(D.anisotropy*Math.cos(D.anisotropyRotation),D.anisotropy*Math.sin(D.anisotropyRotation)),D.anisotropyMap)O.anisotropyMap.value=D.anisotropyMap,Z(D.anisotropyMap,O.anisotropyMapTransform)}if(O.specularIntensity.value=D.specularIntensity,O.specularColor.value.copy(D.specularColor),D.specularColorMap)O.specularColorMap.value=D.specularColorMap,Z(D.specularColorMap,O.specularColorMapTransform);if(D.specularIntensityMap)O.specularIntensityMap.value=D.specularIntensityMap,Z(D.specularIntensityMap,O.specularIntensityMapTransform)}function V(O,D){if(D.matcap)O.matcap.value=D.matcap}function R(O,D){let P=Q.get(D).light;O.referencePosition.value.setFromMatrixPosition(P.matrixWorld),O.nearDistance.value=P.shadow.camera.near,O.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:W,refreshMaterialUniforms:H}}function lG(J,Q,Z,W){let H={},$={},K=[],X=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function U(P,B){let C=B.program;W.uniformBlockBinding(P,C)}function Y(P,B){let C=H[P.id];if(C===void 0)V(P),C=G(P),H[P.id]=C,P.addEventListener("dispose",O);let A=B.program;W.updateUBOMapping(P,A);let T=Q.render.frame;if($[P.id]!==T)E(P),$[P.id]=T}function G(P){let B=N();P.__bindingPointIndex=B;let C=J.createBuffer(),A=P.__size,T=P.usage;return J.bindBuffer(J.UNIFORM_BUFFER,C),J.bufferData(J.UNIFORM_BUFFER,A,T),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,B,C),C}function N(){for(let P=0;P<X;P++)if(K.indexOf(P)===-1)return K.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function E(P){let B=H[P.id],C=P.uniforms,A=P.__cache;J.bindBuffer(J.UNIFORM_BUFFER,B);for(let T=0,w=C.length;T<w;T++){let l=Array.isArray(C[T])?C[T]:[C[T]];for(let _=0,L=l.length;_<L;_++){let I=l[_];if(q(I,T,_,A)===!0){let v=I.__offset,b=Array.isArray(I.value)?I.value:[I.value],f=0;for(let s=0;s<b.length;s++){let n=b[s],Z0=R(n);if(typeof n==="number"||typeof n==="boolean")I.__data[0]=n,J.bufferSubData(J.UNIFORM_BUFFER,v+f,I.__data);else if(n.isMatrix3)I.__data[0]=n.elements[0],I.__data[1]=n.elements[1],I.__data[2]=n.elements[2],I.__data[3]=0,I.__data[4]=n.elements[3],I.__data[5]=n.elements[4],I.__data[6]=n.elements[5],I.__data[7]=0,I.__data[8]=n.elements[6],I.__data[9]=n.elements[7],I.__data[10]=n.elements[8],I.__data[11]=0;else n.toArray(I.__data,f),f+=Z0.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,v,I.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function q(P,B,C,A){let T=P.value,w=B+"_"+C;if(A[w]===void 0){if(typeof T==="number"||typeof T==="boolean")A[w]=T;else A[w]=T.clone();return!0}else{let l=A[w];if(typeof T==="number"||typeof T==="boolean"){if(l!==T)return A[w]=T,!0}else if(l.equals(T)===!1)return l.copy(T),!0}return!1}function V(P){let B=P.uniforms,C=0,A=16;for(let w=0,l=B.length;w<l;w++){let _=Array.isArray(B[w])?B[w]:[B[w]];for(let L=0,I=_.length;L<I;L++){let v=_[L],b=Array.isArray(v.value)?v.value:[v.value];for(let f=0,s=b.length;f<s;f++){let n=b[f],Z0=R(n),t=C%A,E0=t%Z0.boundary,O0=t+E0;if(C+=E0,O0!==0&&A-O0<Z0.storage)C+=A-O0;v.__data=new Float32Array(Z0.storage/Float32Array.BYTES_PER_ELEMENT),v.__offset=C,C+=Z0.storage}}}let T=C%A;if(T>0)C+=A-T;return P.__size=C,P.__cache={},this}function R(P){let B={boundary:0,storage:0};if(typeof P==="number"||typeof P==="boolean")B.boundary=4,B.storage=4;else if(P.isVector2)B.boundary=8,B.storage=8;else if(P.isVector3||P.isColor)B.boundary=16,B.storage=12;else if(P.isVector4)B.boundary=16,B.storage=16;else if(P.isMatrix3)B.boundary=48,B.storage=48;else if(P.isMatrix4)B.boundary=64,B.storage=64;else if(P.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P);return B}function O(P){let B=P.target;B.removeEventListener("dispose",O);let C=K.indexOf(B.__bindingPointIndex);K.splice(C,1),J.deleteBuffer(H[B.id]),delete H[B.id],delete $[B.id]}function D(){for(let P in H)J.deleteBuffer(H[P]);K=[],H={},$={}}return{bind:U,update:Y,dispose:D}}class aZ{constructor(J={}){let{canvas:Q=mH(),context:Z=null,depth:W=!0,stencil:H=!1,alpha:$=!1,antialias:K=!1,premultipliedAlpha:X=!0,preserveDrawingBuffer:U=!1,powerPreference:Y="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:N=!1}=J;this.isWebGLRenderer=!0;let E;if(Z!==null){if(typeof WebGLRenderingContext<"u"&&Z instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=Z.getContextAttributes().alpha}else E=$;let q=new Uint32Array(4),V=new Int32Array(4),R=null,O=null,D=[],P=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=j7,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,C=!1;this._outputColorSpace=hH;let A=0,T=0,w=null,l=-1,_=null,L=new L6,I=new L6,v=null,b=new i0(0),f=0,s=Q.width,n=Q.height,Z0=1,t=null,E0=null,O0=new L6(0,0,s,n),w0=new L6(0,0,s,n),c0=!1,q6=new W1,J0=!1,d=!1,r=new Y6,c=new h,Q0=new L6,W0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Y0=!1;function g0(){return w===null?Z0:1}let z=Z;function d0(k,g){return Q.getContext(k,g)}try{let k={alpha:!0,depth:W,stencil:H,antialias:K,premultipliedAlpha:X,preserveDrawingBuffer:U,powerPreference:Y,failIfMajorPerformanceCaveat:G};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${lW}`);if(Q.addEventListener("webglcontextlost",R0,!1),Q.addEventListener("webglcontextrestored",N0,!1),Q.addEventListener("webglcontextcreationerror",_0,!1),z===null){if(z=d0("webgl2",k),z===null)if(d0("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let A0,h0,z0,Z6,T0,v0,B6,S,x,M,F,y,a,u,m,U0,H0,k0,b0,$0,F0,S0,j0,L0;function o0(){if(A0=new $5(z),A0.init(),S0=new hG(z,A0),h0=new tU(z,A0,J,S0),z0=new fG(z,A0),h0.reversedDepthBuffer&&N)z0.buffers.depth.setReversed(!0);Z6=new Y5(z),T0=new kG,v0=new yG(z,A0,z0,T0,h0,S0,Z6),B6=new J5(B),S=new H5(B),x=new DX(z),j0=new aU(z,x),M=new K5(z,x,Z6,j0),F=new G5(z,M,x,Z6),b0=new U5(z,h0,v0),U0=new eU(T0),y=new VG(B,B6,S,A0,h0,j0,U0),a=new pG(B,T0),u=new _G,m=new TG(A0),k0=new iU(B,B6,S,z0,F,E,X),H0=new jG(B,F,h0),L0=new lG(z,Z6,h0,z0),$0=new rU(z,A0,Z6),F0=new X5(z,A0,Z6),Z6.programs=y.programs,B.capabilities=h0,B.extensions=A0,B.properties=T0,B.renderLists=u,B.shadowMap=H0,B.state=z0,B.info=Z6}o0();let j=new j$(B,z);this.xr=j,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let k=A0.get("WEBGL_lose_context");if(k)k.loseContext()},this.forceContextRestore=function(){let k=A0.get("WEBGL_lose_context");if(k)k.restoreContext()},this.getPixelRatio=function(){return Z0},this.setPixelRatio=function(k){if(k===void 0)return;Z0=k,this.setSize(s,n,!1)},this.getSize=function(k){return k.set(s,n)},this.setSize=function(k,g,o=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(s=k,n=g,Q.width=Math.floor(k*Z0),Q.height=Math.floor(g*Z0),o===!0)Q.style.width=k+"px",Q.style.height=g+"px";this.setViewport(0,0,k,g)},this.getDrawingBufferSize=function(k){return k.set(s*Z0,n*Z0).floor()},this.setDrawingBufferSize=function(k,g,o){s=k,n=g,Z0=o,Q.width=Math.floor(k*o),Q.height=Math.floor(g*o),this.setViewport(0,0,k,g)},this.getCurrentViewport=function(k){return k.copy(L)},this.getViewport=function(k){return k.copy(O0)},this.setViewport=function(k,g,o,i){if(k.isVector4)O0.set(k.x,k.y,k.z,k.w);else O0.set(k,g,o,i);z0.viewport(L.copy(O0).multiplyScalar(Z0).round())},this.getScissor=function(k){return k.copy(w0)},this.setScissor=function(k,g,o,i){if(k.isVector4)w0.set(k.x,k.y,k.z,k.w);else w0.set(k,g,o,i);z0.scissor(I.copy(w0).multiplyScalar(Z0).round())},this.getScissorTest=function(){return c0},this.setScissorTest=function(k){z0.setScissorTest(c0=k)},this.setOpaqueSort=function(k){t=k},this.setTransparentSort=function(k){E0=k},this.getClearColor=function(k){return k.copy(k0.getClearColor())},this.setClearColor=function(){k0.setClearColor(...arguments)},this.getClearAlpha=function(){return k0.getClearAlpha()},this.setClearAlpha=function(){k0.setClearAlpha(...arguments)},this.clear=function(k=!0,g=!0,o=!0){let i=0;if(k){let p=!1;if(w!==null){let X0=w.texture.format;p=X0===AQ||X0===TQ||X0===wQ}if(p){let X0=w.texture.type,M0=X0===r7||X0===E8||X0===i8||X0===N8||X0===PQ||X0===IQ,P0=k0.getClearColor(),B0=k0.getClearAlpha(),p0=P0.r,u0=P0.g,f0=P0.b;if(M0)q[0]=p0,q[1]=u0,q[2]=f0,q[3]=B0,z.clearBufferuiv(z.COLOR,0,q);else V[0]=p0,V[1]=u0,V[2]=f0,V[3]=B0,z.clearBufferiv(z.COLOR,0,V)}else i|=z.COLOR_BUFFER_BIT}if(g)i|=z.DEPTH_BUFFER_BIT;if(o)i|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);z.clear(i)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",R0,!1),Q.removeEventListener("webglcontextrestored",N0,!1),Q.removeEventListener("webglcontextcreationerror",_0,!1),k0.dispose(),u.dispose(),m.dispose(),T0.dispose(),B6.dispose(),S.dispose(),F.dispose(),j0.dispose(),L0.dispose(),y.dispose(),j.dispose(),j.removeEventListener("sessionstart",O7),j.removeEventListener("sessionend",F7),U9.stop()};function R0(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function N0(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let k=Z6.autoReset,g=H0.enabled,o=H0.autoUpdate,i=H0.needsUpdate,p=H0.type;o0(),Z6.autoReset=k,H0.enabled=g,H0.autoUpdate=o,H0.needsUpdate=i,H0.type=p}function _0(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function K0(k){let g=k.target;g.removeEventListener("dispose",K0),e(g)}function e(k){I0(k),T0.remove(k)}function I0(k){let g=T0.get(k).programs;if(g!==void 0){if(g.forEach(function(o){y.releaseProgram(o)}),k.isShaderMaterial)y.releaseShaderCache(k)}}this.renderBufferDirect=function(k,g,o,i,p,X0){if(g===null)g=W0;let M0=p.isMesh&&p.matrixWorld.determinant()<0,P0=FK(k,g,o,i,p);z0.setMaterial(i,M0);let B0=o.index,p0=1;if(i.wireframe===!0){if(B0=M.getWireframeAttribute(o),B0===void 0)return;p0=2}let u0=o.drawRange,f0=o.attributes.position,t0=u0.start*p0,X6=(u0.start+u0.count)*p0;if(X0!==null)t0=Math.max(t0,X0.start*p0),X6=Math.min(X6,(X0.start+X0.count)*p0);if(B0!==null)t0=Math.max(t0,0),X6=Math.min(X6,B0.count);else if(f0!==void 0&&f0!==null)t0=Math.max(t0,0),X6=Math.min(X6,f0.count);let V6=X6-t0;if(V6<0||V6===1/0)return;j0.setup(p,i,P0,o,B0);let O6,E6=$0;if(B0!==null)O6=x.get(B0),E6=F0,E6.setIndex(O6);if(p.isMesh)if(i.wireframe===!0)z0.setLineWidth(i.wireframeLinewidth*g0()),E6.setMode(z.LINES);else E6.setMode(z.TRIANGLES);else if(p.isLine){let x0=i.linewidth;if(x0===void 0)x0=1;if(z0.setLineWidth(x0*g0()),p.isLineSegments)E6.setMode(z.LINES);else if(p.isLineLoop)E6.setMode(z.LINE_LOOP);else E6.setMode(z.LINE_STRIP)}else if(p.isPoints)E6.setMode(z.POINTS);else if(p.isSprite)E6.setMode(z.TRIANGLES);if(p.isBatchedMesh)if(p._multiDrawInstances!==null)$8("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),E6.renderMultiDrawInstances(p._multiDrawStarts,p._multiDrawCounts,p._multiDrawCount,p._multiDrawInstances);else if(!A0.get("WEBGL_multi_draw")){let{_multiDrawStarts:x0,_multiDrawCounts:R6,_multiDrawCount:J6}=p,s6=B0?x.get(B0).bytesPerElement:1,m9=T0.get(i).currentProgram.getUniforms();for(let o6=0;o6<J6;o6++)m9.setValue(z,"_gl_DrawID",o6),E6.render(x0[o6]/s6,R6[o6])}else E6.renderMultiDraw(p._multiDrawStarts,p._multiDrawCounts,p._multiDrawCount);else if(p.isInstancedMesh)E6.renderInstances(t0,V6,p.count);else if(o.isInstancedBufferGeometry){let x0=o._maxInstanceCount!==void 0?o._maxInstanceCount:1/0,R6=Math.min(o.instanceCount,x0);E6.renderInstances(t0,V6,R6)}else E6.render(t0,V6)};function m0(k,g,o){if(k.transparent===!0&&k.side===M7&&k.forceSinglePass===!1)k.side=p6,k.needsUpdate=!0,V1(k,g,o),k.side=K8,k.needsUpdate=!0,V1(k,g,o),k.side=M7;else V1(k,g,o)}this.compile=function(k,g,o=null){if(o===null)o=k;if(O=m.get(o),O.init(g),P.push(O),o.traverseVisible(function(p){if(p.isLight&&p.layers.test(g.layers)){if(O.pushLight(p),p.castShadow)O.pushShadow(p)}}),k!==o)k.traverseVisible(function(p){if(p.isLight&&p.layers.test(g.layers)){if(O.pushLight(p),p.castShadow)O.pushShadow(p)}});O.setupLights();let i=new Set;return k.traverse(function(p){if(!(p.isMesh||p.isPoints||p.isLine||p.isSprite))return;let X0=p.material;if(X0)if(Array.isArray(X0))for(let M0=0;M0<X0.length;M0++){let P0=X0[M0];m0(P0,o,p),i.add(P0)}else m0(X0,o,p),i.add(X0)}),O=P.pop(),i},this.compileAsync=function(k,g,o=null){let i=this.compile(k,g,o);return new Promise((p)=>{function X0(){if(i.forEach(function(M0){if(T0.get(M0).currentProgram.isReady())i.delete(M0)}),i.size===0){p(k);return}setTimeout(X0,10)}if(A0.get("KHR_parallel_shader_compile")!==null)X0();else setTimeout(X0,10)})};let G6=null;function K6(k){if(G6)G6(k)}function O7(){U9.stop()}function F7(){U9.start()}let U9=new k$;if(U9.setAnimationLoop(K6),typeof self<"u")U9.setContext(self);this.setAnimationLoop=function(k){G6=k,j.setAnimationLoop(k),k===null?U9.stop():U9.start()},j.addEventListener("sessionstart",O7),j.addEventListener("sessionend",F7),this.render=function(k,g){if(g!==void 0&&g.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(k.matrixWorldAutoUpdate===!0)k.updateMatrixWorld();if(g.parent===null&&g.matrixWorldAutoUpdate===!0)g.updateMatrixWorld();if(j.enabled===!0&&j.isPresenting===!0){if(j.cameraAutoUpdate===!0)j.updateCamera(g);g=j.getCamera()}if(k.isScene===!0)k.onBeforeRender(B,k,g,w);if(O=m.get(k,P.length),O.init(g),P.push(O),r.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),q6.setFromProjectionMatrix(r,YZ,g.reversedDepth),d=this.localClippingEnabled,J0=U0.init(this.clippingPlanes,d),R=u.get(k,D.length),R.init(),D.push(R),j.enabled===!0&&j.isPresenting===!0){let X0=B.xr.getDepthSensingMesh();if(X0!==null)cJ(X0,g,-1/0,B.sortObjects)}if(cJ(k,g,0,B.sortObjects),R.finish(),B.sortObjects===!0)R.sort(t,E0);if(Y0=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Y0)k0.addToRenderList(R,k);if(this.info.render.frame++,J0===!0)U0.beginShadows();let o=O.state.shadowsArray;if(H0.render(o,k,g),J0===!0)U0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:i,transmissive:p}=R;if(O.setupLights(),g.isArrayCamera){let X0=g.cameras;if(p.length>0)for(let M0=0,P0=X0.length;M0<P0;M0++){let B0=X0[M0];OW(i,p,k,B0)}if(Y0)k0.render(k);for(let M0=0,P0=X0.length;M0<P0;M0++){let B0=X0[M0];DW(R,k,B0,B0.viewport)}}else{if(p.length>0)OW(i,p,k,g);if(Y0)k0.render(k);DW(R,k,g)}if(w!==null&&T===0)v0.updateMultisampleRenderTarget(w),v0.updateRenderTargetMipmap(w);if(k.isScene===!0)k.onAfterRender(B,k,g);if(j0.resetDefaultState(),l=-1,_=null,P.pop(),P.length>0){if(O=P[P.length-1],J0===!0)U0.setGlobalState(B.clippingPlanes,O.state.camera)}else O=null;if(D.pop(),D.length>0)R=D[D.length-1];else R=null};function cJ(k,g,o,i){if(k.visible===!1)return;if(k.layers.test(g.layers)){if(k.isGroup)o=k.renderOrder;else if(k.isLOD){if(k.autoUpdate===!0)k.update(g)}else if(k.isLight){if(O.pushLight(k),k.castShadow)O.pushShadow(k)}else if(k.isSprite){if(!k.frustumCulled||q6.intersectsSprite(k)){if(i)Q0.setFromMatrixPosition(k.matrixWorld).applyMatrix4(r);let M0=F.update(k),P0=k.material;if(P0.visible)R.push(k,M0,P0,o,Q0.z,null)}}else if(k.isMesh||k.isLine||k.isPoints){if(!k.frustumCulled||q6.intersectsObject(k)){let M0=F.update(k),P0=k.material;if(i){if(k.boundingSphere!==void 0){if(k.boundingSphere===null)k.computeBoundingSphere();Q0.copy(k.boundingSphere.center)}else{if(M0.boundingSphere===null)M0.computeBoundingSphere();Q0.copy(M0.boundingSphere.center)}Q0.applyMatrix4(k.matrixWorld).applyMatrix4(r)}if(Array.isArray(P0)){let B0=M0.groups;for(let p0=0,u0=B0.length;p0<u0;p0++){let f0=B0[p0],t0=P0[f0.materialIndex];if(t0&&t0.visible)R.push(k,M0,t0,o,Q0.z,f0)}}else if(P0.visible)R.push(k,M0,P0,o,Q0.z,null)}}}let X0=k.children;for(let M0=0,P0=X0.length;M0<P0;M0++)cJ(X0[M0],g,o,i)}function DW(k,g,o,i){let{opaque:p,transmissive:X0,transparent:M0}=k;if(O.setupLightsView(o),J0===!0)U0.setGlobalState(B.clippingPlanes,o);if(i)z0.viewport(L.copy(i));if(p.length>0)L1(p,g,o);if(X0.length>0)L1(X0,g,o);if(M0.length>0)L1(M0,g,o);z0.buffers.depth.setTest(!0),z0.buffers.depth.setMask(!0),z0.buffers.color.setMask(!0),z0.setPolygonOffset(!1)}function OW(k,g,o,i){if((o.isScene===!0?o.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[i.id]===void 0)O.state.transmissionRenderTarget[i.id]=new v7(1,1,{generateMipmaps:!0,type:A0.has("EXT_color_buffer_half_float")||A0.has("EXT_color_buffer_float")?a8:r7,minFilter:G8,samples:4,stencilBuffer:H,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:e0.workingColorSpace});let X0=O.state.transmissionRenderTarget[i.id],M0=i.viewport||L;X0.setSize(M0.z*B.transmissionResolutionScale,M0.w*B.transmissionResolutionScale);let P0=B.getRenderTarget(),B0=B.getActiveCubeFace(),p0=B.getActiveMipmapLevel();if(B.setRenderTarget(X0),B.getClearColor(b),f=B.getClearAlpha(),f<1)B.setClearColor(16777215,0.5);if(B.clear(),Y0)k0.render(o);let u0=B.toneMapping;B.toneMapping=j7;let f0=i.viewport;if(i.viewport!==void 0)i.viewport=void 0;if(O.setupLightsView(i),J0===!0)U0.setGlobalState(B.clippingPlanes,i);if(L1(k,o,i),v0.updateMultisampleRenderTarget(X0),v0.updateRenderTargetMipmap(X0),A0.has("WEBGL_multisampled_render_to_texture")===!1){let t0=!1;for(let X6=0,V6=g.length;X6<V6;X6++){let O6=g[X6],E6=O6.object,x0=O6.geometry,R6=O6.material,J6=O6.group;if(R6.side===M7&&E6.layers.test(i.layers)){let s6=R6.side;R6.side=p6,R6.needsUpdate=!0,FW(E6,o,i,x0,R6,J6),R6.side=s6,R6.needsUpdate=!0,t0=!0}}if(t0===!0)v0.updateMultisampleRenderTarget(X0),v0.updateRenderTargetMipmap(X0)}if(B.setRenderTarget(P0,B0,p0),B.setClearColor(b,f),f0!==void 0)i.viewport=f0;B.toneMapping=u0}function L1(k,g,o){let i=g.isScene===!0?g.overrideMaterial:null;for(let p=0,X0=k.length;p<X0;p++){let M0=k[p],P0=M0.object,B0=M0.geometry,p0=M0.group,u0=M0.material;if(u0.allowOverride===!0&&i!==null)u0=i;if(P0.layers.test(o.layers))FW(P0,g,o,B0,u0,p0)}}function FW(k,g,o,i,p,X0){if(k.onBeforeRender(B,g,o,i,p,X0),k.modelViewMatrix.multiplyMatrices(o.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),p.onBeforeRender(B,g,o,i,k,X0),p.transparent===!0&&p.side===M7&&p.forceSinglePass===!1)p.side=p6,p.needsUpdate=!0,B.renderBufferDirect(o,g,i,p,k,X0),p.side=K8,p.needsUpdate=!0,B.renderBufferDirect(o,g,i,p,k,X0),p.side=M7;else B.renderBufferDirect(o,g,i,p,k,X0);k.onAfterRender(B,g,o,i,p,X0)}function V1(k,g,o){if(g.isScene!==!0)g=W0;let i=T0.get(k),p=O.state.lights,X0=O.state.shadowsArray,M0=p.state.version,P0=y.getParameters(k,p.state,X0,g,o),B0=y.getProgramCacheKey(P0),p0=i.programs;if(i.environment=k.isMeshStandardMaterial?g.environment:null,i.fog=g.fog,i.envMap=(k.isMeshStandardMaterial?S:B6).get(k.envMap||i.environment),i.envMapRotation=i.environment!==null&&k.envMap===null?g.environmentRotation:k.envMapRotation,p0===void 0)k.addEventListener("dispose",K0),p0=new Map,i.programs=p0;let u0=p0.get(B0);if(u0!==void 0){if(i.currentProgram===u0&&i.lightsStateVersion===M0)return MW(k,P0),u0}else P0.uniforms=y.getUniforms(k),k.onBeforeCompile(P0,B),u0=y.acquireProgram(P0,B0),p0.set(B0,u0),i.uniforms=P0.uniforms;let f0=i.uniforms;if(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)f0.clippingPlanes=U0.uniform;if(MW(k,P0),i.needsLights=MK(k),i.lightsStateVersion=M0,i.needsLights)f0.ambientLightColor.value=p.state.ambient,f0.lightProbe.value=p.state.probe,f0.directionalLights.value=p.state.directional,f0.directionalLightShadows.value=p.state.directionalShadow,f0.spotLights.value=p.state.spot,f0.spotLightShadows.value=p.state.spotShadow,f0.rectAreaLights.value=p.state.rectArea,f0.ltc_1.value=p.state.rectAreaLTC1,f0.ltc_2.value=p.state.rectAreaLTC2,f0.pointLights.value=p.state.point,f0.pointLightShadows.value=p.state.pointShadow,f0.hemisphereLights.value=p.state.hemi,f0.directionalShadowMap.value=p.state.directionalShadowMap,f0.directionalShadowMatrix.value=p.state.directionalShadowMatrix,f0.spotShadowMap.value=p.state.spotShadowMap,f0.spotLightMatrix.value=p.state.spotLightMatrix,f0.spotLightMap.value=p.state.spotLightMap,f0.pointShadowMap.value=p.state.pointShadowMap,f0.pointShadowMatrix.value=p.state.pointShadowMatrix;return i.currentProgram=u0,i.uniformsList=null,u0}function RW(k){if(k.uniformsList===null){let g=k.currentProgram.getUniforms();k.uniformsList=X1.seqWithValue(g.seq,k.uniforms)}return k.uniformsList}function MW(k,g){let o=T0.get(k);o.outputColorSpace=g.outputColorSpace,o.batching=g.batching,o.batchingColor=g.batchingColor,o.instancing=g.instancing,o.instancingColor=g.instancingColor,o.instancingMorph=g.instancingMorph,o.skinning=g.skinning,o.morphTargets=g.morphTargets,o.morphNormals=g.morphNormals,o.morphColors=g.morphColors,o.morphTargetsCount=g.morphTargetsCount,o.numClippingPlanes=g.numClippingPlanes,o.numIntersection=g.numClipIntersection,o.vertexAlphas=g.vertexAlphas,o.vertexTangents=g.vertexTangents,o.toneMapping=g.toneMapping}function FK(k,g,o,i,p){if(g.isScene!==!0)g=W0;v0.resetTextureUnits();let X0=g.fog,M0=i.isMeshStandardMaterial?g.environment:null,P0=w===null?B.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:t8,B0=(i.isMeshStandardMaterial?S:B6).get(i.envMap||M0),p0=i.vertexColors===!0&&!!o.attributes.color&&o.attributes.color.itemSize===4,u0=!!o.attributes.tangent&&(!!i.normalMap||i.anisotropy>0),f0=!!o.morphAttributes.position,t0=!!o.morphAttributes.normal,X6=!!o.morphAttributes.color,V6=j7;if(i.toneMapped){if(w===null||w.isXRRenderTarget===!0)V6=B.toneMapping}let O6=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,E6=O6!==void 0?O6.length:0,x0=T0.get(i),R6=O.state.lights;if(J0===!0){if(d===!0||k!==_){let x6=k===_&&i.id===l;U0.setState(i,k,x6)}}let J6=!1;if(i.version===x0.__version){if(x0.needsLights&&x0.lightsStateVersion!==R6.state.version)J6=!0;else if(x0.outputColorSpace!==P0)J6=!0;else if(p.isBatchedMesh&&x0.batching===!1)J6=!0;else if(!p.isBatchedMesh&&x0.batching===!0)J6=!0;else if(p.isBatchedMesh&&x0.batchingColor===!0&&p.colorTexture===null)J6=!0;else if(p.isBatchedMesh&&x0.batchingColor===!1&&p.colorTexture!==null)J6=!0;else if(p.isInstancedMesh&&x0.instancing===!1)J6=!0;else if(!p.isInstancedMesh&&x0.instancing===!0)J6=!0;else if(p.isSkinnedMesh&&x0.skinning===!1)J6=!0;else if(!p.isSkinnedMesh&&x0.skinning===!0)J6=!0;else if(p.isInstancedMesh&&x0.instancingColor===!0&&p.instanceColor===null)J6=!0;else if(p.isInstancedMesh&&x0.instancingColor===!1&&p.instanceColor!==null)J6=!0;else if(p.isInstancedMesh&&x0.instancingMorph===!0&&p.morphTexture===null)J6=!0;else if(p.isInstancedMesh&&x0.instancingMorph===!1&&p.morphTexture!==null)J6=!0;else if(x0.envMap!==B0)J6=!0;else if(i.fog===!0&&x0.fog!==X0)J6=!0;else if(x0.numClippingPlanes!==void 0&&(x0.numClippingPlanes!==U0.numPlanes||x0.numIntersection!==U0.numIntersection))J6=!0;else if(x0.vertexAlphas!==p0)J6=!0;else if(x0.vertexTangents!==u0)J6=!0;else if(x0.morphTargets!==f0)J6=!0;else if(x0.morphNormals!==t0)J6=!0;else if(x0.morphColors!==X6)J6=!0;else if(x0.toneMapping!==V6)J6=!0;else if(x0.morphTargetsCount!==E6)J6=!0}else J6=!0,x0.__version=i.version;let s6=x0.currentProgram;if(J6===!0)s6=V1(i,g,p);let m9=!1,o6=!1,v8=!1,M6=s6.getUniforms(),J7=x0.uniforms;if(z0.useProgram(s6.program))m9=!0,o6=!0,v8=!0;if(i.id!==l)l=i.id,o6=!0;if(m9||_!==k){if(z0.buffers.depth.getReversed()&&k.reversedDepth!==!0)k._reversedDepth=!0,k.updateProjectionMatrix();M6.setValue(z,"projectionMatrix",k.projectionMatrix),M6.setValue(z,"viewMatrix",k.matrixWorldInverse);let d6=M6.map.cameraPosition;if(d6!==void 0)d6.setValue(z,c.setFromMatrixPosition(k.matrixWorld));if(h0.logarithmicDepthBuffer)M6.setValue(z,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2));if(i.isMeshPhongMaterial||i.isMeshToonMaterial||i.isMeshLambertMaterial||i.isMeshBasicMaterial||i.isMeshStandardMaterial||i.isShaderMaterial)M6.setValue(z,"isOrthographic",k.isOrthographicCamera===!0);if(_!==k)_=k,o6=!0,v8=!0}if(p.isSkinnedMesh){M6.setOptional(z,p,"bindMatrix"),M6.setOptional(z,p,"bindMatrixInverse");let x6=p.skeleton;if(x6){if(x6.boneTexture===null)x6.computeBoneTexture();M6.setValue(z,"boneTexture",x6.boneTexture,v0)}}if(p.isBatchedMesh){if(M6.setOptional(z,p,"batchingTexture"),M6.setValue(z,"batchingTexture",p._matricesTexture,v0),M6.setOptional(z,p,"batchingIdTexture"),M6.setValue(z,"batchingIdTexture",p._indirectTexture,v0),M6.setOptional(z,p,"batchingColorTexture"),p._colorsTexture!==null)M6.setValue(z,"batchingColorTexture",p._colorsTexture,v0)}let Q7=o.morphAttributes;if(Q7.position!==void 0||Q7.normal!==void 0||Q7.color!==void 0)b0.update(p,o,s6);if(o6||x0.receiveShadow!==p.receiveShadow)x0.receiveShadow=p.receiveShadow,M6.setValue(z,"receiveShadow",p.receiveShadow);if(i.isMeshGouraudMaterial&&i.envMap!==null)J7.envMap.value=B0,J7.flipEnvMap.value=B0.isCubeTexture&&B0.isRenderTargetTexture===!1?-1:1;if(i.isMeshStandardMaterial&&i.envMap===null&&g.environment!==null)J7.envMapIntensity.value=g.environmentIntensity;if(o6){if(M6.setValue(z,"toneMappingExposure",B.toneMappingExposure),x0.needsLights)RK(J7,v8);if(X0&&i.fog===!0)a.refreshFogUniforms(J7,X0);a.refreshMaterialUniforms(J7,i,Z0,n,O.state.transmissionRenderTarget[k.id]),X1.upload(z,RW(x0),J7,v0)}if(i.isShaderMaterial&&i.uniformsNeedUpdate===!0)X1.upload(z,RW(x0),J7,v0),i.uniformsNeedUpdate=!1;if(i.isSpriteMaterial)M6.setValue(z,"center",p.center);if(M6.setValue(z,"modelViewMatrix",p.modelViewMatrix),M6.setValue(z,"normalMatrix",p.normalMatrix),M6.setValue(z,"modelMatrix",p.matrixWorld),i.isShaderMaterial||i.isRawShaderMaterial){let x6=i.uniformsGroups;for(let d6=0,nJ=x6.length;d6<nJ;d6++){let G9=x6[d6];L0.update(G9,s6),L0.bind(G9,s6)}}return s6}function RK(k,g){k.ambientLightColor.needsUpdate=g,k.lightProbe.needsUpdate=g,k.directionalLights.needsUpdate=g,k.directionalLightShadows.needsUpdate=g,k.pointLights.needsUpdate=g,k.pointLightShadows.needsUpdate=g,k.spotLights.needsUpdate=g,k.spotLightShadows.needsUpdate=g,k.rectAreaLights.needsUpdate=g,k.hemisphereLights.needsUpdate=g}function MK(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(k,g,o){let i=T0.get(k);if(i.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,i.__autoAllocateDepthBuffer===!1)i.__useRenderToTexture=!1;T0.get(k.texture).__webglTexture=g,T0.get(k.depthTexture).__webglTexture=i.__autoAllocateDepthBuffer?void 0:o,i.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,g){let o=T0.get(k);o.__webglFramebuffer=g,o.__useDefaultFramebuffer=g===void 0};let LK=z.createFramebuffer();this.setRenderTarget=function(k,g=0,o=0){w=k,A=g,T=o;let i=!0,p=null,X0=!1,M0=!1;if(k){let B0=T0.get(k);if(B0.__useDefaultFramebuffer!==void 0)z0.bindFramebuffer(z.FRAMEBUFFER,null),i=!1;else if(B0.__webglFramebuffer===void 0)v0.setupRenderTarget(k);else if(B0.__hasExternalTextures)v0.rebindTextures(k,T0.get(k.texture).__webglTexture,T0.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let f0=k.depthTexture;if(B0.__boundDepthTexture!==f0){if(f0!==null&&T0.has(f0)&&(k.width!==f0.image.width||k.height!==f0.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");v0.setupDepthRenderbuffer(k)}}let p0=k.texture;if(p0.isData3DTexture||p0.isDataArrayTexture||p0.isCompressedArrayTexture)M0=!0;let u0=T0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget){if(Array.isArray(u0[g]))p=u0[g][o];else p=u0[g];X0=!0}else if(k.samples>0&&v0.useMultisampledRTT(k)===!1)p=T0.get(k).__webglMultisampledFramebuffer;else if(Array.isArray(u0))p=u0[o];else p=u0;L.copy(k.viewport),I.copy(k.scissor),v=k.scissorTest}else L.copy(O0).multiplyScalar(Z0).floor(),I.copy(w0).multiplyScalar(Z0).floor(),v=c0;if(o!==0)p=LK;if(z0.bindFramebuffer(z.FRAMEBUFFER,p)&&i)z0.drawBuffers(k,p);if(z0.viewport(L),z0.scissor(I),z0.setScissorTest(v),X0){let B0=T0.get(k.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+g,B0.__webglTexture,o)}else if(M0){let B0=g;for(let p0=0;p0<k.textures.length;p0++){let u0=T0.get(k.textures[p0]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+p0,u0.__webglTexture,o,B0)}}else if(k!==null&&o!==0){let B0=T0.get(k.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,B0.__webglTexture,o)}l=-1},this.readRenderTargetPixels=function(k,g,o,i,p,X0,M0,P0=0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let B0=T0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&M0!==void 0)B0=B0[M0];if(B0){z0.bindFramebuffer(z.FRAMEBUFFER,B0);try{let p0=k.textures[P0],u0=p0.format,f0=p0.type;if(!h0.textureFormatReadable(u0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!h0.textureTypeReadable(f0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(g>=0&&g<=k.width-i&&(o>=0&&o<=k.height-p)){if(k.textures.length>1)z.readBuffer(z.COLOR_ATTACHMENT0+P0);z.readPixels(g,o,i,p,S0.convert(u0),S0.convert(f0),X0)}}finally{let p0=w!==null?T0.get(w).__webglFramebuffer:null;z0.bindFramebuffer(z.FRAMEBUFFER,p0)}}},this.readRenderTargetPixelsAsync=async function(k,g,o,i,p,X0,M0,P0=0){if(!(k&&k.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let B0=T0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&M0!==void 0)B0=B0[M0];if(B0)if(g>=0&&g<=k.width-i&&(o>=0&&o<=k.height-p)){z0.bindFramebuffer(z.FRAMEBUFFER,B0);let p0=k.textures[P0],u0=p0.format,f0=p0.type;if(!h0.textureFormatReadable(u0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!h0.textureTypeReadable(f0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let t0=z.createBuffer();if(z.bindBuffer(z.PIXEL_PACK_BUFFER,t0),z.bufferData(z.PIXEL_PACK_BUFFER,X0.byteLength,z.STREAM_READ),k.textures.length>1)z.readBuffer(z.COLOR_ATTACHMENT0+P0);z.readPixels(g,o,i,p,S0.convert(u0),S0.convert(f0),0);let X6=w!==null?T0.get(w).__webglFramebuffer:null;z0.bindFramebuffer(z.FRAMEBUFFER,X6);let V6=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await cH(z,V6,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,t0),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,X0),z.deleteBuffer(t0),z.deleteSync(V6),X0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,g=null,o=0){let i=Math.pow(2,-o),p=Math.floor(k.image.width*i),X0=Math.floor(k.image.height*i),M0=g!==null?g.x:0,P0=g!==null?g.y:0;v0.setTexture2D(k,0),z.copyTexSubImage2D(z.TEXTURE_2D,o,0,0,M0,P0,p,X0),z0.unbindTexture()};let VK=z.createFramebuffer(),kK=z.createFramebuffer();if(this.copyTextureToTexture=function(k,g,o=null,i=null,p=0,X0=null){if(X0===null)if(p!==0)$8("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),X0=p,p=0;else X0=0;let M0,P0,B0,p0,u0,f0,t0,X6,V6,O6=k.isCompressedTexture?k.mipmaps[X0]:k.image;if(o!==null)M0=o.max.x-o.min.x,P0=o.max.y-o.min.y,B0=o.isBox3?o.max.z-o.min.z:1,p0=o.min.x,u0=o.min.y,f0=o.isBox3?o.min.z:0;else{let Q7=Math.pow(2,-p);if(M0=Math.floor(O6.width*Q7),P0=Math.floor(O6.height*Q7),k.isDataArrayTexture)B0=O6.depth;else if(k.isData3DTexture)B0=Math.floor(O6.depth*Q7);else B0=1;p0=0,u0=0,f0=0}if(i!==null)t0=i.x,X6=i.y,V6=i.z;else t0=0,X6=0,V6=0;let E6=S0.convert(g.format),x0=S0.convert(g.type),R6;if(g.isData3DTexture)v0.setTexture3D(g,0),R6=z.TEXTURE_3D;else if(g.isDataArrayTexture||g.isCompressedArrayTexture)v0.setTexture2DArray(g,0),R6=z.TEXTURE_2D_ARRAY;else v0.setTexture2D(g,0),R6=z.TEXTURE_2D;z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,g.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,g.unpackAlignment);let J6=z.getParameter(z.UNPACK_ROW_LENGTH),s6=z.getParameter(z.UNPACK_IMAGE_HEIGHT),m9=z.getParameter(z.UNPACK_SKIP_PIXELS),o6=z.getParameter(z.UNPACK_SKIP_ROWS),v8=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,O6.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,O6.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,p0),z.pixelStorei(z.UNPACK_SKIP_ROWS,u0),z.pixelStorei(z.UNPACK_SKIP_IMAGES,f0);let M6=k.isDataArrayTexture||k.isData3DTexture,J7=g.isDataArrayTexture||g.isData3DTexture;if(k.isDepthTexture){let Q7=T0.get(k),x6=T0.get(g),d6=T0.get(Q7.__renderTarget),nJ=T0.get(x6.__renderTarget);z0.bindFramebuffer(z.READ_FRAMEBUFFER,d6.__webglFramebuffer),z0.bindFramebuffer(z.DRAW_FRAMEBUFFER,nJ.__webglFramebuffer);for(let G9=0;G9<B0;G9++){if(M6)z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,T0.get(k).__webglTexture,p,f0+G9),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,T0.get(g).__webglTexture,X0,V6+G9);z.blitFramebuffer(p0,u0,M0,P0,t0,X6,M0,P0,z.DEPTH_BUFFER_BIT,z.NEAREST)}z0.bindFramebuffer(z.READ_FRAMEBUFFER,null),z0.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(p!==0||k.isRenderTargetTexture||T0.has(k)){let Q7=T0.get(k),x6=T0.get(g);z0.bindFramebuffer(z.READ_FRAMEBUFFER,VK),z0.bindFramebuffer(z.DRAW_FRAMEBUFFER,kK);for(let d6=0;d6<B0;d6++){if(M6)z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Q7.__webglTexture,p,f0+d6);else z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Q7.__webglTexture,p);if(J7)z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,x6.__webglTexture,X0,V6+d6);else z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,x6.__webglTexture,X0);if(p!==0)z.blitFramebuffer(p0,u0,M0,P0,t0,X6,M0,P0,z.COLOR_BUFFER_BIT,z.NEAREST);else if(J7)z.copyTexSubImage3D(R6,X0,t0,X6,V6+d6,p0,u0,M0,P0);else z.copyTexSubImage2D(R6,X0,t0,X6,p0,u0,M0,P0)}z0.bindFramebuffer(z.READ_FRAMEBUFFER,null),z0.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(J7)if(k.isDataTexture||k.isData3DTexture)z.texSubImage3D(R6,X0,t0,X6,V6,M0,P0,B0,E6,x0,O6.data);else if(g.isCompressedArrayTexture)z.compressedTexSubImage3D(R6,X0,t0,X6,V6,M0,P0,B0,E6,O6.data);else z.texSubImage3D(R6,X0,t0,X6,V6,M0,P0,B0,E6,x0,O6);else if(k.isDataTexture)z.texSubImage2D(z.TEXTURE_2D,X0,t0,X6,M0,P0,E6,x0,O6.data);else if(k.isCompressedTexture)z.compressedTexSubImage2D(z.TEXTURE_2D,X0,t0,X6,O6.width,O6.height,E6,O6.data);else z.texSubImage2D(z.TEXTURE_2D,X0,t0,X6,M0,P0,E6,x0,O6);if(z.pixelStorei(z.UNPACK_ROW_LENGTH,J6),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,s6),z.pixelStorei(z.UNPACK_SKIP_PIXELS,m9),z.pixelStorei(z.UNPACK_SKIP_ROWS,o6),z.pixelStorei(z.UNPACK_SKIP_IMAGES,v8),X0===0&&g.generateMipmaps)z.generateMipmap(R6);z0.unbindTexture()},this.initRenderTarget=function(k){if(T0.get(k).__webglFramebuffer===void 0)v0.setupRenderTarget(k)},this.initTexture=function(k){if(k.isCubeTexture)v0.setTextureCube(k,0);else if(k.isData3DTexture)v0.setTexture3D(k,0);else if(k.isDataArrayTexture||k.isCompressedArrayTexture)v0.setTexture2DArray(k,0);else v0.setTexture2D(k,0);z0.unbindTexture()},this.resetState=function(){A=0,T=0,w=null,z0.reset(),j0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return YZ}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=e0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=e0._getUnpackColorSpace()}}var H6=(J,Q=0,Z=1)=>Math.max(Q,Math.min(Z,J)),l6=(J,Q,Z)=>J+(Q-J)*Z,w9=2*Math.PI,T9=(J)=>J.map(([Q,Z])=>[Math.round(H6(Q)*1000)/1000,Math.round(H6(Z)*1000)/1000]);function uG(J){let Q=2166136261;for(let Z of J)Q^=Z.charCodeAt(0),Q=Math.imul(Q,16777619);return(Q>>>0).toString(36)}function PJ(J){let Q=J;return()=>(Q=Q*1664525+1013904223>>>0)/4294967296}function Z9(J=Date.now()){return new Date(J+28800000).toISOString().slice(0,10)}var zJ=(J,Q,Z,W)=>Array.from({length:21},(H,$)=>{let K=w9*($/20-0.5);return[J-Z*Math.sin(K)+0.043*K/Math.PI,Q+W*Math.cos(K)]}),mG=[[0.01,0.12],[0.06,0.21],[0.2,0.97],[0.26,0.88],[0.4,0.14],...zJ(0.565,0.355,0.111,0.26),[0.735,0.19],[0.845,0.43],[0.975,0.145],[0.99,0.14]],cG=[[0.01,0.14],[0.1,0.42],[0.22,0.94],[0.278,0.97],[0.36,0.1],[0.445,0.14],[0.58,0.51],[0.65,0.48],[0.77,0.15],[0.815,0.085],[0.91,0.27],[0.99,0.19]],nG=[[0.01,0.13],[0.055,0.15],[0.175,0.83],[0.235,0.87],[0.35,0.38],[0.49,0.08],[0.585,0.15],[0.69,0.5],[0.75,0.38],[0.845,0.105],[0.99,0.225]],sG=[[0.015,0.24],[0.075,0.42],[0.18,0.91],[0.29,0.14],...zJ(0.429,0.348,0.085,0.207),[0.56,0.101],...zJ(0.706,0.26,0.083,0.17),[0.835,0.114],[0.93,0.27],[0.985,0.22]],oG=[[0.015,0.15],[0.17,0.67],[0.24,0.71],[0.39,0.16],[0.47,0.14],[0.58,0.405],[0.66,0.36],[0.76,0.155],[0.84,0.148],[0.92,0.272],[0.99,0.25]],iG=[[0.01,0.135],[0.135,0.9],[0.22,0.92],[0.285,0.19],[0.4,0.065],[0.53,0.49],[0.63,0.48],[0.695,0.1],[0.78,0.18],[0.84,0.36],[0.99,0.125]],aG=[[0.01,0.145],[0.088,0.28],[0.23,0.875],[0.31,0.85],[0.465,0.12],...zJ(0.65,0.31,0.13,0.22),[0.88,0.135],[0.99,0.26]],rG=[[0.015,0.21],[0.054,0.18],[0.2,0.83],[0.235,0.945],[0.28,0.935],[0.31,0.38],[0.43,0.14],[0.55,0.48],[0.6,0.62],[0.67,0.56],[0.755,0.05],[0.83,0.16],[0.965,0.33],[0.99,0.32]],rZ=[[0.01,0.156],[0.083,0.228],[0.199,0.941],[0.259,0.917],[0.382,0.187],[0.477,0.111]];for(let J=0;J<=31;J++){let Q=J/31*w9;rZ.push([0.544+0.078*Math.sin(Q),0.312-0.203*Math.cos(Q)])}rZ.push([0.66,0.166],[0.772,0.471],[0.899,0.19],[0.988,0.164]);var A9=[["island","海岛过山车","原版路线，坐上第一排，看看车厢怎样翻过回环。","island",rZ],["sky","云海大回环","翻过山峰，沿着湖面倒看一次天空。","alpine",mG],["amber","橘子海快线","落日前的最后一班车，记得看海。","sunset",cG],["star","星夜双环","两次翻转之后，整座山谷都亮了起来。","night",sG],["moss","薄荷森林","一段温柔的起伏，适合第一次坐车。","forest",oG],["blue","冰川来信","从积雪的山脊一路滑到冰湖边。","snow",nG],["sand","赤岩峡谷","钻进峡谷，再沿山脊冲上傍晚的云层。","desert",iG],["sea","海风邮局","单环航线。把一张车票寄给远方的朋友。","coast",aG],["plum","樱色山岚","冲过第二座山，赶在晚霞消失前到站。","bloom",rG]].map(([J,Q,Z,W,H],$)=>({id:J,name:Q,author:"Silent Star",official:!0,desc:Z,theme:W,points:T9(H),rides:0,stars:0,week:0,order:-$})),tG=new Set(A9.map((J)=>J.theme)),eG=(J)=>2.65+23*J;function JE(J){return Array.isArray(J)&&J.length>=5&&J.length<=144&&J.every((Q)=>Array.isArray(Q)&&Q.length===2&&Q.every((Z)=>Number.isFinite(Z)&&Z>=0&&Z<=1))}function QE(J){let Q=0,Z=null;for(let W=1;W<J.length;W++){let H=J[W][0]-J[W-1][0];if(H<0&&Z===null)Z=J[W-1][0];if(H>=0&&Z!==null){if(Z-J[W-1][0]>0.054)Q++;Z=null}}return Q}function IJ(J){if(!JE(J))throw Error("轨道点必须在画板内，数量为 5 至 144 个");let Q=T9(J),Z=Q.map(([L,I],v)=>new h((L-0.5)*68,eG(I),18*(v/(Q.length-1)-0.5)+4.86*Math.sin(L*w9))),W=new k9(Z,!1,"centripetal");W.arcLengthDivisions=1500;let H=W.getLength(),$=Math.min(1400,Math.ceil(H*5)),K=0,X=0,U=Array.from({length:$+1},(L,I)=>{let v=W.getPointAt(I/$),b=W.getTangentAt(I/$),f=new h(-b.y,b.x,0);if(f.lengthSq()<0.0001)f.set(0,1,0);f.normalize();let s=b.clone().cross(f).normalize();if(K=Math.max(K,v.y),!X&&I>=2&&I<$&&v.y>Z[0].y+1.5&&b.y<0)X=I/$*H;return{point:v,dir:b,up:f,side:s}});X=X||Math.min(H*0.175,9);let Y=(L)=>H6(L/H)*$,G=(L,I)=>{let v=Y(L),b=Math.floor(v);return U[b][I].clone().lerp(U[Math.min(b+1,$)][I],v-b)},N=(L)=>({point:G(L,"point"),dir:G(L,"dir").normalize(),up:G(L,"up").normalize(),side:G(L,"side").normalize()}),E=0.008333333333333333,q=[],V=0,R=5,O=0,D=-1,P="timeout",B=0;for(let L=0;L<5400;L++){let I=Y(V),v=Math.floor(I),b=U[v],f=U[Math.min(v+1,$)],s=l6(b.dir.y,f.dir.y,I-v),n=l6(b.point.y,f.point.y,I-v);if(O=Math.max(O,R),B=Math.max(B,V),q.push({s:V,v:R,h:n}),V>=H){P="finish";break}if(R<-0.16&&D<0)D=L;if(D>=0&&(V<=0||L-D>162)){P="rollback";break}if(V<X&&D<0)R=l6(R,8.43,0.190365);else R+=(-9.81*s-0.00196*R*Math.abs(R)-0.033*R)*E;V=H6(V+R*E,0,H)}let C=(q.length-1)*E,A=(L)=>{let I=H6(L/E,0,q.length-1),v=Math.floor(I),b=q[v],f=q[v+1]||b;return{s:l6(b.s,f.s,I-v),v:l6(b.v,f.v,I-v),h:l6(b.h,f.h,I-v)}},T=H>=25&&H<=260&&Q.at(-1)[0]-Q[0][0]>0.44&&U.every((L)=>L.point.y>1),w=P==="finish"&&T,l=w&&C>=6.5,_=[0.27,0.55,0.83].map((L)=>Math.round(L*C*1000)/1000);return{ok:w,valid:T,photo:l,targets:_,lift:X,path:U,at:N,frame:A,duration:C,outcome:P,top:K,length:H,peak:Math.round(O*3.6),turn:D*E,far:B,loops:QE(Q),points:Q}}function v$(J){return Math.round(1000*H6(1-Math.abs(Math.round(J*1000))/850))}var tZ=6,k7=245,wJ=70;function V8(J=k7,Q=Z9()){let Z=Math.floor(Date.parse(Q+"T00:00:00Z")/86400000)%5,W=T9([[0.015,0.13],[0.085,0.26],[0.205,0.82+0.032*Z],[0.27,0.8+0.032*Z],[0.375,0.136],[0.49,0.115],[0.66,(J/10-2.65)/23],[0.84,0.145],[0.945,0.096],[0.985,0.102]]);return W[tZ][1]=(J/10-2.65)/23,{id:"repair-"+Q,name:"救救第二个坡",author:"今日修轨",theme:["alpine","sunset","forest","coast","bloom"][Z],points:W,repair:J,day:Q}}function f$(J){let Q=wJ,Z=k7;while(Z-Q>1){let W=Q+Z>>1;if(IJ(V8(W,J).points).ok)Q=W;else Z=W}return Q}function y7(J){let Q=[1,J.name,J.theme,J.points.map(([W,H])=>[Math.round(W*1000),Math.round(H*1000)]),J.parent||""],Z=new TextEncoder().encode(JSON.stringify(Q));return"RIDE1-"+btoa(String.fromCharCode(...Z)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=/g,"")}function TJ(J,{repair:Q=!1}={}){let Z=J.trim();if(!/^RIDE1-[a-zA-Z0-9_-]{12,3000}$/.test(Z))throw Error("请输入以 RIDE1- 开头的完整地图码");let W,H,$,K,X;try{let G=Uint8Array.from(atob(Z.slice(6).replace(/-/g,"+").replace(/_/g,"/")),(N)=>N.charCodeAt(0));[W,H,$,K,X]=JSON.parse(new TextDecoder("utf8",{fatal:!0}).decode(G))}catch{throw Error("地图码不完整，请重新复制")}if(W!==1||typeof H!=="string"||!H.trim()||[...H].length>20||typeof X!=="string"||X.length>40||!tG.has($)||!Array.isArray(K)||K.length>144||K.length<5||!K.every((G)=>Array.isArray(G)&&G.length===2&&G.every((N)=>Number.isInteger(N)&&N>=0&&N<=1000)))throw Error("这份地图的版本或数据有误");let U=K.map((G)=>G.map((N)=>N/1000)),Y=IJ(U);if(Q){if(!Y.valid||Y.ok)throw Error("这张求修图不需要维修或轨道不合法");return{name:H,theme:$,points:U,parent:X,id:"help",help:!0}}if(!Y.ok)throw Error("轨道没有通过试乘，请检查地图码");return{name:H,theme:$,points:U,parent:X,id:"import-"+uG(JSON.stringify([U,H,$])),author:"地图码导入",imported:!0,desc:"从分享的地图码还原。作者身份未验证。",rides:0,stars:0,week:0,order:0}}var AJ={island:["海岛","#93d9e6","#fff2d2","#ffbe48","#a0cccd","#78a39f","#59877c","#34a4a6","#87d1bc","#437d53","#19524c","#fcf4d7"],alpine:["云海","#8ad7e1","#fff1c1","#ffba44","#a6cacc","#6cabb1","#39828a","#3c989a","#80c5af","#436f61","#185054","#f8f5de"],sunset:["落日","#ff9471","#ffe0a2","#ffeca6","#ed9672","#cf7159","#a45553","#ea8862","#ffbd83","#80505b","#432f45","#ffd293"],night:["星空","#182758","#736da0","#fff3ba","#6763a0","#484e8d","#364879","#365386","#649eb1","#244366","#132644","#9aa4d2"],forest:["青山","#8edcc9","#fff5c1","#fff5c4","#9fc695","#68a580","#448d68","#86ba8b","#b3db93","#2b7a5b","#135747","#eff6c2"],snow:["冰川","#83b9dc","#f4efe1","#fff4c3","#bcd8e7","#83b2cb","#4f809f","#6ca4b7","#cae4ea","#44778d","#1d516b","#fdf9ef"],desert:["赤岩","#76cbd9","#ffd694","#fff1bd","#eca468","#ce6d46","#ab5234","#b2764b","#f7b657","#93442b","#582f2d","#ffce92"],coast:["海风","#6dbedb","#fff3d0","#ffcf64","#98c9cf","#69aab6","#498496","#2d94ae","#61c2c7","#42796e","#185568","#ffefc9"],bloom:["晚樱","#ebabbb","#ffdab5","#ffefb3","#db939d","#b97b8b","#8b627c","#a77989","#f2abb0","#704c6f","#413354","#f9d7ca"]};function k8(J){let[Q,Z,W,H,$,K,X,U,Y,G,N,E]=AJ[J];return{label:Q,sky:Z,haze:W,sun:H,far:$,mid:K,near:X,water:U,shore:Y,green:G,ink:N,snow:E}}function ZE(J){let Q=[J[0]];for(let Z=0;Z<J.length-1;Z++){let W=J[Z-1]||J[Z],H=J[Z],$=J[Z+1],K=J[Z+2]||$,X=Math.ceil(Math.hypot($[0]-H[0],$[1]-H[1])/2)+2;for(let U=1;U<=X;U++){let Y=U/X,G=Y*Y,N=G*Y;Q.push([0,1].map((E)=>H[E]*(2*N-3*G+1)+$[E]*(-2*N+3*G)+0.435*(($[E]-W[E])*(N-2*G+Y)+(K[E]-H[E])*(N-G))))}}return Q}function WE(J,Q=1.75){let Z=[J[0]],W=0;for(let H=1;H<J.length;H++){let $=J[H-1],K=J[H],X=Math.hypot(K[0]-$[0],K[1]-$[1]);for(let U=Q-W;U<X;U+=Q)Z.push([l6($[0],K[0],U/X),l6($[1],K[1],U/X)]);W=(W+X)%Q}return Z}function B8(J,Q,Z="small",W=null){let H=J.clientWidth||J.width||900,$=J.clientHeight||J.height||420;if(H<10||$<10)return;let K=Math.max(1.25,Math.min(2.3,window.devicePixelRatio||1)),X=Z==="hero",U=X&&H/$<1.6;if(Z==="export")H=J.width,$=J.height,K=1;J.width=Math.round(H*K),J.height=Math.round($*K);let Y=J.getContext("2d"),G=380,N=G*H/$;Y.scale(J.width/N,J.height/G);let E=k8(Q.theme),q=Q.theme==="night",V=Q.theme==="coast",R=Q.theme==="desert",O=Q.theme==="forest",D=Q.theme==="snow",P=Q.theme==="sunset",B=Q.theme==="bloom",C=PJ(983+Object.keys(AJ).indexOf(Q.theme)*501),A=(S,x)=>l6(S,x,C()),T=q?"#d2e8f0":E.snow,w=(S,x,M,F,y)=>{Y.fillStyle=S,Y.fillRect(x,M,F,y)};function l(S,x,M,F,y=M){Y.fillStyle=F,Y.beginPath(),Y.ellipse(S,x,M,y,0,0,w9),Y.fill()}function _(S,x,M=1,F=!1){Y.beginPath(),Y.moveTo(...S[0]);for(let y=1;y<S.length;y++)Y.lineTo(...S[y]);if(F)Y.closePath(),Y.fillStyle=x,Y.fill();else Y.strokeStyle=x,Y.lineWidth=M,Y.stroke()}let L=(S,x)=>_(S,x,0,!0),I=(S,x,M,F,y)=>{let a=Y.createLinearGradient(S,x,M,F);return y.forEach(([u,m])=>a.addColorStop(u,m)),a},v=U?127:0,b=U?0.67:1,f=X&&!U?N*0.32:0,s=N-f;Y.save(),Y.translate(0,v),Y.scale(1,b),w(I(0,-5,0,245,[[0,E.sky],[1,E.haze]]),0,-220,N,700);let n=f+s*(X?0.685:q?0.68:P?0.55:V?0.275:O?0.71:0.6),Z0=X?91:q?94:P?124:100,t=X?45:q?45:P?78:52;if(l(n,Z0,t*1.6,E.sun+"16"),l(n,Z0,t*1.25,E.sun+"1a"),l(n,Z0,t,E.sun),q){for(let S=0;S<134;S++){let x=A(0,N),M=A(0,185);l(x,M,A(0.45,1.8),"#fff8dab5")}for(let S=0;S<4;S++){let x=A(0,N-80),M=A(5,110);_([[x,M+33],[x+98,M]],I(x,M+33,x+98,M,[[0,"#fff3cc"],[1,"#fff3cc00"]]),1.6)}for(let S=0;S<9;S++)l(n+A(-24,23),Z0+A(-23,26),A(2,8),"#ebdba1aa")}function E0(S,x,M){Y.save(),Y.translate(S,x),Y.scale(M,M),Y.fillStyle=q?"#c6bdd534":"#fffce0e5",Y.beginPath(),Y.moveTo(-80,0),Y.quadraticCurveTo(-71,-6,-49,-6),Y.quadraticCurveTo(-42,-18,-26,-15),Y.bezierCurveTo(-13,-41,11,-44,23,-19),Y.quadraticCurveTo(36,-22,45,-9),Y.quadraticCurveTo(62,-10,73,-1),Y.closePath(),Y.fill(),w(q?"#d4b9d127":"#fff9e7cd",43,5,62,2),w(q?"#d4b9d127":"#fff9e7b0",-91,7,71,2),Y.restore()}for(let S=0;S<8;S++)E0(A(0,N),A(30,170),A(0.42,1.19));E0(f+0.42*s,71,X?0.98:0.79),E0(f+0.88*s,123,0.61);function O0(S,x,M,F,y,a=!1){let u=M*A(0.85,1.43),m=275,U0=[[S-u,m],[S-u*0.64,x+M*0.65],[S-u*0.54,x+M*0.58],[S-u*0.27,x+M*0.225],[S-u*0.19,x+M*0.205],[S-u*0.055,x+M*0.028],[S,x]],H0=[[S+u*0.08,x+M*0.087],[S+u*0.12,x+M*0.089],[S+u*0.31,x+M*0.29],[S+u*0.38,x+M*0.31],[S+u*0.65,x+M*0.64],[S+u*1.05,m]];if(R){L([[S-u,m],[S-0.48*u,x+0.54*M],[S-0.405*u,x+M*0.48],[S-0.32*u,x+3],[S+0.055*u,x],[S+0.155*u,x+M*0.45],[S+0.23*u,x+M*0.52],[S+0.26*u,x+M*0.62],[S+u*0.83,m]],F),L([[S,x],[S+0.055*u,x],[S+0.155*u,x+0.45*M],[S+0.24*u,x+0.57*M],[S+0.83*u,m],[S+0.36*u,m],[S-0.018*u,x+0.6*M]],y);for(let k0=0;k0<9;k0++)w(y+"66",S+A(-0.31,0.036)*u,x+A(0.04,0.3)*M,A(2,6),A(0.14,0.29)*M);return}if(O||V||P||B){Y.fillStyle=F,Y.beginPath(),Y.moveTo(S-u,m),Y.bezierCurveTo(S-u*0.59,x+100,S-u*0.23,x-15,S+12,x+26),Y.bezierCurveTo(S+u*0.43,x+42,S+u*0.65,m-14,S+u,m),Y.fill();return}if(L([...U0,...H0],F),L([[S,x],...H0,[S+0.17*u,m],[S-0.045*u,x+M*0.43],[S+0.062*u,x+0.215*M]],y),L([[S-u*0.27,x+M*0.23],[S-u*0.24,x+M*0.44],[S-u*0.72,x+M*0.85]],y+"72"),a)L([...U0.slice(3),...H0.slice(0,3),[S+u*0.14,x+M*0.196],[S+u*0.17,x+M*0.31],[S+u*0.041,x+M*0.157],[S-u*0.06,x+0.34*M],[S-u*0.045,x+0.175*M],[S-u*0.185,x+0.29*M],[S-u*0.15,x+0.19*M]],E.snow),L([[S,x],[S+0.08*u,x+0.087*M],[S+0.12*u,x+0.089*M],[S+0.31*u,x+0.29*M],[S+0.14*u,x+0.196*M],[S+0.17*u,x+0.31*M],[S+0.041*u,x+0.157*M]],q?"#c3bfd9":D?"#d4e9f1":"#d6e6de")}for(let S=-1;S<10;S++){let x=A(102,185);O0(N*S/8,x,277-x,E.far,E.mid,!0)}O0(f+s*0.432,X?80:121,196,E.mid,E.near,!0),O0(f+s*0.823,X?50:77,220,E.mid,E.near,!0);for(let S=-1;S<10;S++){let x=A(150,222);O0(N*S/8+32,x,271-x,E.near,E.green,!1)}let w0=V||P?212:236;w(I(0,w0,0,G,[[0,E.shore],[1,E.water]]),0,w0,N,G);for(let S=0;S<N*0.27;S++){let x=A(0,N),M=A(w0,G),F=Math.abs(x-n)<(M-w0)*0.42+22;w(F?E.sun+"c0":E.snow+"92",x,M,A(3,31),A(0.6,2.4))}function c0(S,x,M,F){if(Y.save(),Y.translate(S,x),Y.scale(M/80,M/80),w(F,-1.9,-32,3.8,33),R){w(F,-4,-77,8,77),l(0,-75,4,F);for(let y of[-1,1]){let a=y<0?-57:-46;_([[0,a+21],[14*y,a+17],[14*y,a]],F,7)}}else if(B)l(0,-38,20,F),l(17,-34,12,F),l(-14,-35,14,F),l(-9,-46,16,E.shore),l(7,-51,14,E.shore),l(12,-38,10,E.shore);else if(L([[-19,-10],[-11,-26],[-16,-24],[-7,-44],[-11,-42],[0,-80],[11,-42],[7,-44],[16,-24],[11,-26],[19,-10]],F),L([[0,-80],[11,-42],[7,-44],[16,-24],[11,-26],[19,-10],[1,-14]],"#122f391f"),D)L([[-11,-42],[0,-80],[11,-42],[3,-50],[0,-45],[-4,-53]],E.snow);Y.restore()}function q6(S,x,M,F,y,a,u){let m=(x-S)/95,U0=[];for(let H0=0;H0<=95;H0++){let k0=H0/95,b0=S+m*H0,$0=Math.max(0,Math.sin(k0*Math.PI)),F0=M-F*(0.35+0.65*k0)*$0+Math.cos(k0*10)*$0*9+A(-2,2);if(U0.push([b0,F0]),C()<a)c0(b0,F0+3,A(7,31)*$0+0.7,u)}L([...U0,[x,M+1],[S,M+1]],y),w(E.snow+"a6",S,M+2,x-S,1.75)}q6(-50,f+s*0.32,w0+18,40,E.green,0.8,E.green),q6(f+s*0.687,N+124,w0+35,46,E.green,0.85,E.green);function J0(S,x,M){Y.save(),Y.translate(S,x),Y.scale(M,M),L([[-15,0],[16,0],[10,5],[-10,5]],E.ink),_([[1,-30],[1,1]],E.ink,1.4),L([[0,-29],[-13,-3],[0,-3]],"#fff9e4"),L([[4,-22],[13,-3],[4,-3]],"#ffca77"),w("#fff9e499",-22,7,40,1.5),Y.restore()}if(!R)J0(f+s*0.66,w0+36,0.64),J0(f+s*0.345,w0+11,0.37);function d(S,x,M){Y.save(),Y.translate(S,x),Y.scale(M,M),Y.fillStyle=q?"#ffca68":"#ec5333",Y.beginPath(),Y.moveTo(-5,13),Y.bezierCurveTo(-31,-11,-21,-33,0,-33),Y.bezierCurveTo(21,-33,31,-11,5,13),Y.fill();for(let F of[-1,1])Y.save(),Y.scale(F,1),Y.fillStyle="#ffefbb",Y.beginPath(),Y.moveTo(2,12),Y.bezierCurveTo(9,0,11,-24,0,-33),Y.bezierCurveTo(16,-30,18,-5,4,12),Y.fill(),_([[5,12],[3,19]],E.ink,1.1),Y.restore();w(E.ink,-4,18,8,6),w("#ffb346",-4,18,8,2),Y.restore()}if(X||O||B||R)d(f+s*0.475,42,X?0.86:0.74);for(let S=0;S<6;S++){let x=f+s*0.58+A(-41,53),M=A(24,69);Y.strokeStyle=E.ink,Y.lineWidth=A(1.3,2.3),Y.beginPath(),Y.moveTo(x-7,M-3),Y.quadraticCurveTo(x-1,M-3,x,M+1),Y.quadraticCurveTo(x+1,M-3,x+7,M-4),Y.stroke()}if(V||P){let S=f+s*0.79,x=w0+7;L([[S-10,x],[S-5,x-57],[S+5,x-57],[S+10,x]],"#fff5d7");for(let M=0;M<2;M++)w("#de4c30",S-8,x-19-M*22,16,9);w(E.ink,S-9,x-61,18,5),w("#ffe68f",S-6,x-74,12,13),L([[S-11,x-73],[S,x-84],[S+11,x-73]],E.ink)}let r=(S)=>332+13*Math.sin(S*0.018)+7*Math.cos(S*0.032),c=[];for(let S=0;S<=140;S++){let x=N*S/140;c.push([x,r(x)+A(-2,2)])}L([...c,[N,390],[0,390]],E.green);for(let S=0;S<N/7;S++){let x=A(0,N);c0(x,r(x)+A(0,12),A(12,67),S%3?E.green:E.near)}for(let S=0;S<7;S++){let x=f+s*(0.802+S*0.018),M=r(x)-4-A(0,11);w(q?"#826e76":"#fff0b9",x,M,13,9),L([[x-3,M],[x+5,M-8],[x+16,M]],q?"#d48665":"#ae472f"),w(q?"#ffd67b":E.ink,x+4,M+2,4,5)}let Q0=X&&!U?N*0.276:-N*0.035,W0=X&&!U?N*0.769:N*1.07,Y0=X?284:Z==="live"?Math.min(260,N*0.68):260,g0=X?320:Z==="live"?190+Y0*0.46:315,z=WE(ZE(Q.points.map(([S,x])=>[Q0+S*W0,g0-Y0*x]))),d0=q?"#142442":R||P?"#60363b":"#164450";Y.lineCap="round",Y.lineJoin="round";let A0=null;for(let S=10;S<z.length-5;S+=3){let[x,M]=z[S],F=z[S+3][0]-z[S-3][0],y=z[S+3][1]-z[S-3][1];if(F<1.4||M>r(x)-16||A0&&x<A0[0]+32)continue;if(Math.abs(y)>4&&A0&&x<A0[0]+49)continue;let a=r(x)+9,u=(a-M)*0.07;if(A0&&x-A0[0]<69){let[m,U0]=A0;if(a-22>Math.max(M,U0))_([[x,M],[m,r(m)+5]],d0+"c9",1.8),_([[m,U0],[x,a]],d0+"c9",1.8)}_([[x-u,a],[x,M+3],[x+u,a]],d0,3.5),_([[x,M+4],[x,a]],d0,2.15);for(let m=M+35;m<a;m+=36){let U0=(m-M)*0.07;_([[x-U0,m],[x+U0,m]],d0,1.7)}w(d0,x-u-4,a-4,u*2+8,6),A0=[x,M]}function h0(S){let x=z[Math.max(S-2,0)],M=z[Math.min(S+2,z.length-1)];return Math.atan2(M[1]-x[1],M[0]-x[0])}let z0=(S,x)=>S.map(([M,F],y)=>[M-Math.sin(h0(y))*x,F+Math.cos(h0(y))*x]),Z6=z0(z,6),T0=z0(z,-5);_(Z6,d0,5.5),_(Z6,q?"#ff914c":"#cd3e20",3.2);for(let S=0;S<z.length;S+=5)_([Z6[S],T0[S]],q?"#ffe895":"#9c3923",2.6);if(_(z,q?"#fc6938":"#ee4b23",5.5),_(T0,d0,6),_(T0,"#ffb43f",3.9),_(T0,"#ffe18a",1.3),q)for(let S=0;S<z.length;S+=13)l(Z6[S][0],Z6[S][1],1.85,"#ffed9a");function v0(S){let x=S===null?z.findIndex(([F,y],a)=>a>10&&F>Q0+W0*(q?0.252:R?0.266:0.305)&&y>93&&h0(a)>0.3):Math.floor(S*(z.length-1));if(x<0)x=Math.floor(z.length*0.28);let M=X?1.04:1.07;for(let F=3;F>=0;F--){let y=x-Math.round(F*30*M/1.75);if(!z[y])continue;let[a,u]=z[y];Y.save(),Y.translate(a,u),Y.rotate(h0(y)),Y.translate(0,-6),Y.scale(M,M);for(let m of[-1,1]){let U0=m*6.1,H0=["#178f8d","#fbd35c","#fff6df","#ee5834"][(F+m+1)%4];if(_([[U0,-17],[U0+m*6,-23],[U0+m*(F%2?7:11),-30]],d0,2.5),l(U0+m*(F%2?7:11),-30,2.1,"#ffca84"),l(U0,-14,5.3,H0,8),l(U0,-24,5.4,d0,5.8),l(U0+2,-23,4,"#ffbc76",4.2),l(U0+3.5,-24,0.85,d0),(F+m+1)%3===0)w("#db3b20",U0-5,-29,12,3)}for(let m of[-8,8])l(m,-2.4,4.15,d0),l(m,-2.4,1.7,"#fcdd95");L([[-15,-16],[16,-16],[13,-4],[-12,-4]],d0),L([[-13,-15],[14,-15],[11,-6],[-10,-6]],F%2?"#ffc141":"#ed4d20"),w("#fff0bd",-14,-16,28,2),l(2,-10.6,2.9,"#fff2af"),Y.restore()}}if(Z!=="live")v0(W);for(let S=0;S<N/16;S++){let x=A(0,N);c0(x,380+A(4,33),A(40,90),C()>0.75?E.green:E.ink)}for(let S=0;S<10;S++)c0(N-S*14+A(-4,4),410,Math.max(50,184-12*S+A(-22,21)),E.ink);if(!X||U)for(let S=0;S<8;S++)c0(S*15,410,Math.max(49,140-11*S+A(-15,20)),E.ink);let B6=[];for(let S=0;S<=90;S++)B6.push([S*N/90,363+Math.cos(S*0.17)*9+A(-4,4)]);if(L([...B6,[N,410],[0,410]],E.ink),Y.restore(),X&&!U)w(I(0,0,N*0.5,0,[[0,"#fff4d8"],[0.275,"#fff4d8fa"],[0.54,"#fff4d8e8"],[0.8,"#fff4d845"],[1,"#fff4d800"]]),0,0,N,G);if(U)w(I(0,0,0,180,[[0,"#fff4d8"],[0.61,"#fff4d8f9"],[1,"#fff4d800"]]),0,0,N,G);if(Z==="live"){let S=document.createElement("canvas");S.width=J.width,S.height=J.height,S.getContext("2d").drawImage(J,0,0);let x=(M)=>{Y.save(),Y.resetTransform(),Y.drawImage(S,0,0),Y.restore(),v0(M)};return v0(W),x}if(Z!=="live"){let S=J.ownerDocument.createElement("canvas");S.width=160,S.height=160;let x=S.getContext("2d"),M=x.createImageData(160,160);for(let F=0;F<M.data.length;F+=4){let y=C()>0.5?0:255;M.data[F]=M.data[F+1]=M.data[F+2]=y,M.data[F+3]=A(0,X?14:18)}x.putImageData(M,0,0),Y.resetTransform(),Y.fillStyle=Y.createPattern(S,"repeat"),Y.fillRect(0,0,J.width,J.height)}}var HE={logo:'<path d="M2 20C6 20 5 3 9 4s3.5 14 9 13c6.5-1.2 2-8-1.5-5.5C12 15 18 20 22 20M3 22h18M7 12v7M11 9v10M14 16v3"/>',grid:'<path d="m2 6 6-3 8 3 6-3v15l-6 3-8-3-6 3zM8 3v15M16 6v15"/>',compass:'<circle cx="12" cy="12" r="9.4"/><path d="m16 8-2.7 5.3L8 16l2.7-5.3z"/>',flag:'<path d="M5 21V4c4-4 9 3 15 0v10c-6 3-11-4-15 0"/>',cup:'<path d="M6 4h12v4c0 11-12 11-12 0zM6 6H2v1q0 5 5 5m11-6h4v1q0 5-5 5M12 16v4m-5 1h10"/>',ticket:'<path d="M4 5h16a2 2 0 0 1 2 2v2a3 3 0 0 0 0 6v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-2a3 3 0 0 0 0-6V7a2 2 0 0 1 2-2Zm11 0v2m0 4v2m0 4v2"/>',draw:'<path d="M3 21l1.1-5.5L16.7 3a2.2 2.2 0 0 1 3.2 0L21 4.1a2.2 2.2 0 0 1 0 3.2L8.5 19.9 3 21Zm11-15 4 4M4 16l4 4"/>',star:'<path d="m12 2 3.1 6.35L22 9.4l-5 4.9 1.17 6.9L12 18l-6.17 3.2L7 14.3 2 9.4l6.9-1.05z"/>',heart:'<path d="M20.7 5.75C18.4 3.3 14 3.5 12 6.7c-2-3.2-6.4-3.4-8.7-.95-3.7 4 .6 9.35 8.7 15 8.1-5.65 12.4-11 8.7-15Z"/>',play:'<path d="M6 4.9a1.45 1.45 0 0 1 2.2-1.25l12 7.1a1.45 1.45 0 0 1 0 2.5l-12 7.1A1.45 1.45 0 0 1 6 19.1Z" fill="currentColor" stroke="none"/>',pause:'<path d="M8 4v16m8-16v16" stroke-width="5"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',down:'<path d="m5 9 7 7 7-7"/>',back:'<path d="M20 12H4m7-7-7 7 7 7"/>',advance:'<path d="M4 12h16m-7-7 7 7-7 7"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',speed:'<path d="M4 19A10 10 0 1 1 20 19H4Zm8-5 5-6M4 12h1m14 0h1M12 6V5"/><circle cx="12" cy="14" r="1.5"/>',loop:'<path d="M1 19c7 0 18-2 18-9a7 7 0 1 0-14 0c0 7 11 9 18 9"/>',camera:'<path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/>',search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 10.5 6-4m-6 7 6 4"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',check:'<path d="m4 12 5 5L20 6"/>',repeat:'<path d="M3 5v6h6M3 11a9 9 0 1 1 .8 5"/>',save:'<path d="M12 3v11m-5-5 5 5 5-5M3 15v3a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-3"/>',add:'<path d="M12 4v16M4 12h16"/>',minus:'<path d="M4 12h16"/>',person:'<circle cx="12" cy="7.5" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',mountain:'<path d="M2 20 12 3l10 17zM8 10l2.5 2 2-2 3 1"/>',sparkle:'<path d="M10 4q.5 8 8 9-7.5 1-8 9-.5-8-8-9 7.5-1 8-9ZM19 2v6m-3-3h6"/>',eye:'<path d="M2 12S6 5 12 5s10 7 10 7-4 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',edit:'<path d="M3 6h6m5 0h7M3 18h12m4 0h2M3 12h3m4 0h11"/><circle cx="12" cy="6" r="2.25"/><circle cx="8" cy="12" r="2.25"/><circle cx="17" cy="18" r="2.25"/>',import:'<path d="M8 7V4h12v16H8v-3M2 12h13m-5-5 5 5-5 5"/>',redo:'<path d="M3 10h11c9 0 9 10 0 10h-2M9 4l-6 6 6 6"/>',trash:'<path d="M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-7 4v6m4-6v6"/>'},G0=(J,Q=19,Z=!1)=>`<svg class="ic ic-${J}" width="${Q}" height="${Q}" aria-hidden="true" viewBox="0 0 24 24" fill="${Z?"currentColor":"none"}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${HE[J]||""}</svg>`,a0=(J)=>String(J??"").replace(/[&<>"']/g,(Q)=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;","'":"&#39;"})[Q]),S9=(J)=>J.toLocaleString("zh-CN");function Y1(J,Q=26){let Z=[...J].reduce(($,K)=>$+K.codePointAt(0),0),W=["#FDC95F","#91D0BE","#FFC0A4","#9CB6E2","#EC9B7E","#BED09B","#DEB1CF","#A6D3D7"],H=["#263f3f","#995037","#483637","#d17e49","#243d51"][Z%5];return`<svg width="${Q}" height="${Q}" viewBox="0 0 40 40" aria-hidden="true" class="avatar"><circle cx="20" cy="20" r="20" fill="${W[Z%8]}"/><path d="M6 40q4-13 14-13t14 13" fill="${H}"/><ellipse cx="20" cy="20" rx="12" ry="12.2" fill="#ffe3bb"/><path d="${Z%3===0?"M7 21Q4 6 18 6Q36 4 33 23L26 13Q17 21 7 21":Z%3===1?"M7 22Q3 7 14 7Q30 1 33 19L25 15 24 18 19 14 17 17 10 16Z":"M7 22Q7 5 21 6Q33 6 33 22L28 20 26 13Q20 18 11 17L10 22Z"}" fill="${H}"/><g fill="#283435"><circle cx="15" cy="21" r="1.45"/><circle cx="25" cy="21" r="1.45"/></g><path d="M18 25q2 2 4 0" fill="none" stroke="#784132" stroke-width="1.4" stroke-linecap="round"/>${Z%2?'<path d="M9 14q0-10 11-10t12 10Z" fill="#c04930"/><path d="M7 14h25" stroke="#fff7d6" stroke-width="3" stroke-linecap="round"/>':""}</svg>`}function h$(J,Q=!1){let Z=J[0].index!==null,W=new Set(Object.keys(J[0].attributes)),H=new Set(Object.keys(J[0].morphAttributes)),$={},K={},X=J[0].morphTargetsRelative,U=new r6,Y=0;for(let G=0;G<J.length;++G){let N=J[G],E=0;if(Z!==(N.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let q in N.attributes){if(!W.has(q))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have compatible attributes; make sure "'+q+'" attribute exists among all geometries, or in none of them.'),null;if($[q]===void 0)$[q]=[];$[q].push(N.attributes[q]),E++}if(E!==W.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of attributes."),null;if(X!==N.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let q in N.morphAttributes){if(!H.has(q))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+".  .morphAttributes must be consistent throughout all geometries."),null;if(K[q]===void 0)K[q]=[];K[q].push(N.morphAttributes[q])}if(Q){let q;if(Z)q=N.index.count;else if(N.attributes.position!==void 0)q=N.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". The geometry must have either an index or a position attribute"),null;U.addGroup(Y,q,G),Y+=q}}if(Z){let G=0,N=[];for(let E=0;E<J.length;++E){let q=J[E].index;for(let V=0;V<q.count;++V)N.push(q.getX(V)+G);G+=J[E].attributes.position.count}U.setIndex(N)}for(let G in $){let N=y$($[G]);if(!N)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" attribute."),null;U.setAttribute(G,N)}for(let G in K){let N=K[G][0].length;if(N===0)break;U.morphAttributes=U.morphAttributes||{},U.morphAttributes[G]=[];for(let E=0;E<N;++E){let q=[];for(let R=0;R<K[G].length;++R)q.push(K[G][R][E]);let V=y$(q);if(!V)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" morphAttribute."),null;U.morphAttributes[G].push(V)}}return U}function y$(J){let Q,Z,W,H=-1,$=0;for(let Y=0;Y<J.length;++Y){let G=J[Y];if(Q===void 0)Q=G.array.constructor;if(Q!==G.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(Z===void 0)Z=G.itemSize;if(Z!==G.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(W===void 0)W=G.normalized;if(W!==G.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(H===-1)H=G.gpuType;if(H!==G.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;$+=G.count*Z}let K=new Q($),X=new g6(K,Z,W),U=0;for(let Y=0;Y<J.length;++Y){let G=J[Y];if(G.isInterleavedBufferAttribute){let N=U/Z;for(let E=0,q=G.count;E<q;E++)for(let V=0;V<Z;V++){let R=G.getComponent(E,V);X.setComponent(E+N,V,R)}}else K.set(G.array,U);U+=G.count*Z}if(H!==void 0)X.gpuType=H;return X}var{sin:SJ,cos:G1,PI:x$}=Math,h7=(...J)=>new h(...J);var U1=(J,Q=0,Z=0,W=0)=>{let H=new i7;return H.position.set(Q,Z,W),J.add(H),H};function $E(J){J.style.cursor="grab";let Q=new GJ,Z=new b6(56,1,0.019,780),W=new aZ({canvas:J,antialias:!0,alpha:!0}),H=new MJ(16775918,11648221,1.64),$=new VJ(16773331,2.21);$.position.set(-8,14,6),Q.add(H,$);let K={el:J,scene:Q,cam:Z,gl:W,sun:$,hemi:H,render(){W.render(Q,Z)},pan:{az:0.601,el:0.484,z:1},zoom:1,yaw:0.601,pitch:0.484},X=!1;function U(){let Y=J.clientWidth||innerWidth,G=J.clientHeight||innerHeight,N=Math.min(devicePixelRatio,1.6,Math.sqrt(2100000/(Y*G)));if(!X&&Y===K.w&&G===K.h&&N===K.ratio)return;X=!1,K.ratio=N,W.setDrawingBufferSize(Y,G,N),Z.aspect=Y/G,Z.updateProjectionMatrix(),Object.assign(K,{w:Y,h:G})}return U(),K.resize=U,K.photoSize=()=>{X=!0,W.setDrawingBufferSize(Math.min(432,Math.round(560*Z.aspect)),Math.min(560,Math.round(432/Z.aspect)),1)},K.look=(Y,G,N,E=h7(),q=35)=>{let V=1-Math.exp(-Y*10);K.yaw=l6(K.yaw,K.pan.az,V),K.pitch=l6(K.pitch,K.pan.el,V),K.zoom=l6(K.zoom,K.pan.z,V);let{w:R,h:O,yaw:D,pitch:P,zoom:B}=K;Z.position.set(SJ(D)*G1(P),SJ(P),G1(D)*G1(P)).multiplyScalar(q/B).add(E),Z.lookAt(E),Z.updateProjectionMatrix(),Z.updateMatrixWorld()},K.orbit=(Y,G=-0.235,N=1.493)=>{let E=new Map,q=null,V=0,R=(D)=>new y0(D.clientX,D.clientY),O=()=>[...E.values()][0].distanceTo([...E.values()][1]);J.onpointerdown=(D)=>{if(J.setPointerCapture(D.pointerId),E.set(D.pointerId,R(D)),q=E.size===1?R(D):null,E.size===2)V=O()},J.onpointermove=(D)=>{if(!E.has(D.pointerId))return;let P=R(D).sub(E.get(D.pointerId));if(E.set(D.pointerId,R(D)),E.size===2){let B=O();K.pan.z=H6(K.pan.z*B/Math.max(1,V),0.55,3.35),V=B}else K.pan.az-=P.x*0.008,K.pan.el=H6(K.pan.el+P.y*0.006,G,N)},J.onpointerup=(D)=>{if(q&&q.distanceTo(R(D))<6&&Y)Y(D);E.delete(D.pointerId)},J.onpointercancel=(D)=>E.delete(D.pointerId),J.onwheel=(D)=>{D.preventDefault(),K.pan.z=H6(K.pan.z*Math.exp(-H6(D.deltaY,-160,160)*0.00181),0.55,3.35)}},K}function jJ(J,Q,Z){if(!window.WebGL2RenderingContext||!J.getContext("webgl2",{antialias:!0,alpha:!0}))return KE(J,Q,Z);let W=new Map,H=new Q9,$=new D8(1,16,10),K=new Map;function X(J0,d){let r=J0+"/"+d;if(!K.has(r))K.set(r,new q8(d,1,1,J0));return K.get(r)}let U=(J0)=>{if(J0?.isMaterial)return J0;if(!W.has(J0))W.set(J0,new O8({color:J0,roughness:0.73,metalness:0.04}));return W.get(J0)};function Y(J0,d,r,c=0,Q0=0,W0=0){let Y0=new y6(d,U(r));return Y0.position.set(c,Q0,W0),J0.add(Y0),Y0.castShadow=Y0.receiveShadow=!0,Y0}function G(J0,d,r,c,Q0,W0,Y0,g0){let z=Y(J0,H,d,r,c,Q0);return z.scale.set(W0,Y0,g0),z}function N(J0,d,r,c,Q0,W0,Y0=W0,g0=W0){let z=Y(J0,$,d,r,c,Q0);return z.scale.set(W0,Y0,g0),z}function E(J0,d,r,c,Q0,W0,Y0,g0=W0,z=16){if(z===8&&g0!==0&&g0!==W0)return Y(J0,new q8(g0,W0,Y0,z),d,r,c+Y0/2,Q0);let d0=Y(J0,X(z,g0/W0),d,r,c+Y0/2,Q0);return d0.scale.set(W0,Y0,W0),d0}function q(J0,d,r,c,Q0,W0=8){let Y0=c.clone().sub(r),g0=Y(J0,X(W0,1),d);return g0.scale.set(Q0,Y0.length(),Q0),g0.position.copy(r).lerp(c,0.5),g0.quaternion.setFromUnitVectors(h7(0,1,0),Y0.normalize()),g0}function V(J0){J0.updateWorldMatrix(!0,!0);let d=J0.matrixWorld.clone().invert(),r=new Map;J0.traverse((c)=>{if(!c.isMesh)return;if(!r.has(c.material))r.set(c.material,new Map);let Q0=r.get(c.material);if(!Q0.has(c.geometry))Q0.set(c.geometry,[]);Q0.get(c.geometry).push(new Y6().multiplyMatrices(d,c.matrixWorld))}),J0.clear();for(let[c,Q0]of r){let W0=[];for(let[Y0,g0]of Q0){if(g0.length===1){W0.push(Y0.clone().applyMatrix4(g0[0]));continue}let z=new EJ(Y0,c,g0.length);g0.forEach((d0,A0)=>z.setMatrixAt(A0,d0)),J0.add(z)}if(W0.length===1)Y(J0,W0[0],c);if(W0.length>1)Y(J0,h$(W0),c),W0.forEach((Y0)=>Y0.dispose())}}let R=$E(J),{scene:O,cam:D,el:P}=R,B=PJ(4202),C=(J0,d)=>l6(J0,d,B()),A=(J0)=>J0[Math.floor(C(0,J0.length))],T=k8(Q.theme),w=Q.theme==="island",l=Q.theme==="desert",_=Q.theme==="snow",L=Q.theme==="night";R.pan.az=R.yaw=0.206,R.pitch=R.pan.el=0.31,R.orbit(null,0.04,1.32);let I=new y6(new D8(443,24,18),new H7({side:p6,depthWrite:!1,uniforms:{n:{value:0},upper:{value:new i0(T.sky)},lower:{value:new i0(T.haze)}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 v;uniform float n;uniform vec3 upper;uniform vec3 lower;void main(){float x=clamp(normalize(v).y*1.66+.11,0.,1.);gl_FragColor=vec4(mix(mix(lower,upper,x),mix(vec3(.33,.26,.48),vec3(.02,.04,.14),x),n),1.);}"}));if(w)I.material.uniforms.upper.value.setRGB(0.27,0.72,0.93),I.material.uniforms.lower.value.setRGB(1,0.94,0.77);O.add(I),O.fog=new Z1(16115913,0.00821);let v=U1(O);G(v,w?2662054:T.water,0,-2.33,0,530,4,530);for(let J0=0;J0<98;J0++){let d=C(0,w9),r=C(93,152);E(v,w?A([5866363,4026729,6721152]):A([T.mid,T.near,T.far]),r*SJ(d),-3,r*G1(d),C(12,34),C(11,39),C(0,6),8)}for(let J0=0;J0<490;J0++){let d=C(-130,130),r=C(-110,110);G(v,11859676,d,-0.278,r,C(0.23,3.2),0.028,0.101)}for(let J0=-3;J0<=3;J0++)for(let d=-1;d<=1;d++){let r=J0*10,c=d*9;E(v,11635302,r,-1.41,c,8.8,1.408,8.5,9),E(v,w?A([8828226,10470472,9419848]):_?T.snow:l?T.far:T.shore,r,-0.148,c,8.55,0.448,8.3,9)}for(let J0=0;J0<200;J0++){let d=C(-34,34),r=C(-14,14),c=C(1.11,3.11);E(v,9852981,d,0,r,0.145,c*0.63,0.114,6),E(v,w?A([3178064,4230731,2319965]):A([T.green,T.near,T.ink]),d,c*0.245,r,c*0.317,c*0.827,0,7)}for(let J0=0;J0<22;J0++){let d=U1(v,C(-84,84),C(27,53),C(-95,-24));for(let r=-2;r<=2;r++)N(d,16776692,r*2.53,0,0,3.76,C(1.42,3.38),2.87)}if(!w)for(let[J0,d,r]of[[39,26,15],[-22,31,-29]]){let c=U1(v,J0,d,r);N(c,15354157,0,0,0,3.5,4.6,3.5);for(let Q0=0;Q0<8;Q0++){let W0=Q0*x$/4,Y0=N(c,Q0%2?16774607:16604208,1.21*G1(W0),0,1.21*SJ(W0),2.5,4.45,1.7);Y0.rotation.y=-W0}G(c,9130547,0,-6.2,0,1.65,1.2,1.65);for(let Q0 of[-1,1])for(let W0 of[-1,1])q(c,6501674,h7(Q0,-3.8,W0),h7(0.74*Q0,-5.83,0.74*W0),0.045)}V(v);let b=new O8({color:16759875,emissive:15238421,emissiveIntensity:0.22}),f=new O8({color:14958100,emissive:14432528,emissiveIntensity:0.135}),s=Array.from({length:3},(J0,d)=>{let r=U1(O);G(r,d?16761905:15284249,0,0.373,0,1.114,0.512,1.329),G(r,2504519,0,0.705,0.38,0.931,0.744,0.221);for(let c of[-1,1]){G(r,16073754,0.558*c,0.61,0,0.118,0.253,1.314);for(let Q0 of[-0.433,0.436])N(r,1649720,c*0.474,0.082,Q0,0.122,0.16,0.16)}return q(r,15979897,h7(-0.524,0.825,-0.451),h7(0.524,0.825,-0.451),0.056),V(r),r}),n=U1(O);function Z0(J0){if(Z===J0&&n.children.length)return;n.traverse((c)=>{if(c.isInstancedMesh)c.dispose();else if(c.isMesh)c.geometry.dispose()}),n.clear(),Z=J0;let d=Z.path.map(({point:c,dir:Q0,side:W0,up:Y0})=>({p:c,u:Q0,side:W0,up:Y0})),r=d.length-1;for(let c of[-1,0,1]){let Q0=d.map(({p:W0,up:Y0,side:g0})=>W0.clone().addScaledVector(g0,0.458*c).addScaledVector(Y0,c?0:-0.35));Y(n,new $1(new k9(Q0),r,c?0.073:0.119,7,!1),c?b:f)}for(let c=0;c<r;c+=4){let{p:Q0,up:W0,side:Y0}=d[c],g0=Q0.clone().addScaledVector(Y0,-0.611),z=Q0.clone().addScaledVector(Y0,0.611),d0=Q0.clone().addScaledVector(W0,-0.35);if(q(n,f,g0,d0,0.066),q(n,f,d0,z,0.066),q(n,f,g0,z,0.04),c%28===0&&W0.y>0.58&&Q0.y>2){let A0=h7(Q0.x,0,Q0.z);q(n,4286328,d0,A0,0.143),q(n,4286328,d0,A0.clone().add(h7(0,0,-2)),0.077),G(n,15655626,Q0.x,0.279,Q0.z,0.78,0.568,0.793)}}V(n)}Z0(Z);function t(J0){let{point:d,dir:r,up:c}=Z.at(J0);return{p:d,u:r,up:c}}function E0(J0){L=J0,I.material.uniforms.n.value=+L,R.hemi.intensity=L?0.45:1.64,R.sun.intensity=L?0.413:2.21,O.fog.color.set(L?3748945:w?16115913:T.haze),b.emissiveIntensity=L?2.14:0.22,f.emissiveIntensity=L?0.911:0.135}E0(L);function O0(J0,d,r=0.045){let c=[1,2,0][d],Q0=J0.s;D.up.set(0,1,0);let W0=t(Q0);if(O.fog.density=c?0.00651:Math.min(0.00635,0.0044*R.w/R.h),s.forEach((Y0,g0)=>{let z=t(Q0-g0*1.43);Y0.visible=(g0===0||Q0>g0*1.43)&&!(g0===0&&c===1),Y0.position.copy(z.p).addScaledVector(z.up,0.119),Y0.up.copy(z.up),Y0.lookAt(z.p.clone().add(z.u).addScaledVector(z.up,0.119)),Y0.rotateY(x$)}),c)D.position.copy(W0.p).addScaledVector(W0.up,c===1?1.156:3.344).addScaledVector(W0.u,c===1?0.174:-7.61),D.up.copy(W0.up),D.lookAt(W0.p.clone().addScaledVector(W0.u,2.8).addScaledVector(W0.up,c===1?0.842:1.14)),D.updateProjectionMatrix();else R.look(r,1,1,h7(0,9,0),Math.max(53.6,78*R.h/R.w));R.render()}function w0(){let J0=new Set;O.traverse((d)=>{if(d.isMesh){if(d.isInstancedMesh)d.dispose();J0.add(d.geometry),J0.add(d.material)}}),J0.forEach((d)=>d.dispose()),O.clear(),W.clear(),R.gl.dispose(),R.gl.forceContextLoss()}function c0(){R.pan.az=R.yaw=0.206,R.pitch=R.pan.el=0.31,R.pan.z=R.zoom=1}function q6(){let J0=Math.min(R.ratio,Math.sqrt(900000/(R.w*R.h)),1);if(J0>=R.ratio*0.95)return;R.ratio=J0,R.gl.setDrawingBufferSize(R.w,R.h,J0)}return{draw:O0,close:w0,lowerResolution:q6,resize:R.resize,three:!0,photoSize:R.photoSize,setNight:E0,reset:c0,updateTrack:Z0}}function KE(J,Q,Z){let W=null;return{three:!1,updateTrack(H,$){Z=H,Q=$,W=null},draw(H){let $=H.s/Z.length;if(!W)W=B8(J,Q,"live",$);else W($)},resize(){W=null},setNight(){},reset(){},close(){W=null}}}var vJ=null,eZ=null,fJ=()=>vJ?.name||"";function JW(J){vJ=J}async function QW(J,Q="GET",Z){if(location.protocol==="file:")throw Error("离线文件不连接社区");let W=new AbortController,H=setTimeout(()=>W.abort(),7000);try{let $=await fetch("/api/ride/"+J,{method:Q,signal:W.signal,credentials:"same-origin",cache:"no-store",...Z!==void 0?{body:JSON.stringify(Z),headers:{"Content-Type":"application/json"}}:{}}),K=await $.json().catch(()=>null);if(!$.ok||!K)throw Object.assign(Error(K?.error||"地图社区没有响应"),{status:$.status});return K}catch($){if(!$.status)throw Error("网络暂时不可用，仍可本机游玩");throw $}finally{clearTimeout(H)}}async function XE(){if(vJ)return;eZ??=QW("session","POST",{}).then((J)=>JW(J.player)).finally(()=>eZ=null),await eZ}var E1=(J)=>QW(J);async function j9(J,Q={},Z="POST"){await XE();try{return await QW(J,Z,Z==="POST"?Q:void 0)}catch(W){if(W.status===401)vJ=null;throw W}}var v9;function f9(J=520,Q=0.152,Z=0.045,W="sine"){if(!window.AudioContext)return;if(v9??=new AudioContext,v9.state==="suspended")v9.resume().catch(()=>{});let H=v9.createOscillator(),$=v9.createGain(),K=v9.currentTime;H.type=W,H.frequency.value=J,$.gain.value=Z,$.gain.exponentialRampToValueAtTime(0.0001,K+Q),H.connect($).connect(v9.destination),H.start(),H.stop(K+Q+0.006)}var $6={sound:!1,slow:!1,night:!1};function b$({runFor:J,onRide:Q,onDraft:Z,onEditor:W,getDraft:H,notify:$}){let K=(v)=>document.getElementById(v),X=K("sketch"),U=X.getContext("2d"),Y=A9[0],G=2,N=!1,E=null,q=null,V=0,R=0,O=0,D=0,P=[...K("readout").querySelectorAll("b")];function B(v,b,f){let s=[Math.round(Math.abs(v)*3.6),b.toFixed(1),Math.floor(f*100)+"%"];P.forEach((n,Z0)=>{if(n.textContent!==String(s[Z0]))n.textContent=s[Z0]})}function C(){U.clearRect(0,0,1040,426),U.lineWidth=2,U.strokeStyle="#17655d20",U.beginPath();for(let f=1;f<21;f++)U.moveTo(f*52,0),U.lineTo(f*52,426);for(let f=1;f<9;f++)U.moveTo(0,f*52),U.lineTo(1040,f*52);U.stroke();let v=(E?.points||Y.points).map(([f,s])=>[21+f*998,402-s*373]);U.beginPath(),U.strokeStyle="#ea4621",U.lineJoin=U.lineCap="round",U.lineWidth=N?6:9,v.forEach(([f,s],n)=>n?U.lineTo(f,s):U.moveTo(f,s)),U.stroke();function b(f,s){U.beginPath(),U.fillStyle=s,U.arc(...f,13,0,Math.PI*2),U.fill()}if(v.length)b(v[0],"#154f56"),b(v.at(-1),"#ec4a27")}function A(){K("classic").classList.toggle("editing",N),K("classic").classList.toggle("night",$6.night),K("islandSketch").textContent=N?"完成绘制":"画轨道",K("islandView").textContent=["第一人称","追随","全景"][G],K("islandSlow").setAttribute("aria-pressed",$6.slow),K("islandNight").setAttribute("aria-pressed",$6.night),K("islandSound").setAttribute("aria-pressed",$6.sound),K("islandMore").textContent=Y.id==="draft"?"精调轨道":"地图详情",K("islandRestore").hidden=!H()||Y.id==="draft"||N,K("hint").textContent=N?"在方格内一笔画出轨道 · 可画回环，绿点为起点":Y.id==="draft"?"试乘到站就能发布 · 拖动场景环视":"拖动背景环视 · 也可以去地图广场坐别人的车",C()}function T(v){if(V=0,!q||K("classic").hidden||document.body.classList.contains("inride"))return;if(q.draw(J(Y).frame(O),G,R?H6((v-R)/1000,0.01,0.12):0.08),R=v,v<D)V=requestAnimationFrame(T)}function w(){if(D=performance.now()+470,!V)V=requestAnimationFrame(T)}function l(){if(cancelAnimationFrame(V),V=0,q)q.close(),q=null}function _(){if(!q){let f=document.createElement("canvas");f.className="islandScene",K("studio").querySelector(".islandScene")?.remove(),K("studio").prepend(f);try{q=jJ(f,Y,J(Y));for(let s of["pointerdown","pointermove","wheel","pointerup"])f.addEventListener(s,(n)=>{if(s!=="pointermove"||n.buttons||n.pointerType==="touch")w()})}catch(s){console.error("Island render unavailable",s.name),f.remove(),$("3D 暂不可用，可前往地图广场")}}if(q)q.setNight($6.night),K("islandView").hidden=K("islandNight").hidden=!q.three,q.resize(),w();let v=J(Y),b=v.frame(O);B(0,b.h,b.s/v.length),A()}function L(v){q?.updateTrack(J(v),v),q?.reset(),Y=v,O=0,G=2,_()}function I(v){let b=X.getBoundingClientRect();return[H6(((v.clientX-b.left)/b.width*1040-21)/998),H6((402-(v.clientY-b.top)/b.height*426)/373)]}return X.onpointerdown=(v)=>{if(v.button!==0||E)return;if(!N){N=!0,A();return}X.setPointerCapture(v.pointerId),E={id:v.pointerId,points:[I(v)]},C()},X.onpointermove=(v)=>{if(!E||E.id!==v.pointerId)return;let b=I(v),f=E.points.at(-1);if(Math.hypot(b[0]-f[0],b[1]-f[1])>0.012&&E.points.length<1400)E.points.push(b),C()},X.onpointercancel=()=>{E=null,C()},X.onpointerup=(v)=>{if(!E||v.pointerId!==E.id)return;let b=E.points;if(E=null,b.length<5){$("线条太短，已保留上一张图"),C();return}let s={id:"draft",theme:"island",name:"",author:"你",points:T9(b.length<=144?b:Array.from({length:144},(Z0,t)=>b[Math.round(t/143*(b.length-1))]))};if(J(s).length>260){$("轨道超过 260 米，请减少几处弯折"),C();return}Z(s),L(s)},K("islandSketch").onclick=()=>{N=!N,E=null,A()},K("islandStart").onclick=()=>{if(E)return;if(N=!1,A(),$6.sound)f9();Q(Y)},K("islandMore").onclick=()=>W(Y),K("islandRestore").onclick=()=>{let v=H();if(v)N=!0,L(v)},K("islandView").onclick=()=>{G=(G+1)%3,A(),w()},K("islandSlow").onclick=()=>{$6.slow=!$6.slow,A()},K("islandNight").onclick=()=>{$6.night=!$6.night,q?.setNight($6.night),A(),w()},K("islandSound").onclick=()=>{if($6.sound=!$6.sound,$6.sound)f9();A()},K("restart").onclick=()=>{E=null,N=!1,$6.night=$6.slow=!1,L(A9[0]),$("已恢复预设轨道")},window.addEventListener("resize",()=>{if(q)q.resize(),w()}),{show:_,leave:l,borrow(v,b){if(!q||v.id!==Y.id||v.theme!==Y.theme)return null;cancelAnimationFrame(V),V=0;let f=K("studio").querySelector(".islandScene");return f.id="scene",b.replaceWith(f),{canvas:f,world:q}},restore(v){v.removeAttribute("id"),K("studio").prepend(v)},stats:B,arrive(v,b){if(v.id===Y.id)O=b.duration,G=2,_(),K("msg").textContent=b.ok?"抵达终点":"动能不足，开始倒滑"},clear(){if(Y.id==="draft")l(),Y=A9[0],O=0,N=!1}}}var q0=(J)=>document.querySelector(J),a$=(J)=>[...document.querySelectorAll(J)],C7=q0("#app"),gJ=q0("#nav"),pJ=q0("#foot"),k6=q0("#modal"),hJ=q0("#riding"),A6=location.protocol==="file:",g$=location.hostname==="127.0.0.1"&&document.documentElement.hasAttribute("data-local"),YE=document.documentElement.dataset.start||"";if(A6)document.documentElement.dataset.start="";var UE=A6?`<!doctype html>
`+document.documentElement.outerHTML:null,r$="silentstar.ride.v2",t$={favorites:[],pending:{},imports:[],tickets:[],photos:{},repairs:{},draft:null},X9=new Map(A9.map((J)=>[J.id,{...J}])),B7="loading",q1=null,N1=null,b9=0,t6=new Map,yJ=new Set,xJ=!0,V0=t$;try{V0={...t$,...JSON.parse(localStorage.getItem(r$)||"{}")}}catch{xJ=!1}var ZW;function Q6(J){if(clearTimeout(ZW),k6.open){let Q=k6.querySelector(".dialogNotice");if(!Q)Q=document.createElement("span"),Q.setAttribute("role","status"),Q.className="dialogNotice",k6.append(Q);Q.textContent=J,ZW=setTimeout(()=>Q.remove(),3000);return}q0("#note").textContent=J,q0("#note").classList.add("show"),ZW=setTimeout(()=>q0("#note").classList.remove("show"),2700)}function m6(){try{localStorage.setItem(r$,JSON.stringify(V0)),xJ=!0}catch{xJ=!1,Q6("无法写入本机存档，此次修改只在当前页面有效")}}var N6="home",K7="popular",g9="",p7="all",H9=0,x7="stars",$9="week",bJ="sky",z8=null,U6=null,l0=null,S8=null,D7=null,e6=null,I8=Z9(),_8=new Map;function d7(J){let Q=JSON.stringify(J.points);if(!_8.has(Q)){if(_8.size>30)_8.delete(_8.keys().next().value);_8.set(Q,IJ(J.points))}return _8.get(Q)}var p$={island:{peak:72,loops:1,duration:10.316666666666666,photo:!0,top:24.687822312770393},sky:{peak:73,loops:1,duration:10.725,photo:!0,top:25.05590514085105},amber:{peak:75,loops:0,duration:8.225,photo:!0,top:25.33534639818599},star:{peak:71,loops:2,duration:11.125,photo:!0,top:23.584159165859212},moss:{peak:63,loops:0,duration:7.375,photo:!0,top:19.27880203836597},blue:{peak:70,loops:0,duration:7.908333333333333,photo:!0,top:22.948079568112526},sand:{peak:74,loops:0,duration:8.558333333333334,photo:!0,top:24.541954639908937},sea:{peak:71,loops:1,duration:10.258333333333333,photo:!0,top:23.250911468594317},plum:{peak:71,loops:0,duration:8.658333333333333,photo:!0,top:24.69356632029412}},WW=new WeakMap;function b7(J){if(J.official&&p$[J.id])return p$[J.id];if(!WW.has(J)){let{peak:Q,loops:Z,duration:W,photo:H,top:$}=d7(J);WW.set(J,{peak:Q,loops:Z,duration:W,photo:H,top:$})}return WW.get(J)}var lJ=()=>[...X9.values(),...V0.imports],YW=()=>[...X9.values()].filter((J)=>!J.private),S6=(J)=>J==="help"?z8:X9.get(J)||V0.imports.find((Q)=>Q.id===J),C8=(J)=>V0.favorites.includes(J.id),O1=(J)=>J.stars,HW=(J)=>J.week,e$=(J)=>J.rides,l$=(J)=>!A6&&!!J&&!J.imported&&!J.repair&&J.id!=="draft";function F1(J){X9.set(J.id,J);let Q=V0.pending[J.id]??J.liked;if(Q&&!V0.favorites.includes(J.id))V0.favorites.unshift(J.id);else if(!Q)V0.favorites=V0.favorites.filter((Z)=>Z!==J.id)}function p9(J=!1){if(A6){B7="offline",w8();return}if(N1)return N1;let Q=b9;return N1=E1("catalog"+(J&&q1?"?before="+encodeURIComponent(q1):"")).then((Z)=>{if(B7="online",Z.player)JW(Z.player);if(Q!==b9){setTimeout(()=>p9(),0);return}q1=Z.more;let W=new Set(Z.tracks.map((H)=>H.id));if(!J){for(let[H,$]of X9)if(!$.official&&!W.has(H)&&(!q1||$.mine||$.liked)&&!(k6.open&&S8?.id===H)&&!V0.pending[H])X9.delete(H)}for(let H of Z.tracks)F1(H);if(N6==="home"&&!U6){let H=S6(l9[H9]),$=q0(".heroBtns .fav");if($)$.outerHTML=j8(H)}if(m6(),!U6&&["home","mine","board"].includes(N6))if(N6==="home")K9(),w8();else T6();for(let H of Object.keys(V0.pending))if(S6(H)&&!yJ.has(H))EW(S6(H),!0)}).catch(()=>{B7="offline",w8()}).finally(()=>{N1=null}),N1}function w8(){let J=q0("#network");if(J)J.textContent=B7==="online"?"刷新地图":B7==="offline"?"离线 · 重试":"正在连接",J.classList.toggle("offline",B7==="offline");let Q=q0("#playerTag");if(Q)Q.textContent=B7==="offline"?"社区暂不可用 · 可本机试乘":fJ()||"匿名游玩 · 无需注册"}var C0=(J,Q,Z="",W="")=>`<button type="button" class="${Z}" data-a="${J}" ${W}>${Q}</button>`,UW=(J)=>`data-id="${J.id}"`,F6=(J,Q,Z,W="",H="")=>C0(J,Z,W,UW(Q)+" "+H),X7=(J)=>`aria-label="${a0(J)}" title="${a0(J)}"`,c6=()=>C0("close",G0("x",21),"circle close",X7("关闭")),u9=(J,Q="small")=>`<canvas class="art" data-art="${J.id}" data-kind="${Q}" aria-label="${a0(J.name)}的轨道插画" role="img"></canvas>`,dJ=(J,Q,Z)=>Q.map(([W,H])=>C0(J,H,Z===W?"sel":"",`data-val="${W}" aria-pressed="${Z===W}"`)).join(""),P8=(J,Q,Z,W,H="ticket")=>`<section class="empty"><div>${G0(H,32)}</div><h3>${J}</h3><p>${Q}</p>${Z?C0(Z,W,"btn primary"):""}</section>`;function j8(J,Q=!1){return F6("fav",J,G0("star",Q?20:19,C8(J))+(Q?"":`<span>${C8(J)?"已收藏":"收藏"}</span>`),`${Q?"circle favbtn":"btn light"} fav ${C8(J)?"on":""}`,`aria-pressed="${C8(J)}" ${X7((C8(J)?"取消收藏":"收藏")+"《"+J.name+"》")}`)}var JK=(J)=>F6("share",J,G0("share",18)+"分享","btn light");function QK(J){let Q=b7(J);return Q.loops>0?Q.loops===1?"单回环":Q.loops+" 个回环":Q.peak>=70?"大落差":"轻松游"}var y9=new Map,T8=new Set,x9=0;function ZK(){x9=0;let J=performance.now();for(let Q of T8){if(T8.delete(Q),!Q.isConnected||!Q.clientWidth)continue;let Z=S6(Q.dataset.art);if(!Z)continue;let W=[Z.id,Z.version??1,Z.theme,Q.clientWidth,Q.clientHeight,devicePixelRatio].join("/"),H=y9.get(W);if(y9.delete(W),H&&!H.isConnected)H.setAttribute("aria-label",Q.getAttribute("aria-label")),Q.replaceWith(H),y9.set(W,H);else{if(Q.dataset.coverKey!==W)B8(Q,Z,Q.dataset.kind),Q.dataset.coverKey=W;y9.set(W,Q)}if(y9.size>16)y9.delete(y9.keys().next().value);if(performance.now()-J>5)break}if(T8.size)x9=requestAnimationFrame(ZK)}var GW=new IntersectionObserver((J)=>{for(let{target:Q,isIntersecting:Z}of J){if(!Z)continue;if(GW.unobserve(Q),Q.isConnected)T8.add(Q)}if(!x9&&T8.size)x9=requestAnimationFrame(ZK)},{rootMargin:"150px 0px"});function WK(){if(GW.disconnect(),T8.clear(),x9)cancelAnimationFrame(x9);x9=0}function R1(J=document){for(let Q of J.querySelectorAll("[data-art]")){if(Q.closest(".mapCard")){GW.observe(Q);continue}let Z=S6(Q.dataset.art)||[S8,D7?.m,l0?.map,e6].find((W)=>W&&W.id===Q.dataset.art);if(Z)B8(Q,Z,Q.dataset.kind)}}function n6(J,Q=""){if(q0("#note").classList.remove("show"),!k6.open)k6.showModal(),document.body.classList.add("lock");k6.className=Q,k6.innerHTML=J,k6.scrollTop=0,R1(k6);let Z=k6.querySelector("[autofocus],.primary,button");if(Z)Z.focus({preventScroll:!0})}function _7(){if(k6.open)k6.close();k6.innerHTML="",document.body.classList.remove("lock")}function q7(J,Q={}){if(U6)return;if(N6==="classic"&&J!=="classic")Y9.leave();if(q0("#note").classList.remove("show"),_7(),N6=J,J==="board")$9=Q.board||"week",bJ=Q.id||"sky";if(J==="mine")x7=Q.tab||"stars";if(J==="repair"&&(!e6||Z9()!==I8||Q.reset))I8=Z9(),e6=V8(k7,I8);if(J==="home"&&!Q.keep)g9="",p7="all",K7="popular";let Z=new URL(location.href);if(Z.hash="",J==="classic")Z.searchParams.delete("view");else Z.searchParams.set("view",J==="home"?"discover":J);if(!A6)history.replaceState(null,"",Z);if(T6(),window.scrollTo({top:0,behavior:"instant"}),["home","mine","board"].includes(J))p9()}function GE(){let J=[["home","compass","地图广场"],["repair","flag","每日修轨"],["board","cup","排行榜"],["mine","ticket","我的票夹"]],Q=J.find((Z)=>Z[0]===N6)?.[2]||"画轨道";document.title=`${Q} · 手绘过山车`,gJ.innerHTML=`<div class="wrap navbox">
 ${C0("classic",`<span class="brandIcon">${G0("logo",30)}</span><span>手绘过山车<small>返回海岛</small></span>`,"brand",X7("返回海岛"))}
 <nav aria-label="主导航">${J.map(([Z,W,H])=>C0(Z,G0(W,19)+H,Z===N6?"current":"",Z===N6?'aria-current="page"':"")).join("")}</nav>
 <div class="navActions">${C0("import",G0("import",19)+"<span>导入地图码</span>","import-btn",X7("导入地图码"))}
 ${C0("new",G0("draw",18)+"画轨道","btn primary new")}</div></div>`,pJ.innerHTML=`<div class="wrap foot"><span>${G0("logo",21)} 手绘过山车 <i> / </i> <b>轨道乐园</b></span><span id="playerTag">${a0(fJ())||"匿名游玩 · 无需注册"}</span>${C0("info","玩法说明 "+G0("right",14),"link")}</div>`,C7.className="wrap "+N6}function T6(){WK();let J=N6==="classic";if(q0("#classic").hidden=!J,gJ.hidden=C7.hidden=pJ.hidden=J,document.body.classList.toggle("island",J),J){Y9.show(),document.title="手绘过山车 · Silent Star";return}if(GE(),w8(),N6==="home")NE();else if(N6==="board")kE();else if(N6==="repair")zE();else if(N6==="mine")BE();else if(N6==="studio")PE();R1(C7)}var l9=["sky","amber","star"];function HK(){let J=S6(l9[H9]),Q=b7(J);return`<section id="feature" class="hero">
  ${u9(J,"hero")}
  <div class="heroCopy">
   <div class="kicker"><span class="recommend">${G0("sparkle",16)} 编辑精选</span><span class="dotted"></span> <span class="serial">NO. 0${H9+1}</span></div>
   <h1>${a0(J.name)}</h1>
   <div class="credit">${Y1(J.author,25)} <strong>${a0(J.author)}</strong><span>绘制</span><i></i>${QK(J)}</div>
   <div class="meta"><span>${G0("speed",17)} ${Q.peak} km/h</span><span>${G0("clock",17)} ${Q.duration.toFixed(1)} 秒</span><span>${G0("mountain",18)} ${Q.top.toFixed(1)} m</span></div>
   <div class="row heroBtns">${F6("ride",J,G0("play",21)+"开始乘坐","btn primary big")}${j8(J)}${F6("detail",J,"详情 "+G0("right",14),"link detailLink")}</div>
  </div>
  <div class="pager">${C0("prev",G0("left",17),"circle",X7("上一张精选地图"))}<span>${l9.map((Z,W)=>C0("pick","",W===H9?"chosen":"",`data-val="${W}" ${X7("精选地图 "+(W+1))}`)).join("")}</span>${C0("next",G0("right",17),"circle",X7("下一张精选地图"))}</div>
 </section>`}function EE(J){let Q=b7(J);return`<article class="mapCard">
  ${F6("detail",J,`<div class="cover">${u9(J)}<span class="chip">${G0(Q.loops?"loop":Q.peak>=70?"speed":"sun",15)} ${QK(J)}</span><span class="duration">${Q.duration.toFixed(1)} s</span></div>
  <div class="mapCopy"><div class="mapTitle"><h3>${a0(J.name)}</h3>${J.private?"<small>仅链接</small>":J.parent?"<small>改画</small>":""}</div>
  <div class="byline">${Y1(J.author,22)}<span>${a0(J.author)}</span>
   <div><span title="乘坐次数">${G0("play",15)}${S9(e$(J))}</span> <span title="收藏人数">${G0("star",15)}<em data-stars="${J.id}">${S9(O1(J))}</em></span></div></div></div>`,"cardOpen",X7("查看地图 "+J.name))}
  ${j8(J,!0)}
 </article>`}function $K(J,Q="没找到匹配的地图",Z="试试其他地图名或作者昵称。",W="reset",H="查看全部"){return J.length?`<div class="cards">${J.map(EE).join("")}</div>`:P8(Q,Z,W,H,"compass")}var d$=new WeakMap;function K9(J=!0){let Q=YW().filter((H)=>[H.name,H.author,H.parent||""].join(" ").toLowerCase().includes(g9.trim().toLowerCase())&&(p7==="all"||(p7==="loop"?b7(H).loops:p7==="gentle"?b7(H).peak<70&&!b7(H).loops:b7(H).peak>=70&&!b7(H).loops)));if(K7==="latest")Q.sort((H,$)=>$.order-H.order);if(K7==="popular")Q.sort((H,$)=>HW($)-HW(H)||Number(H.official)-Number($.official)||(H.official?0:$.order-H.order));if(K7==="saved")Q.sort((H,$)=>O1($)-O1(H)||$.order-H.order);if(!g9&&p7==="all"&&K7==="popular")Q.sort((H,$)=>Number(H.id===l9[H9])-Number($.id===l9[H9]));let Z=q0("#gallery"),W=$K(Q)+(q1?C0("more","加载更多地图","btn outline loadmore"):"");if(d$.get(Z)===W)return;if(WK(),d$.set(Z,W),Z.innerHTML=W,J)R1(q0("#gallery"))}function NE(){C7.innerHTML=HK()+`<div class="shelf">
 <h2>大家画的轨道<button id="network" data-a="refresh" class="demo">刷新地图</button></h2>
 <div id="sort" class="tabs texttabs">${dJ("sort",[["popular","本周热门"],["latest","最新发布"],["saved","收藏最多"]],K7)}</div>
 <div class="filters"><label class="search">${G0("search",17)}<input type="search" id="query" placeholder="搜索地图或作者" aria-label="搜索地图或作者" value="${a0(g9)}"></label>
 <label class="select">${G0("edit",16)}<select id="tag" aria-label="轨道类型">${[["all","全部类型"],["loop","有回环"],["fast","大落差"],["gentle","轻松游"]].map(([J,Q])=>`<option ${J===p7?"selected":""} value="${J}">${Q}</option>`).join("")}</select>${G0("down",14)}</label></div>
 </div><div id="gallery"></div>`,K9(!1),w8(),q0("#query").oninput=(J)=>{g9=J.target.value,K9()},q0("#tag").onchange=(J)=>{p7=J.target.value,K9()}}async function EW(J,Q=!1){if(yJ.has(J.id))return;yJ.add(J.id);let Z=V0.pending[J.id];try{let W=await j9("favorites/"+J.id,{},Z?"PUT":"DELETE");if(V0.pending[J.id]===Z)delete V0.pending[J.id];b9++,F1(W.track),B7="online";for(let H of a$(`[data-stars="${J.id}"]`))H.textContent=S9(O1(W.track));if(N6==="board"&&$9==="week")T6();if(N6==="home"&&K7==="saved")K9();if(!Q)Q6(Z?"已放进「我的票夹 · 收藏」":"已取消收藏")}catch(W){if(W.status===404)delete V0.pending[J.id],X9.delete(J.id),V0.favorites=V0.favorites.filter((H)=>H!==J.id);if(!Q)Q6(W.status===404?W.message:"已保留本机选择，联网后重试")}finally{if(m6(),yJ.delete(J.id),w8(),V0.pending[J.id]!==void 0&&V0.pending[J.id]!==Z)EW(J,!0)}}function qE(J){let Q=C8(J);if(V0.favorites=Q?V0.favorites.filter((Z)=>Z!==J.id):[J.id,...V0.favorites],l$(J))V0.pending[J.id]=!Q;m6();for(let Z of a$(`.fav[data-id="${J.id}"]`))Z.outerHTML=j8(J,Z.classList.contains("favbtn"));if(N6==="mine"&&x7==="stars"||N6==="board"&&$9==="week")T6();if(l$(J))EW(J);else Q6(Q?"已取消收藏":"已收藏在本机")}function KK(){n6(`<div class="pad">${c6()}<div class="over">DRAW YOUR RIDE · 玩法说明</div><h2>挑一张图，坐进画里</h2><div class="instructions">
 <p><b>自由乘坐</b>　试试切换第一人称、追随和全景。支持慢动作，抵达终点就能获得一张车票。</p>
 <p><b>抓拍挑战</b>　在地图详情选择挑战。指示点经过圆心时，点击快门或按空格键，一程共三次机会。</p>
 <p><b>每日修轨</b>　只改第二个坡，尽量保留它的高度。试着用比昨天更少的次数找到极限。</p>
 <p><b>画轨道</b>　从左到右画一笔，先高后低容易成功。也能从其他地图点「改画」，试乘通过后发布。</p>
 <p><b>游戏存档</b>　开始乘坐、收藏或发布时，服务器会为此浏览器分配匿名昵称和存档 Cookie。公开的作品和挑战成绩会显示昵称。草稿、照片和车票只存在本机，清除浏览器数据可能失去存档与作品管理权限。</p></div>${C0("close","知道了","btn primary full")}</div>`,"narrow")}function l7(J,Q="free"){S8=J;let Z=d7(J),W=Q==="photo"&&Z.photo,H=t6.get("photo/"+J.id)?.rows[0];n6(`<div class="detailCover">${u9(J)}${c6()}</div><div class="pad detailPad">
 <div class="detailTitle"><h2>${a0(J.name)}</h2><div class="row">${j8(J)}${JK(J)}</div></div>
 <div class="credit">${Y1(J.author,25)}<b>${a0(J.author)}</b> <i></i> ${S9(e$(J))} 次乘坐 <i></i> <span data-stars="${J.id}">${S9(O1(J))}</span> 人收藏</div>
 <p class="description">${a0(J.desc)}${J.private?"仅链接地图 · 不在广场展示。":""}${J.mine&&!J.private?"已有 "+J.remixes+" 个公开改画":""}${J.parent?` <span>改画自《${a0(J.parent)}》</span>`:""}</p>
 <div class="stats">${uJ([["最高时速",Z.peak,"km/h"],["最高点",Z.top.toFixed(1),"m"],["全程用时",Z.duration.toFixed(1),"秒"],["回环",Z.loops,"个"]])}</div>
 <div class="two modes">
 ${F6("free",J,`${G0("play")}<span><b>自由乘坐</b><small>切视角、慢放看风景</small></span>`,W?"":"sel",`aria-pressed="${!W}"`)}
 ${F6("photo",J,`${G0("camera")}<span><b>抓拍挑战</b><small>${Z.photo?"三个瞬间，满分 3000":"全程不足 6.5 秒"}</small></span>`,W?"sel":"",Z.photo?`aria-pressed="${W}"`:"disabled")}
 </div>
 ${W?`<div class="helper">圆点进入取景圈后点快门，越靠中心分越高。${H?`<br>当前最高 ${H.value} 分 · ${a0(H.name)}`:""} ${J.imported||A6?"本机副本仅记录个人最佳。":F6("mapBoard",J,"查看本图榜单","link")}</div>`:""}
 <div class="row stretch">${J.private?"":F6("edit",J,G0("draw",17)+"改画一版","btn outline")}${F6(W?"shoot":"ride",J,G0(W?"camera":"play",19)+(W?"开始抓拍":"开始乘坐"),"btn primary big grow")}</div>
 ${J.mine||J.imported?F6("remove",J,G0("trash",15)+(J.mine?"收回我的地图":"移除导入地图"),"dangerlink"):J.official?"":F6("report",J,"举报此图","dangerlink")}
 </div>`,"detail")}function uJ(J){return J.map(([Q,Z,W])=>`<div><span>${Q}</span><b>${Z}<small> ${W||""}</small></b></div>`).join("")}function DE(J){let Q=new URL(location.href);return Q.search="",Q.hash="",Q.hash=J.imported?"code="+y7(J):"map="+J.id,Q.href}var $W=null;function XK(J,Q=!1){if(!g$&&!A6)return"";return $W={map:J,repair:Q},`<p class="description">${g$?"本机地址只在这台电脑有效。":""}发给其他设备时，下载可玩的 HTML 副本。副本可以再次转发，不含其他存档。</p>${C0("downloadRoute",G0("save")+"下载可玩网页","btn primary full")}`}async function OE(J){if(!$W)return;let{map:Q,repair:Z}=$W,W=y7(Q);if(!/^RIDE1-[A-Za-z0-9_-]{12,3000}$/.test(W)){Q6("轨道数据无效");return}J.disabled=!0;try{let H=UE||await fetch("/ride-local-shell").then((X)=>X.text());if(!H.includes('data-start=""'))throw Error();let $=H.replace('data-start=""','data-start="'+(Z?"help=":"code=")+W+'"'),K=document.createElement("a");K.href=URL.createObjectURL(new Blob([$],{type:"text/html;charset=utf-8"})),K.download="过山车-"+(Z?"求修-":"")+Q.name.replace(/[^\p{L}\p{N}_-]/gu,"_")+".html",K.click(),setTimeout(()=>URL.revokeObjectURL(K.href),1e4)}catch{Q6("无法生成副本，请重新打开本地游戏再试")}finally{J.disabled=!1}}function FE(J){S8=J,n6(`<div class="pad">${c6()}<div class="over">MAP PASS · 地图分享</div><h2>把这趟车送给朋友</h2>
 <div class="smallart">${u9(J)}</div><h3>${a0(J.name)}</h3>
 <p class="description">${A6?"仅在本地保存，未连接社区。":J.private?"仅链接地图不会出现在广场，拿到链接的人都可以乘坐或转发。":J.imported?"这是独立副本，好友打开链接就能乘坐。":"朋友打开链接，点一次就能坐到这条轨道。"}</p>
 ${XK(J)}
 <div class="copyrow" ${A6?"hidden":""}><input readonly id="linkbox"  aria-label="地图链接" type="text" value="${a0(DE(J))}">${C0("copyLink",G0("copy",17)+"复制链接","btn primary")}</div>
 <p class="description">也可以单独分享地图码。地图码包含这条轨道的副本，原作收回后仍然可用。</p>
 <textarea readonly aria-label="地图码" id="codebox" spellcheck="false">${y7(J)}</textarea>
 <div class="row stretch">${F6("detail",J,"返回地图","btn outline")}${C0("copy",G0("copy")+"复制地图码","btn dark grow")}</div></div>`,"narrow")}function RE(J){n6(`<div class="pad">${c6()}<h2>举报地图</h2><p class="description">《${a0(J.name)}》将提交给站主审核，举报人不会公开。</p><div class="reasons">
 ${[["title","名称不当"],["drawing","图形不当"],["copy","冒用原作"],["other","其他问题"]].map(([Q,Z])=>F6("sendReport",J,Z,"btn outline",`data-val="${Q}"`)).join("")}</div></div>`,"narrow")}async function ME(J,Q){try{await j9("tracks/"+J.id+"/report",{reason:Q}),_7(),Q6("已提交给站主审核")}catch(Z){Q6(Z.message)}}function LE(){n6(`<div class="pad">${c6()}<div class="over">MAP PASS · 地图码</div><h2>导入朋友的轨道</h2>
 <p class="description">粘贴 RIDE1- 开头的完整地图码。通过试乘检查后，地图会存进本机票夹。</p>
 <textarea autofocus aria-label="粘贴地图码" id="codebox" maxlength="3020" spellcheck="false" placeholder="RIDE1-…"></textarea>
 <p id="codeError" class="error" role="alert"></p>
 ${C0("restore",G0("import")+"导入地图","btn primary full")}</div>`,"narrow")}function VE(){try{let J=TJ(q0("#codebox").value),Q=lJ().find((Z)=>y7(Z)===y7(J));if(Q)J=Q;else V0.imports.unshift(J),m6();if(q7("mine",{tab:Q?J.mine?"maps":J.imported?"imports":"recent":"imports"}),Q&&!J.mine&&!J.imported)q7("home");l7(J),Q6(Q?"已为你打开现有地图":"已导入到我的票夹")}catch(J){q0("#codeError").textContent=J.message}}async function u$(J=!1){let Q=q0(J?"#linkbox":"#codebox");try{await navigator.clipboard.writeText(Q.value),Q6(J?"地图链接已复制":"地图码已复制")}catch{Q.focus(),Q.select();let Z=!1;try{Z=document.execCommand("copy")}catch{}Q6(Z?"已复制":"已选中，请手动复制")}}var m$={};async function YK(J,Q=!1){let[Z,W]=J.split("/"),H=t6.get(J);if(!Q&&H&&(H.pending||Date.now()-H.at<30000))return;let $=Z==="photo"?S6(W):null,K={rows:H?.rows||[],pending:!0,at:Date.now(),hidden:!0};t6.set(J,K);try{if($?.imported)throw Error("本机地图没有公共榜单");let X=await E1("boards?mode="+Z+(Z==="photo"?"&id="+encodeURIComponent(W):""));if(t6.get(J)!==K)return;t6.set(J,{...X,at:Date.now()})}catch(X){if(t6.get(J)!==K)return;t6.set(J,{rows:[],error:X.message,at:Date.now(),hidden:!0})}if(N6==="board"&&!U6)T6()}function c$(J,Q){return Q.rank||J.findIndex((Z)=>Z.value===Q.value)+1}function kE(){let J=Z9(),Q=$9==="week",Z=$9==="fix",W=lJ().filter((q)=>!q.imported&&b7(q).photo),H=W.find((q)=>q.id===bJ)||W.find((q)=>q.id==="sky"),$=Z?"fix/"+J:"photo/"+H.id;if(!Q)YK($);let K=t6.get($)||{rows:[]},X=Q?YW().map((q)=>({m:q,name:q.name,value:HW(q)})).filter((q)=>q.value>0).sort((q,V)=>V.value-q.value||q.m.id.localeCompare(V.m.id)).slice(0,50):K.rows,U=Z&&K.hidden,Y=Q?"本周有效收藏":Z?"第二坡高度":"抓拍得分",G=Q?C0("new",G0("draw",17)+"画一条轨道","btn primary"):Z?C0("repair",G0("flag",17)+"去修轨","btn primary"):F6("shoot",H,G0("camera",18)+"挑战本图","btn primary"),N=Q?"本周完整乘坐后仍收藏的独立乘客数。每人每图只计一次，作者本人不计入。":Z?`${J} · 顺利到站后按第二坡高度排名。${U?"为保留解题乐趣，修到极限后才显示别人的高度。":"已修到极限，全部高度解锁。"}`:"每个抓拍点最高 1000 分，取一趟内三次的总分。每张地图独立排名，只保留个人最佳。",E=X.find((q)=>q.mine);if(C7.innerHTML=`<div class="heading"><div><h1>排行榜</h1><p>真实乘坐与挑战纪录 · 只保留个人最高分，同分并列。</p></div>${G}</div>
 <div class="panel"><div class="panelHead"><div class="tabs">${dJ("boardtab",[["week","地图周榜"],["fix","今日修轨"],["photo","单图抓拍"]],$9)}</div>
 ${Q||Z?`<span class="period">${G0("clock",16)} 北京时间 · ${Z?"每天":"每周一"} 00:00 更新</span>`:`<label class="select">${G0("grid",17)}<select id="boardMap" aria-label="选择抓拍地图">${W.map((q)=>`<option value="${q.id}" ${q.id===H.id?"selected":""}>${a0(q.name)}</option>`).join("")}</select>${G0("down",15)}</label>`}</div>
 <div class="rule">${N} 同分并列。${E?`<strong class="selfstat">你排第 ${c$(X,E)} 名 · ${Z?(E.value/10).toFixed(1)+" m":E.value+" 分"}</strong>`:""}</div>
 <div class="ranking ${Q?"wide":""}"><div class="rankrow labels"><span>排名</span><span>${Q?"地图 / 创作者":"玩家"}</span><span>${Y}</span>${Q?"<span>试乘</span>":""}</div>
 ${X.map((q)=>{let V=c$(X,q),R=q.m;return`<div class="rankrow ${q.mine?"self":""}">
 <div><span class="rank place${V}">${V}</span></div>
 ${Q?F6("detail",R,`<span class="tinyart">${u9(R)}</span><span><strong>${a0(R.name)}</strong><small>${a0(R.author)}</small></span>`,"rankTitle"):`<div class="rankTitle">${Y1(q.name,35)}<strong>${a0(q.name)}</strong>${q.mine?'<small class="local">个人最佳</small>':""}</div>`}
 <strong class="value">${U&&!q.mine?'<span class="masked">暂不揭晓</span>':Z?(q.value/10).toFixed(1)+" m":S9(q.value)+(Q?" 人":" 分")}</strong>
 ${Q?F6("ride",R,G0("play",17),"circle",X7("乘坐 "+R.name)):""}</div>`}).join("")}
 ${X.length?"":Q?P8(B7==="offline"?"榜单暂不可用":"本周还没有有效收藏","坐完一条喜欢的路线，再点亮收藏星标。","home","去选地图","star"):K.pending?'<p class="description">正在读取成绩…</p>':K.error?P8("暂时读不到成绩",a0(K.error),"reloadBoard","重试"):Z?P8("今天还没人修通","调低第二个坡，成为今天第一位修好它的人。","repair","去修轨","flag"):P8("还没有抓拍成绩","精准按下快门，留下这张图的第一个成绩。","shootSelected","去抓拍","camera")}
 </div></div>`,q0("#boardMap"))q0("#boardMap").onchange=(q)=>{bJ=q.target.value,T6()}}function BE(){let J=V0.favorites.map(S6).filter(Boolean),Q=lJ().filter(($)=>$.mine).sort(($,K)=>K.order-$.order),Z=x7==="stars"?J:x7==="maps"?Q:V0.imports,W=Object.values(V0.tickets).filter(($)=>$.repair||S6($.id)),H="";if(x7==="recent")H=W.length?`<div class="tickets">${W.map(($)=>{let K=S6($.id);return`<div class="pass"><div class="row"><span>${G0("ticket",20)} ${$.repair?"修轨纪念票":$.photo?"抓拍纪念票":"乘车纪念票"}</span><small>${a0($.day)}</small></div><h3>${a0($.name)}</h3><p>${$.peak} km/h · ${$.duration} 秒 · ${$.repair?`第二坡 ${($.repair/10).toFixed(1)} m`:$.photo?`抓拍 ${$.score} 分`:"顺利到站"}</p><div class="passstub">${$.repair?C0("repair","今日修轨 "+G0("right",16),"link"):F6("detail",K,"再坐一次 "+G0("right",16),"link")} ${C0("download",G0("save",16)+"保存车票","link",`data-val="${$.serial}"`)}</div></div>`}).join("")}</div>`:P8("第一张车票，等你上车","到站后会自动留下一张纪念票，最多保留最近 30 趟。","home","去选一趟");else H=$K(Z,...x7==="stars"?["还没有收藏","点击地图上的星星，随时回来再坐一趟。","home","去地图广场"]:x7==="maps"?["暂时没有发布的地图","画一条轨道，通车后就能发布到广场。","new","去画轨道"]:["还没有导入地图","把朋友的地图码粘贴进来，就能坐上同一条轨道。","import","导入地图码"]);C7.innerHTML=`<div class="heading"><div><h1>我的票夹</h1><p>${a0(fJ())||"匿名乘客"} · 收藏和作品跟随本浏览器身份，草稿和车票只存于本机。</p></div>${C0("import",G0("import",17)+"导入地图码","btn outline")}</div>
 ${V0.draft?`<div class="draft"><span>${G0("draw",20)} <strong>${a0(V0.draft.name||"未命名轨道")}</strong> · 未发布的草稿</span><div class="row">${C0("deleteDraft","舍弃","link")}${C0("resume","继续绘制","btn dark small")}</div></div>`:""}
 <div class="tabs mineTabs">${dJ("minetab",[["stars","收藏 "+J.length],["maps","我的作品 "+Q.length],["imports","已导入 "+V0.imports.length],["recent","车票 "+W.length]],x7)}</div>${H}`}function KW(J,Q,Z,W,H=""){n6(`<div class="pad">${c6()}<h2>${J}</h2><p class="description">${Q}</p><div class="row stretch">${C0("close","取消","btn outline")}${C0(Z,W,"btn primary grow",H)}</div></div>`,"narrow")}async function _E(J){if(J.mine)try{await j9("tracks/"+J.id,{},"DELETE")}catch(Q){Q6(Q.message);return}V0.favorites=V0.favorites.filter((Q)=>Q!==J.id),V0.imports=V0.imports.filter((Q)=>Q.id!==J.id),V0.tickets=V0.tickets.filter((Q)=>Q.id!==J.id),delete V0.photos[J.id],delete V0.pending[J.id],b9++,X9.delete(J.id),t6.delete("photo/"+J.id),m6(),_7(),T6(),Q6(J.mine?"作品已收回，原链接失效":"已从本机移除")}async function CE(J){let Q=S6(J.id)||V8(J.repair,J.day),Z=document.createElement("canvas"),W=Z.getContext("2d"),H=J.photos?.some(Boolean),$=H?220:0;Z.width=1150,Z.height=950+$,W.fillStyle="#fff9e8",W.fillRect(0,0,1150,Z.height);let K=document.createElement("canvas");K.width=1150,K.height=487,B8(K,Q,"export"),W.drawImage(K,0,0);let X=(Y,G,N,E,q="#183939",V=650,R=960)=>{W.fillStyle=q,W.font=V+" "+E+'px "PingFang SC","Microsoft YaHei",sans-serif',W.fillText(Y,G,N,R)};if(X("手绘过山车    /    DRAW YOUR RIDE",64,572,29,"#c54526"),X(J.day,865,570,26,"#5c746d",510),X(J.name,60,668,61),X(`${J.peak} km/h     ·     ${J.duration} 秒     ·     ${J.repair?"第二坡 "+(J.repair/10).toFixed(1)+" m":J.photo?"抓拍 "+J.score+" 分":"顺利到站"}`,65,746,37),H){for(let Y=0;Y<3;Y++){let G=64+Y*346,N=J.photos[Y];if(W.fillStyle="#dfeadf",W.fillRect(G,786,330,186),N?.startsWith("data:image/jpeg;base64,")){let E=new Image;E.src=N;try{await E.decode(),W.drawImage(E,G,786,330,186)}catch{X("画面未保存",G+76,892,28)}}else X("错过这拍",G+96,892,28);W.fillStyle="#133933df",W.fillRect(G+12,922,128,38),X("0"+(Y+1)+" / "+(J.shots[Y]||0),G+23,949,21,"#fff9e6")}W.translate(0,$)}W.strokeStyle="#c5cbbb",W.setLineDash([12,10]),W.lineWidth=3,W.beginPath(),W.moveTo(0,800),W.lineTo(1150,800),W.stroke(),X("纪念乘车票    /    "+(Q.parent?"改画自《"+Q.parent+"》":J.repair?"每日修轨":Q.author+" 绘制"),63,886,26,"#49605d",550,660),X("NO.  "+J.serial.toUpperCase(),810,887,25,"#49605d",600,290);let U=document.createElement("a");U.download="过山车纪念票-"+J.serial+".png",U.href=Z.toDataURL("image/png"),U.click()}var mJ=(J)=>J.map((Q)=>[...Q]),n$=(J,Q,Z)=>J.map(([W,H],$)=>`${$?"L":"M"}${(W*Q).toFixed(2)} ${((1-H)*Z).toFixed(2)}`).join(" ");function M1(J,Q,Z={}){let W=1000,H=410,$=Q==="repair",K=Q==="move",X=n$(J,W,H),U=J.map(([Y,G],N)=>{let E=N===0||N===J.length-1,q=$&&N===tZ;if(!q&&!E&&!K)return"";let V=Y*W,R=(1-G)*H,O=N===0?"#136456":E?"#ee5427":q?"#e74c25":"#137c79";return`<g transform="translate(${V} ${R})">
  ${q?`<path d="M0 ${-R} V${H-R}" stroke="#cb4425" stroke-width="2" stroke-dasharray="7 6"/>
  <circle r="25" fill="#f15d2d40"/><path d="M-7 -32L0 -39L7 -32M-7 32L0 39L7 32" stroke="#be4018" stroke-width="4" fill="none"/>`:""}
  <circle r="${q?16:E?12:J.length>36?4:8}" fill="${O}" stroke="#fffef8" stroke-width="${q||E?4:2}"/>
  ${q?`<rect x="24" y="-18" width="140" height="43" rx="10" fill="#173936"/><text x="94" y="12" text-anchor="middle" font-size="26" font-weight="bold" fill="white">${(Z.value/10).toFixed(1)} m</text>`:""}</g>`}).join("");return`<svg viewBox="0 0 1000 410" preserveAspectRatio="none" aria-hidden="true">
 ${Z.ghost?`<path d="${n$(Z.ghost,W,H)}" fill="none" stroke="#a5afa6" stroke-width="5" stroke-dasharray="10 10"/>`:""}
 <path d="${X}" fill="none" stroke="#fff7df" stroke-linejoin="round" stroke-linecap="round" stroke-width="13"/>
 <path d="${X}" fill="none" stroke="#e9522b" stroke-linejoin="round" stroke-linecap="round" stroke-width="7"/>
 ${U}</svg>`}function zE(){let J=e6,Q=J.day,Z=V0.repairs[Q];C7.innerHTML=`<div class="heading"><div><div class="over">每日修轨　/　${Q}</div><h1>救救第二个坡</h1><p>大家拿到同一条坏轨道。只调第二个坡，顺利到站后，坡顶越高排名越靠前。</p></div>${C0("fixBoard",G0("cup",17)+"今日排名","btn outline")}</div>
 <section class="workbench"><div class="drawpanel">
 <div class="deskTop"><b>${G0("edit",18)} 拖动橙色圆点调整高度</b>${C0("factory",G0("repeat",15)+"恢复原图","link")}</div>
 <div class="paper"><div id="paper" class="fixboard" aria-label="上下拖动第二个坡的坡顶"></div></div>
 <div class="legend"><span><i></i>起点</span><span><i></i>终点</span><span class="dash">原始坡度</span><span>每次可调 0.1 米</span></div>
 <div class="sliderbox">${C0("lower",G0("minus",18),"circle",X7("降低 0.1 米"))}<input aria-label="第二个坡高度，单位分米" type="range" id="height" min="${wJ}" max="${k7}" step="1" value="${J.repair}">${C0("higher",G0("add",18),"circle",X7("升高 0.1 米"))}<output id="reading"></output></div>
 </div><aside class="sidepanel">
 <div class="over">TODAY'S CHALLENGE</div><h3>还能再高一点吗？</h3>
 <div class="goal">${G0("flag",23)}<div>修好后尽量保留高度<small>第一次试乘可以先让它倒滑，看看卡在哪儿。</small></div></div>
 <div class="stats">${uJ([["原始高度",(k7/10).toFixed(1),"m"],["个人最佳",Z?(Z/10).toFixed(1):"—",Z?"m":""]])}</div>
 <p class="description">试乘次数不限，只保留当天最好成绩。同一高度并列。北京时间零点换题。</p>
 ${C0("testFix",G0("play")+"开始试乘","btn primary big full")}
 </aside></section>`;let W=q0("#height"),H=q0("#paper");W.oninput=()=>A8(+W.value),H.onpointerdown=(K)=>{if(K.button!==0)return;let X=H.getBoundingClientRect();if(Math.abs(K.clientX-X.left-X.width*0.66)>Math.max(52,X.width*0.16)){Q6("只能调整第二个坡的橙色圆点");return}H.setPointerCapture(K.pointerId),$(K)};function $(K){let X=H.getBoundingClientRect();A8(Math.round(26.5+230*(1-(K.clientY-X.top)/X.height)))}H.onpointermove=(K)=>{if(H.hasPointerCapture(K.pointerId))$(K)},A8(J.repair)}function A8(J){e6=V8(H6(J,wJ,k7),I8),q0("#height").value=e6.repair,q0("#reading").textContent=(e6.repair/10).toFixed(1)+" m",q0("#paper").innerHTML=M1(e6.points,"repair",{value:e6.repair,ghost:V8(k7,I8).points})}function D1(J,Q=!1){if(V0.draft&&!Q){S8=J,n6(`<div class="pad">${c6()}<h2>还有一份本机草稿</h2><p class="description">《${a0(V0.draft.name||"未命名轨道")}》尚未发布。开始新图会替换这份草稿。</p>
  <div class="row stretch">${C0("replace",J?"替换为改画":"重新画一张","btn outline",J?UW(J):"")}${C0("resume","继续草稿","btn primary grow")}</div></div>`,"narrow");return}if(l0={map:{id:"draft",theme:J?.theme||"alpine",name:"",author:"你",parent:J?.name||"",parentId:J?.help||J?.imported?"":J?.id||"",help:!!J?.help,points:J?mJ(J.points):[]},undo:[],mode:J?"move":"draw",dirty:!1},J)g7();q7("studio")}function NW(){l0={map:structuredClone(V0.draft),undo:[],mode:V0.draft.points.length?"move":"draw",dirty:!1},q7("studio")}function g7(){if(!l0)return;let J=l0.map;if(!J.points.length&&!J.name&&!J.parent)V0.draft=null;else V0.draft=structuredClone(J);m6()}function h9(){let J=l0.map,Q=J.points;q0("#paper").innerHTML=Q.length?M1(Q,l0.mode):`<div class="blankSketch">${G0("draw",28)}<b>从左往右，画一条起伏的线</b><span>第一个坡高一些，第二个坡低一些</span></div>`,q0("#try").disabled=Q.length<5,q0("#undo").disabled=!l0.undo.length,q0("#clear").disabled=!Q.length;let Z=Q.length>=5&&l0.dirty===!1?d7(J):null;q0("#pred").innerHTML=uJ([["长度",Z?Math.round(Z.length):"—",Z?"m":""],["最高点",Z?Z.top.toFixed(1):"—",Z?"m":""],["回环",Z?Z.loops:"—",Z?"个":""]]),q0("#mode").innerHTML=dJ("pen",[["draw",G0("draw",15)+"一笔画"],["move",G0("edit",15)+"调形状"]],l0.mode),q0("#paper").className=l0.mode,q0("#drawHint").textContent=l0.mode==="draw"?"落笔会重画整条线，随时可撤销":"拖动轨道附近的点调整形状"}function XW(J){if(l0.undo.push(mJ(J)),l0.undo.length>20)l0.undo.shift()}function PE(){let J=l0.map;C7.innerHTML=`<div class="heading"><div><h1>${J.help?"帮朋友修轨道":J.parent?"改画一版":"画一条轨道"}</h1><p>${J.help?"拖动坡顶降低高度，试乘通过后把修好的副本发回去。":J.parent?"来自《"+a0(J.parent)+"》，试乘、发布都不会覆盖原作。":"用鼠标或手指画一笔，试乘到站后就能发布。"}</p></div>${C0("mine",G0("ticket",17)+"我的票夹","btn outline")}</div>
 <section class="workbench"><div class="drawpanel">
  <div class="deskTop"><div id="mode" class="tabs"></div><div class="row">${C0("undo",G0("redo",17)+"撤销","link",'id="undo"')}${C0("clear",G0("trash",16)+"清空","link",'id="clear"')}</div></div>
  <div class="paper"><div id="paper" aria-label="手绘轨道区"></div></div>
  <div class="legend"><span><i></i>起点</span><span><i></i>终点</span><span id="drawHint"></span></div>
  <div class="row samples"><b>从模板开始</b>${["moss","sky","star"].map(($,K)=>C0("sample",["小山坡","大回环","双回环"][K],"btn outline small",`data-id="${$}"`)).join("")}</div>
 </div><aside class="sidepanel studioform"><label for="routeName">地图名称</label>
 <input type="text" id="routeName" value="${a0(J.name)}" placeholder="给你的过山车起个名字" maxlength="20" autocomplete="off">
 <b>沿途风景</b><div id="themes"></div>
 <div class="stats" id="pred"></div><p class="description" id="autosave">${xJ?"自动保存在本机 · 仅保留一份草稿":"本机存储不可用，请勿刷新"}</p>
 ${C0("try",G0("play",19)+"试乘轨道","btn primary big full",'id="try"')}
 </aside></section>`,q0("#routeName").oninput=($)=>{J.name=$.target.value,g7()},UK(),h9();let Q=q0("#paper"),Z=null;function W($){let K=Q.getBoundingClientRect();return[H6(($.clientX-K.left)/K.width,0.005,0.995),H6(1-($.clientY-K.top)/K.height,0.005,0.995)]}Q.onpointerdown=($)=>{if($.button!==0||Z)return;let K=W($),X=0;if(l0.mode==="move"){if(!J.points.length){Q6("请先画一条轨道，或选择下方模板");return}let U=1/0;if(J.points.forEach(([Y,G],N)=>{let E=Math.hypot(Y-K[0],(G-K[1])*0.41);if(E<U)X=N,U=E}),U>0.132){Q6("请从轨道线附近开始拖动");return}}if(Q.setPointerCapture($.pointerId),Z={id:$.pointerId,orig:mJ(J.points),p:K,idx:X,stroke:[K]},l0.dirty=!0,l0.mode==="draw")J.points=[K];h9()},Q.onpointermove=($)=>{if(!Z||$.pointerId!==Z.id)return;let K=Z,[X,U]=W($);if(l0.mode==="draw"){let Y=K.stroke.at(-1);if(Math.hypot(X-Y[0],U-Y[1])<0.012)return;if(K.stroke.length>=1000)return;K.stroke.push([X,U]),J.points=K.stroke.length<=144?K.stroke:Array.from({length:144},(G,N)=>K.stroke[Math.round(N/143*(K.stroke.length-1))])}else{let Y=H6(K.orig.length/24,1.1,6);J.points=K.orig.map(([G,N],E)=>{let q=Math.exp(-(((E-K.idx)/Y)**2)*1.6);return[H6(G+(X-K.p[0])*q,0.005,0.995),H6(N+(U-K.p[1])*q,0.005,0.995)]})}if(!K.frame)K.frame=requestAnimationFrame(()=>{if(Z!==K||!Q.isConnected)return;K.frame=0,Q.innerHTML=M1(J.points,l0.mode)})};function H($){if(!Z||Z.id!==$.pointerId)return;if(Z.frame)cancelAnimationFrame(Z.frame);let K=Z.orig;if(Z=null,$.type==="pointercancel"||J.points.length<5)J.points=K,Q6($.type==="pointercancel"?"绘制中断，已还原":"线条太短，请画长一些");else XW(K),J.points=T9(J.points);l0.dirty=!1,g7(),h9()}Q.onpointerup=Q.onpointercancel=H}function UK(){q0("#themes").innerHTML=Object.keys(AJ).map((J)=>{let Q=k8(J),Z=l0.map.theme===J;return C0("theme",`<span style="--sky:${Q.sky};--hill:${Q.near};--deep:${Q.ink}">${Z?G0("check",16):""}</span>${Q.label}`,Z?"sel":"",`data-val="${J}" aria-pressed="${Z}"`)}).join("")}function IE(){let J=l0.map;if(l0.dirty||J.points.length<5){Q6("请先完成绘制");return}let Q=d7(J);if(!Q.valid){Q6(Q.length>260?"轨道超过 260 米，试试减少弯折":"请从左往右画，起终点分开，轨道至少长 25 米");return}g7(),W9(J,"test")}function wE(){if(!l0||D7?.m.id!=="draft"||!D7.r.ok)return;n6(`<div class="pad">${c6()}<div class="over">试乘通过　/　READY TO RIDE</div><h2>发布你的轨道</h2>
 <div class="smallart">${u9(l0.map)}</div><label for="pubName"><strong>地图名称</strong></label>
 <input id="pubName" type="text" maxlength="20" value="${a0(l0.map.name||"我的"+k8(l0.map.theme).label+"列车")}" autocomplete="off">
 <div class="visibility"><label><input type="radio" name="vis" value="public"> 公开到广场</label><label><input type="radio" name="vis" value="link" checked> 仅链接</label></div>
 <p class="description">公开后，其他人能在广场发现、乘坐和改画你的轨道。选「仅链接」时，拿到链接的人可访问和转发。请保留当前浏览器的存档 Cookie 以管理作品。${l0.map.parent?"改画自《"+a0(l0.map.parent)+"》。":""}</p>
 <div class="error" id="pubError" role="alert"></div>${C0("publish","确认发布","btn primary full")}</div>`,"narrow")}async function TE(){let J=q0("#pubName").value.trim(),Q=l0.map,Z=q0("#pubError"),W=k6.querySelector("[data-a=publish]");if(!J){Z.textContent="请输入地图名称";return}if(!d7(Q).ok||D7?.m.id!=="draft"||JSON.stringify(D7.m.points)!==JSON.stringify(Q.points)){Z.textContent="请重新试乘后再发布";return}let H=q0("input[name=vis]:checked").value;W.disabled=!0,W.textContent="正在验证轨道…";let $=l0;try{let K=S6(Q.parentId),{track:X,duplicate:U}=await j9("tracks",{name:J,points:Q.points,theme:Q.theme,visibility:H,parentId:K?.imported?"":Q.parentId});if(b9++,F1(X),B7="online",$!==l0||!W.isConnected){m6();return}if(U){Z.textContent="你已经发布过这张地图，可以在「我的作品」里找到它。";return}if(V0.draft=null,Q.fromIsland)V0.hand=null,Y9.clear();if(m6(),l0=null,X.private)q7("mine",{tab:"maps"});else K7="latest",p7="all",g9="",q7("home",{keep:!0});l7(X),Q6(X.private?"已生成仅链接地图 · 点分享发给朋友":"已发布到地图广场")}catch(K){Z.textContent=K.message+"。草稿已保留。"}finally{W.disabled=!1,W.textContent="确认发布"}}function W9(J,Q="free"){if(U6||!J)return;let Z=d7(J),W=Q==="photo",H=Q==="fix",$=Q==="test";if(W&&!Z.photo){Q6("该图暂不支持抓拍");return}_7();let K=U6={m:structuredClone(J),r:Z,mode:Q,photo:W,fix:H,test:$,t:0,view:!W&&matchMedia("(prefers-reduced-motion: reduce)").matches?2:0,rate:1,paused:!1,shots:[null,null,null],pressed:[],images:[],last:0,flashUntil:0,ready:!1};if(K.classic=N6==="classic",K.isNight=J.theme==="night"||K.classic&&$6.night,!W&&K.classic&&$6.slow)K.rate=0.28;if($6.sound)f9();K.attempt=!A6&&Z.ok&&!$&&!J.imported?j9("runs",H?{mode:Q,height:J.repair,day:J.day}:{mode:Q,id:J.id}).catch((Y)=>({error:Y.message,status:Y.status})):null,K.scrollY=window.scrollY,document.body.classList.add("inride"),gJ.inert=C7.inert=pJ.inert=!0,hJ.hidden=!1,hJ.innerHTML=`<canvas id="scene" aria-label="过山车实时画面"></canvas>
 <div class="ridehead"><div><b>${a0(J.name||"我的手绘轨道")}</b><small>${W?"抓拍挑战　/　3 次机会":H?"每日修轨　/　第二坡 "+(J.repair/10).toFixed(1)+" 米":$?"发布前试乘":"自由乘坐"}</small></div><div class="sceneActions">
 ${!W?C0("rideNight","夜景","ridepill",`aria-pressed="${K.isNight}"`):""}
 ${C0("rideSound","声音","ridepill",`aria-pressed="${$6.sound}"`)}
 ${C0("stop",G0("x",18)+(K.classic?"结束乘坐":"退出"),"ridepill")}</div></div>
 <div class="onscreen"><div><b id="velocity">0</b> km/h</div><div><b id="altitude">0</b> m</div><div><b id="percent">0</b>%</div></div>
 <div class="ridebar"><div id="journey"></div>${W?Z.targets.map((Y)=>`<i style="left:${100*Y/Z.duration}%"></i>`).join(""):""}</div>
 <div class="viewfinder" hidden></div>
 <div class="shutterFX"></div>
 <div class="ridebottom">
 <p id="ridehint" role="status"></p>
 ${W?`<div class="aim"><i></i><div id="marker"></div></div>
 <div class="shotline"><div class="film" id="film">${[1,2,3].map((Y)=>`<span>0${Y}</span>`).join("")}</div>
 ${C0("snap",G0("camera",35),"shutter",X7("抓拍，空格键"))}
 <div class="points"><b id="points">0</b><small> / 3000</small></div></div>`:""}
 <div class="row ridetools">${!W?C0("view",G0("eye",19)+"第一人称","ridepill",'id="view"')+C0("slow","慢动作","ridepill",'id="slow" aria-pressed="false"')+C0("pause",G0("pause",15)+"暂停","ridepill",'id="pause"'):""}</div>
 </div>
 <div id="loading">正在准备轨道…</div>`,K.hud=[q0("#velocity"),q0("#altitude"),q0("#percent")],K.journey=q0("#journey");let X=q0("#scene"),U=K.classic&&Y9.borrow(J,X);K.canvas=U?U.canvas:X,K.shared=!!U,requestAnimationFrame(async()=>{if(U6!==K)return;try{if(K.world=U?U.world:jJ(K.canvas,K.m,Z),K.world.setNight(K.isNight),K.world.draw(Z.frame(0),K.view),!W)q0("#slow").setAttribute("aria-pressed",K.rate!==1);if(K.attempt){let Y=await Promise.race([K.attempt,new Promise((G)=>setTimeout(()=>G(null),1600))]);if(U6!==K)return;if(Y?.status===404){d9(),Q6(Y.error);return}}if(K.view===2)q0("#view").innerHTML=G0("eye",19)+"全景"}catch(Y){console.error(Y),d9(),Q6("场景初始化失败，请检查浏览器图形支持");return}if(!K.world.three){if(q0("#view"))q0("#view").hidden=!0;q0(".ridehead small").textContent+=" · 2D 兼容模式"}if(K.photo)q0(".viewfinder").hidden=!1;if(q0("#loading").hidden=!0,K.last=performance.now(),K.startedAt=K.last,K.ready=!0,W)q0("#ridehint").textContent="圆点到达圆心时，点快门或按空格";else q0("#ridehint").textContent=K.fix?"观察第二坡，能不能冲上去？":K.test?"通过试乘，抵达终点后即可发布":"";K.raf=requestAnimationFrame(GK)})}function d9(){let J=U6;if(!J)return;if(U6=null,cancelAnimationFrame(J.raf),J.shared)Y9.restore(J.canvas);else J.world?.close();if(hJ.innerHTML="",hJ.hidden=!0,document.body.classList.remove("inride"),gJ.inert=C7.inert=pJ.inert=!1,window.scrollTo(0,J.scrollY),J.classic)Y9.show()}function GK(J){let Q=U6;if(!Q)return;let Z=Q.r,W=Math.max(0,(J-Q.last)/1000);if(!Q.paused)Q.t=Q.photo?Math.max(0,(J-Q.startedAt)/1000):Q.t+W*Q.rate;if(Q.last=J,!Q.paused||Q.redraw){if(!Q.paused&&!Q.reduced&&Q.world.three){if(Q.slowFrames=W>0.026?(Q.slowFrames||0)+1:0,Q.slowFrames>=15)Q.world.lowerResolution(),Q.reduced=!0}let H=Z.frame(Q.t);if(Q.world.draw(H,Q.view),Q.redraw=!1,$6.sound&&H.s<Z.lift&&J-(Q.ratchet||0)>148)Q.ratchet=J,f9(146,0.062,0.036,"triangle");if(!Q.lastHud||J-Q.lastHud>=50||Q.t>=Z.duration){Q.lastHud=J;let $=[Math.abs(H.v*3.6).toFixed(0),H.h.toFixed(1),String(Math.min(100,Math.floor(H.s/Z.length*100)))];Q.hud.forEach((K,X)=>{if(K.textContent!==$[X])K.textContent=$[X]})}if(Q.journey.style.transform="scaleX("+H6(Q.photo?Q.t/Z.duration:H.s/Z.length)+")",Q.photo)AE(Q);else if(H.v<-0.08)q0("#ridehint").textContent="速度不够，开始倒滑！";else if(Q.t>2.8&&!Q.paused&&q0("#ridehint").textContent)q0("#ridehint").textContent="";if(Q.t>=Z.duration){if(Q.photo&&Q.pressed.some(Boolean))q0("#loading").textContent="正在冲洗照片…",q0("#loading").hidden=!1,Q.ready=!1,Q.raf=requestAnimationFrame(()=>{if(U6===Q)SE(Q),d9(),s$(Q)});else d9(),s$(Q);return}}Q.raf=requestAnimationFrame(GK)}var EK=(J)=>J.reduce((Q,Z)=>Q+(Z||0),0);function NK(J,Q,Z){J.shots[Q]=Z;let W=q0("#film").children[Q];W.textContent=Z||"—",W.className=Z?"hit":"miss",q0("#points").textContent=EK(J.shots),q0("#ridehint").textContent=Z?`${Z>900?"完美时机！":Z>600?"拍得漂亮！":"抓到了！"} +${Z} 分`:"错过了这个瞬间",J.flashUntil=J.t+0.62}function AE(J){let Q=J.r;for(let K=0;K<3;K++)if(J.shots[K]===null&&J.t>Q.targets[K]+0.85)NK(J,K,0);let Z=J.shots.indexOf(null),W=q0("#marker"),H=Z<0?-4:J.t-Q.targets[Z];W.style.left=H6(0.5+H/1.7)*100+"%",W.style.opacity=Math.abs(H)<0.85?1:0.28;let $=Math.abs(H)<=0.85;if(q0(".aim").classList.toggle("ready",$),q0(".shutter").classList.toggle("ready",$),J.t>J.flashUntil){let K=Z<0?"抓拍结束，坐稳到终点":$?`第 ${Z+1} / 3 拍 · 圆点到圆心时按下快门`:J.t<1.8?"圆点到达圆心时，点快门或按空格":`下一拍还有 ${Math.abs(H).toFixed(1)} 秒`;if(q0("#ridehint").textContent!==K)q0("#ridehint").textContent=K}}function qW(J=performance.now()){let Q=U6;if(!Q?.photo||!Q.ready||Q.paused)return;let Z=(J-Q.startedAt)/1000,W=Q.r.targets.findIndex(($,K)=>!Q.pressed[K]&&Math.abs(Z-$)<=0.85);if(W<0){if(Q.shots.includes(null))q0("#ridehint").textContent="还没到，等圆点开始移动",Q.flashUntil=Q.t+0.35;return}Q.pressed[W]=Z;let H=v$(Z-Q.r.targets[W]);if($6.sound)f9(780,0.068,0.035);if(NK(Q,W,H),!matchMedia("(prefers-reduced-motion: reduce)").matches)q0(".shutterFX").animate([{opacity:0.7},{opacity:0}],{duration:240})}function SE(J){try{J.world.photoSize?.(),J.pressed.forEach((Q,Z)=>{if(!Q||!J.shots[Z])return;J.world.draw(J.r.frame(Q),0);let W=document.createElement("canvas");W.width=336,W.height=189;let H=J.canvas.width,$=J.canvas.height,K=Math.min($*16/9,H),X=Math.min(H*9/16,$);W.getContext("2d").drawImage(J.canvas,(H-K)/2,($-X)/2,K,X,0,0,W.width,W.height),J.images[Z]=W.toDataURL("image/jpeg",0.8)})}catch{Q6("已保留得分，浏览器无法生成部分照片")}}async function jE(J,Q){let Z=await J.attempt,W=q0("#syncstate"),H=($)=>{if(W?.isConnected&&D7?.ticket===Q)W.textContent=$};if(!Z?.attempt){H("成绩仅保存在本机 · "+(Z?.error||"社区连接中断"));return}try{let $=await j9("runs/"+Z.attempt+"/finish",{shots:[0,1,2].map((X)=>J.pressed[X]?Math.round(J.pressed[X]*1000):null)}),K=J.fix?"fix/"+J.m.day:"photo/"+J.m.id;if(H(J.fix||J.photo&&$.score?"成绩已验证":"乘坐已记录"),J.fix||J.photo){t6.delete(K),await YK(K,!0);let X=t6.get(K)?.rows?.find((U)=>U.mine);if(X&&$.score)H("已验证 · 当前排名第 "+X.rank+" 名")}if(!J.fix){let{track:X}=await E1("tracks/"+J.m.id);if(b9++,F1(X),!U6&&N6==="home")K9();if(!U6&&N6==="board"&&$9==="week")T6()}}catch($){H("未同步至榜单 · "+$.message)}}function s$(J){let{m:Q,r:Z,test:W,fix:H,photo:$,shots:K}=J,X=EK(K),U=!1,Y=null;if(Z.ok&&!W){if(H){if(U=(V0.repairs[Q.day]??0)<Q.repair,U)V0.repairs[Q.day]=Q.repair}else if($&&X>0){if(U=(V0.photos[Q.id]??0)<X,U)V0.photos[Q.id]=X}if(Y={serial:Date.now().toString(36),name:Q.name,id:Q.id,peak:Z.peak,duration:Z.duration.toFixed(1),day:H?Q.day:Z9(),repair:Q.repair,photo:$,score:X},$)Y.photos=J.images,Y.shots=J.shots;V0.tickets.unshift(Y),V0.tickets=V0.tickets.slice(0,30),m6()}if(D7={m:Q,r:Z,score:X,ticket:Y,mode:J.mode,shots:J.shots,images:J.images,best:U},!W&&!J.classic&&N6!=="home")T6();if(J.classic)Y9.arrive(Q,Z);if(!Z.ok){vE(J);return}let G=uJ([["最高时速",Z.peak,"km/h"],["全程用时",Z.duration.toFixed(1),"秒"],H?["第二坡",(Q.repair/10).toFixed(1),"m"]:$?["抓拍",X,"分"]:["最高点",Z.top.toFixed(1),"m"]]),N=W?"试乘通过！":H?"第二个坡修好了！":$?X===3000?"三次，都正好！":"抓拍完成！":"顺利到站！",E=H&&Q.repair===(m$[Q.day]??(m$[Q.day]=f$(Q.day))),q=W?A6?"另存为独立网页，分享这条路线。":"现在可以发布到广场，或生成仅链接地图。":H?E?"已达到今日极限！可以查看大家的坡高了。":`个人最佳 ${(V0.repairs[Q.day]/10).toFixed(1)} m · 试试再升高 0.1 米。`:$?X>0?`${U?"刷新个人最佳":"个人最佳 "+V0.photos[Q.id]+" 分"}`:"这次没拍到，等圆点靠近圆心再按。零分不入榜。":"已将纪念票收入「我的票夹」",V=$?`<div class="photos">${K.map((O,D)=>{let P=Math.round((J.pressed[D]-Z.targets[D])*1000),B=P===0?"正中":(P<0?"早":"晚")+(Math.abs(P)/1000).toFixed(2)+"s";return`<div>${J.images[D]?`<img alt="第 ${D+1} 次抓拍" src="${J.images[D]}">`:G0("camera",19)}<span>${O?"+"+O+" · "+B:"错过"}</span></div>`}).join("")}</div>`:"",R=W?`<div class="row stretch">${C0("close","继续调整","btn outline")}${A6?C0("sendDraft","保存可玩副本","btn primary grow"):C0("publishBox",G0("check",18)+"发布地图","btn primary grow")}</div>`:H?`<div class="row stretch">${C0("fixBoard",G0("cup",18)+(E?"查看今日排名":"今日排行"),E?"btn primary grow":"btn outline")}${E?C0("close","返回画板","btn outline"):C0("retryFix","再升高 0.1 米","btn primary grow")}</div>`:`<div class="row center utilities">${j8(Q)}${JK(Q)}${Q.private?"":F6("edit",Q,G0("draw",17)+"改画一版","btn light")}</div>
 <div class="row stretch">${$?Q.imported||A6?C0("mine","我的票夹","btn outline"):F6("mapBoard",Q,G0("cup",17)+"本图榜单","btn outline"):Z.photo?F6("shoot",Q,G0("camera",17)+"挑战抓拍","btn outline"):F6("ride",Q,G0("repeat",17)+"再坐一次","btn outline")}${$?F6("shoot",Q,"再拍一次","btn primary grow"):F6("another",Q,"下一张地图 "+G0("advance",17),"btn primary grow")}</div>`;if(S8=Q,n6(`<div class="result"><div class="stub">${G0("ticket",24)} ${W?"试乘记录":"乘车纪念票"}<span>${Y?Y.day:"PREVIEW"}</span></div>${c6()}
 <div class="smallart">${u9(Q)}</div><div class="stamp">${G0("check",22)} 到站</div>
 <div class="resultbody"><h2>${N}</h2><p class="routeText">${a0(Q.name||"我的手绘轨道")}　·　${a0(Q.author)}</p>${V}<div class="stats">${G}</div>
 <p class="description">${q}${J.attempt?'<span id="syncstate" role="status">正在验证这趟乘坐…</span>':""}</p>${R}
 ${W&&!A6?C0("sendDraft",G0("share",16)+(Q.help?"把修好的轨道发回去":"只分享副本，不上传到广场"),"link dl"):""}${Y?C0("download",G0("save",16)+"保存纪念票图片","link dl",`data-val="${Y.serial}"`):""}</div></div>`,"resultBox"),J.attempt)jE(J,Y)}function vE(J){let{m:Q,r:Z,fix:W}=J,H=Z.at(Z.far).point,$=Math.round(Z.far/Z.length*100),K=(H.x/68+0.5)*100,X=100-(H.y-2.65)/23*100,U=W?"把第二个坡调低一些再试。成功后可以每次升高 0.1 米，慢慢找极限。":"把卡住的坡调低，或将前面的第一个坡画高一点。当前轨道保留在草稿里。";n6(`<div class="pad">${c6()}<div class="over">试乘记录　/　${$}%</div><h2>${Z.outcome==="rollback"?"倒滑了，再修一下":"还没抵达终点"}</h2>
 <div class="paper fail"><div class="graph">${M1(Q.points,"fail")}<i style="left:${H6(K,1,99)}%;top:${H6(X,1,99)}%"></i></div></div>
 <p class="description">红圈标出了最远位置，离地约 ${H.y.toFixed(1)} 米。${U}</p><div class="row stretch">
 ${C0("retry","再看一次","btn outline")}${C0("close",G0("draw",18)+(W?"去调第二个坡":"返回画板"),"btn primary grow")}</div>${J.test?C0("askRepair",G0("share",16)+"请朋友帮我修","link dl"):""}</div>`,"narrow")}function o$(J){let Q=D7?.m;if(!Q||Q.id!=="draft"||J===D7.r.ok)return;let Z=new URL(location.href);Z.search="",Z.hash="";let W={...Q,name:Q.name.trim()||(J?"卡在坡顶的列车":Q.help?"修好的列车":"我的过山车")};Z.hash=(J?"help=":"code=")+y7(W),n6(`<div class="pad">${c6()}<div class="over">DRAW YOUR RIDE</div>
 <h2>${J?"请朋友帮我修":"分享这条轨道"}</h2>
 <p class="description">${J?"朋友打开链接就能看到小车卡在哪里，修改后可以发回给你。":"朋友打开链接就能直接乘坐。"} 链接包含轨道副本，不进入广场，转发后无法撤回。</p>
 ${XK(W,J)}
 <div class="copyrow" ${A6?"hidden":""}><input type="text" readonly id="linkbox"  aria-label="地图链接" value="${a0(Z.href)}">${C0("copyLink",G0("copy",17)+"复制链接","btn primary")}</div></div>`,"narrow")}function fE(J){z8=TJ(J,{repair:!0});let Q=d7(z8),Z=Q.at(Q.far).point,W=H6(Z.x/68+0.5)*100,H=100-H6((Z.y-2.65)/23)*100;n6(`<div class="pad">${c6()}<div class="over">好友求修</div><h2>${a0(z8.name)}</h2>
 <div class="paper fail"><div class="graph">${M1(z8.points,"fail")}<i style="left:${W}%;top:${H}%"></i></div></div>
 <p class="description">车在红圈处失速了。试着把后面的坡顶降低一点，试乘到站后就能把副本发回给朋友。</p>
 ${C0("takeRepair",G0("draw")+"我来修","btn primary full")}</div>`,"narrow")}function yE(J){let{a:Q,id:Z,val:W}=J.dataset,H=S6(Z),$=U6;if($){if(Q==="stop"){d9();return}if(!$.ready)return;if(Q==="snap"){qW();return}if(Q==="rideSound"){if($6.sound=!$6.sound,J.setAttribute("aria-pressed",$6.sound),$6.sound)f9();return}if($.photo)return;if(Q==="rideNight"){if($.isNight=!$.isNight,$.classic)$6.night=$.isNight;$.world.setNight($.isNight),$.redraw=!0,J.setAttribute("aria-pressed",$.isNight);return}switch(Q){case"view":$.view=($.view+1)%3,$.redraw=!0,J.innerHTML=G0("eye",19)+["第一人称","追随","全景"][$.view];break;case"slow":if($.rate=$.rate===1?0.28:1,$.classic)$6.slow=$.rate!==1;J.setAttribute("aria-pressed",$.rate===1?"false":"true");break;case"pause":$.paused=!$.paused,J.innerHTML=G0($.paused?"play":"pause",15)+($.paused?"继续":"暂停"),q0("#ridehint").textContent=$.paused?"已暂停":"",$.last=performance.now();break}return}switch(Q){case"classic":case"home":case"mine":case"repair":case"board":q7(Q);break;case"refresh":p9();break;case"more":p9(!0);break;case"reloadBoard":t6.clear(),T6();break;case"info":KK();break;case"prev":case"next":case"pick":H9=Q==="pick"?+W:(H9+(Q==="prev"?l9.length-1:1))%l9.length,q0("#feature").outerHTML=HK(),R1(q0("#feature")),K9();break;case"sort":K7=W,q0("#sort").querySelectorAll("button").forEach((K)=>{K.classList.toggle("sel",K.dataset.val===K7),K.setAttribute("aria-pressed",K.dataset.val===K7)}),K9();break;case"reset":g9="",K7="popular",p7="all",T6();break;case"fav":qE(H);break;case"detail":case"free":l7(H);break;case"photo":l7(H,"photo");break;case"share":FE(H);break;case"copy":u$();break;case"takeRepair":D1(z8);break;case"askRepair":o$(!0);break;case"sendDraft":o$(!1);break;case"downloadRoute":OE(J);break;case"copyLink":u$(!0);break;case"report":RE(H);break;case"sendReport":ME(H,W);break;case"import":LE();break;case"restore":VE();break;case"ride":W9(H,"free");break;case"shoot":W9(H,"photo");break;case"shootSelected":W9(S6(bJ),"photo");break;case"another":{let K=YW();l7(K[(K.findIndex((X)=>X.id===Z)+1)%K.length]);break}case"close":_7();break;case"minetab":x7=W,T6();break;case"boardtab":$9=W,t6.clear(),T6();break;case"fixBoard":q7("board",{board:"fix"});break;case"mapBoard":q7("board",{board:"photo",id:Z});break;case"new":D1(null);break;case"editHand":DK();break;case"edit":D1(H);break;case"resume":NW();break;case"replace":if(V0.draft=null,m6(),D1(H,!0),H)g7();break;case"deleteDraft":KW("舍弃这份草稿？","本机尚未发布的轨道将被清除。","confirmDraft","舍弃草稿");break;case"confirmDraft":V0.draft=null,m6(),_7(),T6();break;case"remove":KW(H.mine?"收回这张地图？":"移除这张地图？",H.mine?"地图会退出广场，原链接失效。已经导出的地图码副本仍然可用。":"移除本机地图和关联车票，不影响他人的作品。","confirmed",H.mine?"确认收回":"确认移除",UW(H));break;case"confirmed":_E(H);break;case"theme":l0.map.theme=W,UK(),g7();break;case"sample":XW(l0.map.points),l0.map.points=mJ(H.points),l0.mode="move",h9(),g7();break;case"undo":if(l0.undo.length){if(l0.map.points=l0.undo.pop(),!l0.map.points.length)l0.mode="draw";h9(),g7()}break;case"clear":XW(l0.map.points),l0.map.points=[],l0.mode="draw",h9(),g7();break;case"pen":l0.mode=W,h9();break;case"try":IE();break;case"retry":W9(D7.m,D7.mode);break;case"testFix":if(Z9()!==I8)q7("repair",{reset:!0}),Q6("已切换至新一天的题目");else W9(e6,"fix");break;case"higher":case"lower":A8(e6.repair+(Q==="higher"?1:-1));break;case"factory":A8(k7);break;case"retryFix":if(_7(),e6.repair<k7)A8(e6.repair+1);break;case"publishBox":wE();break;case"publish":TE();break;case"download":{let K=V0.tickets.find((X)=>X.serial===W);if(K)CE(K).catch(()=>Q6("车票图片保存失败，请重试"));break}}}var qK=!1;document.addEventListener("pointerdown",(J)=>{if(qK=J.target===k6,U6?.photo&&J.isPrimary&&J.button===0&&J.target.closest('[data-a="snap"]'))J.preventDefault(),qW(J.timeStamp)});document.addEventListener("click",(J)=>{let Q=J.target.closest("button[data-a]");if(Q?.dataset.a==="snap"&&J.detail>0)return;if(Q&&!Q.disabled)yE(Q);else if(J.target===k6&&qK&&!k6.classList.contains("resultBox")){let Z=k6.getBoundingClientRect();if(J.clientX<Z.left||J.clientX>Z.right||J.clientY<Z.top||J.clientY>Z.bottom)_7()}});k6.addEventListener("cancel",(J)=>{J.preventDefault(),_7()});document.addEventListener("keydown",(J)=>{if(!U6)return;if(J.code==="Escape"){J.preventDefault(),d9();return}if(J.code==="Space"&&!J.repeat){if(!U6.photo&&document.activeElement?.closest?.("#riding button"))return;if(J.preventDefault(),U6.photo)qW(J.timeStamp);else q0("#pause")?.click()}});document.addEventListener("visibilitychange",()=>{if(!document.hidden||!U6)return;if(U6.photo)d9(),Q6("抓拍中断，本趟未计分");else if(!U6.paused&&U6.ready)q0("#pause").click()});var i$;window.addEventListener("resize",()=>{if(U6){U6.world?.resize(),U6.redraw=!0;return}clearTimeout(i$),i$=setTimeout(()=>R1(),140)});var Y9=b$({runFor:d7,notify:Q6,getDraft:()=>V0.hand,onDraft(J){J.fromIsland=!0,V0.hand=J,m6()},onRide(J){if(J.id==="draft"){if(!d7(J).valid){Q6("请从左往右画长一些，让起点和终点分开");return}l0={map:J,undo:[],mode:"move",dirty:!1},W9(J,"test")}else W9(S6(J.id)||J)},onEditor(J){if(J.id==="draft")if(V0.draft&&!V0.draft.fromIsland)KW("替换画板草稿？","海岛手绘会保留。进入精调将替换另一份尚未发布的画板草稿。","editHand","进入精调");else DK();else l7(S6(J.id)||J)}});function DK(){if(!V0.hand)return;V0.draft=structuredClone(V0.hand),m6(),NW()}async function OK(){let J=new URLSearchParams(location.hash.slice(1)||(A6?YE:"")),Q=J.get("map"),Z=J.get("code"),W=new URL(location.href).searchParams.get("view");if(A6)document.querySelector("#classic .index").onclick=($)=>{$.preventDefault(),KK()};let H={discover:"home",mine:"mine",repair:"repair",board:"board",studio:"studio"}[W];if(J.has("help")){N6="home",T6(),p9();try{fE(J.get("help"))}catch{Q6("无法读取这份求修邀请，请核对链接")}return}if(Q||Z){if(N6="home",T6(),p9(),Z){try{let X=TJ(Z),U=lJ().find((Y)=>y7(Y)===y7(X));if(!U)V0.imports.unshift(X),m6();l7(U||X)}catch{Q6("无法还原这条路线，请核对地图码")}return}if(!/^[a-z0-9]{1,32}$/.test(Q)){Q6("无效的地图链接");return}let $=S6(Q);if($?.official){l7($);return}n6(`<div class="pad">${c6()}<h2>正在读取轨道…</h2></div>`,"narrow");let K=k6.firstElementChild;try{let{track:X}=await E1("tracks/"+encodeURIComponent(Q));if(!K.isConnected)return;F1(X),b9++,l7(X)}catch(X){if(!K.isConnected)return;n6(`<div class="pad">${c6()}<h2>无法打开这张地图</h2><p class="description">${a0(X.message)}</p>${C0("home","去看看其他地图","btn primary full")}</div>`,"narrow")}}else if(H==="studio")if(V0.draft)NW();else D1(null);else if(["home","board","mine","repair"].includes(H))q7(H);else N6="classic",T6()}window.addEventListener("online",()=>p9());window.addEventListener("hashchange",()=>{if(!U6)Y9.leave(),_7(),OK()});OK();})();
