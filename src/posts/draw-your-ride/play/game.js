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
(()=>{var wW="180";var TW=0,EQ=1,AW=2;var NQ=1,SW=2,R7=3,Z8=0,x6=1,M7=2,o7=0,h8=1,qQ=2,DQ=3,OQ=4,jW=5,W8=100,vW=101,fW=102,yW=103,hW=104,bW=200,xW=201,gW=202,pW=203,lW=204,dW=205,uW=206,mW=207,cW=208,nW=209,sW=210,oW=211,iW=212,aW=213,rW=214,f1=0,y1=1,h1=2,b8=3,b1=4,x1=5,g1=6,p1=7,tW=0,eW=1,JH=2,v7=0,QH=1,ZH=2,WH=3,HH=4,$H=5,KH=6,XH=7;var H8=301,N9=302,l1=303,d1=304,x8=306,YH=1000,UH=1001,GH=1002,$8=1003,EH=1004;var g8=1005;var q9=1006,u1=1007;var K8=1008;var i7=1009,NH=1010,qH=1011,p8=1012,FQ=1013,X8=1014,a7=1015,l8=1016,RQ=1017,MQ=1018,Y8=1020,DH=35902,OH=35899,FH=1021,RH=1022,L7=1023,m1=1026,d8=1027,MH=1028,LQ=1029,LH=1030,VQ=1031;var kQ=1033,c1=33776,n1=33777,s1=33778,o1=33779,BQ=35840,CQ=35841,_Q=35842,zQ=35843,PQ=36196,IQ=37492,wQ=37496,TQ=37808,AQ=37809,SQ=37810,jQ=37811,vQ=37812,fQ=37813,yQ=37814,hQ=37815,bQ=37816,xQ=37817,gQ=37818,pQ=37819,lQ=37820,dQ=37821,uQ=36492,mQ=36494,cQ=36495,nQ=36283,sQ=36284,oQ=36285,iQ=36286;var VH=3201;var kH=0,BH=1,D9="",CH="srgb",u8="srgb-linear",aQ="linear",G6="srgb";var _H=512,zH=513,PH=514,rQ=515,IH=516,wH=517,TH=518,AH=519;var tQ="300 es",eQ=2000;class r7{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let Z=this._listeners;if(Z[J]===void 0)Z[J]=[];if(Z[J].indexOf(Q)===-1)Z[J].push(Q)}hasEventListener(J,Q){let Z=this._listeners;if(Z===void 0)return!1;return Z[J]!==void 0&&Z[J].indexOf(Q)!==-1}removeEventListener(J,Q){let Z=this._listeners;if(Z===void 0)return;let W=Z[J];if(W!==void 0){let H=W.indexOf(Q);if(H!==-1)W.splice(H,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let Z=Q[J.type];if(Z!==void 0){J.target=this;let W=Z.slice(0);for(let H=0,$=W.length;H<$;H++)W[H].call(this,J);J.target=null}}}var S6=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xJ=Math.PI/180,v1=180/Math.PI;function m8(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,W=Math.random()*4294967295|0;return(S6[J&255]+S6[J>>8&255]+S6[J>>16&255]+S6[J>>24&255]+"-"+S6[Q&255]+S6[Q>>8&255]+"-"+S6[Q>>16&15|64]+S6[Q>>24&255]+"-"+S6[Z&63|128]+S6[Z>>8&255]+"-"+S6[Z>>16&255]+S6[Z>>24&255]+S6[W&255]+S6[W>>8&255]+S6[W>>16&255]+S6[W>>24&255]).toLowerCase()}function a0(J,Q,Z){return Math.max(Q,Math.min(Z,J))}function $K(J,Q){return(J%Q+Q)%Q}function gJ(J,Q,Z){return(1-Z)*J+Z*Q}function w8(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw Error("Invalid component type.")}}function l6(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw Error("Invalid component type.")}}class y0{constructor(J=0,Q=0){y0.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,Z=this.y,W=J.elements;return this.x=W[0]*Q+W[3]*Z+W[6],this.y=W[1]*Q+W[4]*Z+W[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=a0(this.x,J.x,Q.x),this.y=a0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=a0(this.x,J,Q),this.y=a0(this.y,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(a0(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(a0(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y;return Q*Q+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let Z=Math.cos(Q),W=Math.sin(Q),H=this.x-J.x,$=this.y-J.y;return this.x=H*Z-$*W+J.x,this.y=H*W+$*Z+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class t7{constructor(J=0,Q=0,Z=0,W=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=Z,this._w=W}static slerpFlat(J,Q,Z,W,H,$,K){let X=Z[W+0],U=Z[W+1],Y=Z[W+2],N=Z[W+3],G=H[$+0],E=H[$+1],q=H[$+2],V=H[$+3];if(K===0){J[Q+0]=X,J[Q+1]=U,J[Q+2]=Y,J[Q+3]=N;return}if(K===1){J[Q+0]=G,J[Q+1]=E,J[Q+2]=q,J[Q+3]=V;return}if(N!==V||X!==G||U!==E||Y!==q){let L=1-K,D=X*G+U*E+Y*q+N*V,F=D>=0?1:-1,_=1-D*D;if(_>Number.EPSILON){let z=Math.sqrt(_),A=Math.atan2(z,D*F);L=Math.sin(L*A)/z,K=Math.sin(K*A)/z}let B=K*F;if(X=X*L+G*B,U=U*L+E*B,Y=Y*L+q*B,N=N*L+V*B,L===1-K){let z=1/Math.sqrt(X*X+U*U+Y*Y+N*N);X*=z,U*=z,Y*=z,N*=z}}J[Q]=X,J[Q+1]=U,J[Q+2]=Y,J[Q+3]=N}static multiplyQuaternionsFlat(J,Q,Z,W,H,$){let K=Z[W],X=Z[W+1],U=Z[W+2],Y=Z[W+3],N=H[$],G=H[$+1],E=H[$+2],q=H[$+3];return J[Q]=K*q+Y*N+X*E-U*G,J[Q+1]=X*q+Y*G+U*N-K*E,J[Q+2]=U*q+Y*E+K*G-X*N,J[Q+3]=Y*q-K*N-X*G-U*E,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,Z,W){return this._x=J,this._y=Q,this._z=Z,this._w=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:Z,_y:W,_z:H,_order:$}=J,K=Math.cos,X=Math.sin,U=K(Z/2),Y=K(W/2),N=K(H/2),G=X(Z/2),E=X(W/2),q=X(H/2);switch($){case"XYZ":this._x=G*Y*N+U*E*q,this._y=U*E*N-G*Y*q,this._z=U*Y*q+G*E*N,this._w=U*Y*N-G*E*q;break;case"YXZ":this._x=G*Y*N+U*E*q,this._y=U*E*N-G*Y*q,this._z=U*Y*q-G*E*N,this._w=U*Y*N+G*E*q;break;case"ZXY":this._x=G*Y*N-U*E*q,this._y=U*E*N+G*Y*q,this._z=U*Y*q+G*E*N,this._w=U*Y*N-G*E*q;break;case"ZYX":this._x=G*Y*N-U*E*q,this._y=U*E*N+G*Y*q,this._z=U*Y*q-G*E*N,this._w=U*Y*N+G*E*q;break;case"YZX":this._x=G*Y*N+U*E*q,this._y=U*E*N+G*Y*q,this._z=U*Y*q-G*E*N,this._w=U*Y*N-G*E*q;break;case"XZY":this._x=G*Y*N-U*E*q,this._y=U*E*N-G*Y*q,this._z=U*Y*q+G*E*N,this._w=U*Y*N+G*E*q;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+$)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let Z=Q/2,W=Math.sin(Z);return this._x=J.x*W,this._y=J.y*W,this._z=J.z*W,this._w=Math.cos(Z),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,Z=Q[0],W=Q[4],H=Q[8],$=Q[1],K=Q[5],X=Q[9],U=Q[2],Y=Q[6],N=Q[10],G=Z+K+N;if(G>0){let E=0.5/Math.sqrt(G+1);this._w=0.25/E,this._x=(Y-X)*E,this._y=(H-U)*E,this._z=($-W)*E}else if(Z>K&&Z>N){let E=2*Math.sqrt(1+Z-K-N);this._w=(Y-X)/E,this._x=0.25*E,this._y=(W+$)/E,this._z=(H+U)/E}else if(K>N){let E=2*Math.sqrt(1+K-Z-N);this._w=(H-U)/E,this._x=(W+$)/E,this._y=0.25*E,this._z=(X+Y)/E}else{let E=2*Math.sqrt(1+N-Z-K);this._w=($-W)/E,this._x=(H+U)/E,this._y=(X+Y)/E,this._z=0.25*E}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let Z=J.dot(Q)+1;if(Z<0.00000001)if(Z=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=Z;else this._x=0,this._y=-J.z,this._z=J.y,this._w=Z;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=Z;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(a0(this.dot(J),-1,1)))}rotateTowards(J,Q){let Z=this.angleTo(J);if(Z===0)return this;let W=Math.min(1,Q/Z);return this.slerp(J,W),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:Z,_y:W,_z:H,_w:$}=J,K=Q._x,X=Q._y,U=Q._z,Y=Q._w;return this._x=Z*Y+$*K+W*U-H*X,this._y=W*Y+$*X+H*K-Z*U,this._z=H*Y+$*U+Z*X-W*K,this._w=$*Y-Z*K-W*X-H*U,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let Z=this._x,W=this._y,H=this._z,$=this._w,K=$*J._w+Z*J._x+W*J._y+H*J._z;if(K<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,K=-K;else this.copy(J);if(K>=1)return this._w=$,this._x=Z,this._y=W,this._z=H,this;let X=1-K*K;if(X<=Number.EPSILON){let E=1-Q;return this._w=E*$+Q*this._w,this._x=E*Z+Q*this._x,this._y=E*W+Q*this._y,this._z=E*H+Q*this._z,this.normalize(),this}let U=Math.sqrt(X),Y=Math.atan2(U,K),N=Math.sin((1-Q)*Y)/U,G=Math.sin(Q*Y)/U;return this._w=$*N+this._w*G,this._x=Z*N+this._x*G,this._y=W*N+this._y*G,this._z=H*N+this._z*G,this._onChangeCallback(),this}slerpQuaternions(J,Q,Z){return this.copy(J).slerp(Q,Z)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),Z=Math.random(),W=Math.sqrt(1-Z),H=Math.sqrt(Z);return this.set(W*Math.sin(J),W*Math.cos(J),H*Math.sin(Q),H*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class b{constructor(J=0,Q=0,Z=0){b.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=Z}set(J,Q,Z){if(Z===void 0)Z=this.z;return this.x=J,this.y=Q,this.z=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(YW.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(YW.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,Z=this.y,W=this.z,H=J.elements;return this.x=H[0]*Q+H[3]*Z+H[6]*W,this.y=H[1]*Q+H[4]*Z+H[7]*W,this.z=H[2]*Q+H[5]*Z+H[8]*W,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,Z=this.y,W=this.z,H=J.elements,$=1/(H[3]*Q+H[7]*Z+H[11]*W+H[15]);return this.x=(H[0]*Q+H[4]*Z+H[8]*W+H[12])*$,this.y=(H[1]*Q+H[5]*Z+H[9]*W+H[13])*$,this.z=(H[2]*Q+H[6]*Z+H[10]*W+H[14])*$,this}applyQuaternion(J){let Q=this.x,Z=this.y,W=this.z,H=J.x,$=J.y,K=J.z,X=J.w,U=2*($*W-K*Z),Y=2*(K*Q-H*W),N=2*(H*Z-$*Q);return this.x=Q+X*U+$*N-K*Y,this.y=Z+X*Y+K*U-H*N,this.z=W+X*N+H*Y-$*U,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,Z=this.y,W=this.z,H=J.elements;return this.x=H[0]*Q+H[4]*Z+H[8]*W,this.y=H[1]*Q+H[5]*Z+H[9]*W,this.z=H[2]*Q+H[6]*Z+H[10]*W,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=a0(this.x,J.x,Q.x),this.y=a0(this.y,J.y,Q.y),this.z=a0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=a0(this.x,J,Q),this.y=a0(this.y,J,Q),this.z=a0(this.z,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(a0(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:Z,y:W,z:H}=J,$=Q.x,K=Q.y,X=Q.z;return this.x=W*X-H*K,this.y=H*$-Z*X,this.z=Z*K-W*$,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let Z=J.dot(this)/Q;return this.copy(J).multiplyScalar(Z)}projectOnPlane(J){return pJ.copy(this).projectOnVector(J),this.sub(pJ)}reflect(J){return this.sub(pJ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(a0(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y,W=this.z-J.z;return Q*Q+Z*Z+W*W}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,Z){let W=Math.sin(Q)*J;return this.x=W*Math.sin(Z),this.y=Math.cos(Q)*J,this.z=W*Math.cos(Z),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,Z){return this.x=J*Math.sin(Q),this.y=Z,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),Z=this.setFromMatrixColumn(J,1).length(),W=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=Z,this.z=W,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,Z=Math.sqrt(1-Q*Q);return this.x=Z*Math.cos(J),this.y=Q,this.z=Z*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var pJ=new b,YW=new t7;class m0{constructor(J,Q,Z,W,H,$,K,X,U){if(m0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,Z,W,H,$,K,X,U)}set(J,Q,Z,W,H,$,K,X,U){let Y=this.elements;return Y[0]=J,Y[1]=W,Y[2]=K,Y[3]=Q,Y[4]=H,Y[5]=X,Y[6]=Z,Y[7]=$,Y[8]=U,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],this}extractBasis(J,Q,Z){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),Z.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,W=Q.elements,H=this.elements,$=Z[0],K=Z[3],X=Z[6],U=Z[1],Y=Z[4],N=Z[7],G=Z[2],E=Z[5],q=Z[8],V=W[0],L=W[3],D=W[6],F=W[1],_=W[4],B=W[7],z=W[2],A=W[5],T=W[8];return H[0]=$*V+K*F+X*z,H[3]=$*L+K*_+X*A,H[6]=$*D+K*B+X*T,H[1]=U*V+Y*F+N*z,H[4]=U*L+Y*_+N*A,H[7]=U*D+Y*B+N*T,H[2]=G*V+E*F+q*z,H[5]=G*L+E*_+q*A,H[8]=G*D+E*B+q*T,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[1],W=J[2],H=J[3],$=J[4],K=J[5],X=J[6],U=J[7],Y=J[8];return Q*$*Y-Q*K*U-Z*H*Y+Z*K*X+W*H*U-W*$*X}invert(){let J=this.elements,Q=J[0],Z=J[1],W=J[2],H=J[3],$=J[4],K=J[5],X=J[6],U=J[7],Y=J[8],N=Y*$-K*U,G=K*X-Y*H,E=U*H-$*X,q=Q*N+Z*G+W*E;if(q===0)return this.set(0,0,0,0,0,0,0,0,0);let V=1/q;return J[0]=N*V,J[1]=(W*U-Y*Z)*V,J[2]=(K*Z-W*$)*V,J[3]=G*V,J[4]=(Y*Q-W*X)*V,J[5]=(W*H-K*Q)*V,J[6]=E*V,J[7]=(Z*X-U*Q)*V,J[8]=($*Q-Z*H)*V,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,Z,W,H,$,K){let X=Math.cos(H),U=Math.sin(H);return this.set(Z*X,Z*U,-Z*(X*$+U*K)+$+J,-W*U,W*X,-W*(-U*$+X*K)+K+Q,0,0,1),this}scale(J,Q){return this.premultiply(lJ.makeScale(J,Q)),this}rotate(J){return this.premultiply(lJ.makeRotation(-J)),this}translate(J,Q){return this.premultiply(lJ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,Z,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,Z=J.elements;for(let W=0;W<9;W++)if(Q[W]!==Z[W])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<9;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var lJ=new m0;function JZ(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function y8(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function SH(){let J=y8("canvas");return J.style.display="block",J}var UW={};function Q8(J){if(J in UW)return;UW[J]=!0,console.warn(J)}function jH(J,Q,Z){return new Promise(function(W,H){function $(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:H();break;case J.TIMEOUT_EXPIRED:setTimeout($,Z);break;default:W()}}setTimeout($,Z)})}var GW=new m0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),EW=new m0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function KK(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(H,$,K){if(this.enabled===!1||$===K||!$||!K)return H;if(this.spaces[$].transfer==="srgb")H.r=j7(H.r),H.g=j7(H.g),H.b=j7(H.b);if(this.spaces[$].primaries!==this.spaces[K].primaries)H.applyMatrix3(this.spaces[$].toXYZ),H.applyMatrix3(this.spaces[K].fromXYZ);if(this.spaces[K].transfer==="srgb")H.r=J8(H.r),H.g=J8(H.g),H.b=J8(H.b);return H},workingToColorSpace:function(H,$){return this.convert(H,this.workingColorSpace,$)},colorSpaceToWorking:function(H,$){return this.convert(H,$,this.workingColorSpace)},getPrimaries:function(H){return this.spaces[H].primaries},getTransfer:function(H){if(H==="")return"linear";return this.spaces[H].transfer},getToneMappingMode:function(H){return this.spaces[H].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(H,$=this.workingColorSpace){return H.fromArray(this.spaces[$].luminanceCoefficients)},define:function(H){Object.assign(this.spaces,H)},_getMatrix:function(H,$,K){return H.copy(this.spaces[$].toXYZ).multiply(this.spaces[K].fromXYZ)},_getDrawingBufferColorSpace:function(H){return this.spaces[H].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(H=this.workingColorSpace){return this.spaces[H].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(H,$){return Q8("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),J.workingToColorSpace(H,$)},toWorkingColorSpace:function(H,$){return Q8("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),J.colorSpaceToWorking(H,$)}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],Z=[0.2126,0.7152,0.0722],W=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:W,transfer:"linear",toXYZ:GW,fromXYZ:EW,luminanceCoefficients:Z,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:W,transfer:"srgb",toXYZ:GW,fromXYZ:EW,luminanceCoefficients:Z,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var t0=KK();function j7(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function J8(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var d9;class QZ{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let Z;if(J instanceof HTMLCanvasElement)Z=J;else{if(d9===void 0)d9=y8("canvas");d9.width=J.width,d9.height=J.height;let W=d9.getContext("2d");if(J instanceof ImageData)W.putImageData(J,0,0);else W.drawImage(J,0,0,J.width,J.height);Z=d9}return Z.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=y8("canvas");Q.width=J.width,Q.height=J.height;let Z=Q.getContext("2d");Z.drawImage(J,0,0,J.width,J.height);let W=Z.getImageData(0,0,J.width,J.height),H=W.data;for(let $=0;$<H.length;$++)H[$]=j7(H[$]/255)*255;return Z.putImageData(W,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let Z=0;Z<Q.length;Z++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[Z]=Math.floor(j7(Q[Z]/255)*255);else Q[Z]=j7(Q[Z]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var XK=0;class c8{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:XK++}),this.uuid=m8(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(Q instanceof VideoFrame)J.set(Q.displayHeight,Q.displayWidth,0);else if(Q!==null)J.set(Q.width,Q.height,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let Z={uuid:this.uuid,url:""},W=this.data;if(W!==null){let H;if(Array.isArray(W)){H=[];for(let $=0,K=W.length;$<K;$++)if(W[$].isDataTexture)H.push(dJ(W[$].image));else H.push(dJ(W[$]))}else H=dJ(W);Z.url=H}if(!Q)J.images[this.uuid]=Z;return Z}}function dJ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return QZ.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var YK=0,uJ=new b;class b6 extends r7{constructor(J=b6.DEFAULT_IMAGE,Q=b6.DEFAULT_MAPPING,Z=1001,W=1001,H=1006,$=1008,K=1023,X=1009,U=b6.DEFAULT_ANISOTROPY,Y=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:YK++}),this.uuid=m8(),this.name="",this.source=new c8(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=Z,this.wrapT=W,this.magFilter=H,this.minFilter=$,this.anisotropy=U,this.format=K,this.internalFormat=null,this.type=X,this.offset=new y0(0,0),this.repeat=new y0(1,1),this.center=new y0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new m0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=Y,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(uJ).x}get height(){return this.source.getSize(uJ).y}get depth(){return this.source.getSize(uJ).z}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let Z=J[Q];if(Z===void 0){console.warn(`THREE.Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){console.warn(`THREE.Texture.setValues(): property '${Q}' does not exist.`);continue}if(W&&Z&&(W.isVector2&&Z.isVector2))W.copy(Z);else if(W&&Z&&(W.isVector3&&Z.isVector3))W.copy(Z);else if(W&&Z&&(W.isMatrix3&&Z.isMatrix3))W.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let Z={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(!Q)J.textures[this.uuid]=Z;return Z}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}b6.DEFAULT_IMAGE=null;b6.DEFAULT_MAPPING=300;b6.DEFAULT_ANISOTROPY=1;class R6{constructor(J=0,Q=0,Z=0,W=1){R6.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=Z,this.w=W}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,Z,W){return this.x=J,this.y=Q,this.z=Z,this.w=W,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,Z=this.y,W=this.z,H=this.w,$=J.elements;return this.x=$[0]*Q+$[4]*Z+$[8]*W+$[12]*H,this.y=$[1]*Q+$[5]*Z+$[9]*W+$[13]*H,this.z=$[2]*Q+$[6]*Z+$[10]*W+$[14]*H,this.w=$[3]*Q+$[7]*Z+$[11]*W+$[15]*H,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,Z,W,H,$=0.01,K=0.1,X=J.elements,U=X[0],Y=X[4],N=X[8],G=X[1],E=X[5],q=X[9],V=X[2],L=X[6],D=X[10];if(Math.abs(Y-G)<0.01&&Math.abs(N-V)<0.01&&Math.abs(q-L)<0.01){if(Math.abs(Y+G)<0.1&&Math.abs(N+V)<0.1&&Math.abs(q+L)<0.1&&Math.abs(U+E+D-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let _=(U+1)/2,B=(E+1)/2,z=(D+1)/2,A=(Y+G)/4,T=(N+V)/4,I=(q+L)/4;if(_>B&&_>z)if(_<0.01)Z=0,W=0.707106781,H=0.707106781;else Z=Math.sqrt(_),W=A/Z,H=T/Z;else if(B>z)if(B<0.01)Z=0.707106781,W=0,H=0.707106781;else W=Math.sqrt(B),Z=A/W,H=I/W;else if(z<0.01)Z=0.707106781,W=0.707106781,H=0;else H=Math.sqrt(z),Z=T/H,W=I/H;return this.set(Z,W,H,Q),this}let F=Math.sqrt((L-q)*(L-q)+(N-V)*(N-V)+(G-Y)*(G-Y));if(Math.abs(F)<0.001)F=1;return this.x=(L-q)/F,this.y=(N-V)/F,this.z=(G-Y)/F,this.w=Math.acos((U+E+D-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=a0(this.x,J.x,Q.x),this.y=a0(this.y,J.y,Q.y),this.z=a0(this.z,J.z,Q.z),this.w=a0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=a0(this.x,J,Q),this.y=a0(this.y,J,Q),this.z=a0(this.z,J,Q),this.w=a0(this.w,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(a0(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this.w=J.w+(Q.w-J.w)*Z,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ZZ extends r7{constructor(J=1,Q=1,Z={}){super();Z=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},Z),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=Z.depth,this.scissor=new R6(0,0,J,Q),this.scissorTest=!1,this.viewport=new R6(0,0,J,Q);let W={width:J,height:Q,depth:Z.depth},H=new b6(W);this.textures=[];let $=Z.count;for(let K=0;K<$;K++)this.textures[K]=H.clone(),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;this._setTextureOptions(Z),this.depthBuffer=Z.depthBuffer,this.stencilBuffer=Z.stencilBuffer,this.resolveDepthBuffer=Z.resolveDepthBuffer,this.resolveStencilBuffer=Z.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=Z.depthTexture,this.samples=Z.samples,this.multiview=Z.multiview}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let Z=0;Z<this.textures.length;Z++)this.textures[Z].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,Z=1){if(this.width!==J||this.height!==Q||this.depth!==Z){this.width=J,this.height=Q,this.depth=Z;for(let W=0,H=this.textures.length;W<H;W++)this.textures[W].image.width=J,this.textures[W].image.height=Q,this.textures[W].image.depth=Z,this.textures[W].isArrayTexture=this.textures[W].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,Z=J.textures.length;Q<Z;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let W=Object.assign({},J.textures[Q].image);this.textures[Q].source=new c8(W)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class f7 extends ZZ{constructor(J=1,Q=1,Z={}){super(J,Q,Z);this.isWebGLRenderTarget=!0}}class i1 extends b6{constructor(J=null,Q=1,Z=1,W=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:Z,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class WZ extends b6{constructor(J=null,Q=1,Z=1,W=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:Z,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class O9{constructor(J=new b(1/0,1/0,1/0),Q=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q+=3)this.expandByPoint(X7.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,Z=J.count;Q<Z;Q++)this.expandByPoint(X7.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let Z=X7.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(Z),this.max.copy(J).add(Z),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let Z=J.geometry;if(Z!==void 0){let H=Z.getAttribute("position");if(Q===!0&&H!==void 0&&J.isInstancedMesh!==!0)for(let $=0,K=H.count;$<K;$++){if(J.isMesh===!0)J.getVertexPosition($,X7);else X7.fromBufferAttribute(H,$);X7.applyMatrix4(J.matrixWorld),this.expandByPoint(X7)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();D1.copy(J.boundingBox)}else{if(Z.boundingBox===null)Z.computeBoundingBox();D1.copy(Z.boundingBox)}D1.applyMatrix4(J.matrixWorld),this.union(D1)}}let W=J.children;for(let H=0,$=W.length;H<$;H++)this.expandByObject(W[H],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,X7),X7.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,Z;if(J.normal.x>0)Q=J.normal.x*this.min.x,Z=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,Z=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,Z+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,Z+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,Z+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,Z+=J.normal.z*this.min.z;return Q<=-J.constant&&Z>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(T8),O1.subVectors(this.max,T8),u9.subVectors(J.a,T8),m9.subVectors(J.b,T8),c9.subVectors(J.c,T8),l7.subVectors(m9,u9),d7.subVectors(c9,m9),Y9.subVectors(u9,c9);let Q=[0,-l7.z,l7.y,0,-d7.z,d7.y,0,-Y9.z,Y9.y,l7.z,0,-l7.x,d7.z,0,-d7.x,Y9.z,0,-Y9.x,-l7.y,l7.x,0,-d7.y,d7.x,0,-Y9.y,Y9.x,0];if(!mJ(Q,u9,m9,c9,O1))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!mJ(Q,u9,m9,c9,O1))return!1;return F1.crossVectors(l7,d7),Q=[F1.x,F1.y,F1.z],mJ(Q,u9,m9,c9,O1)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,X7).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(X7).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return P7[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),P7[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),P7[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),P7[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),P7[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),P7[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),P7[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),P7[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(P7),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var P7=[new b,new b,new b,new b,new b,new b,new b,new b],X7=new b,D1=new O9,u9=new b,m9=new b,c9=new b,l7=new b,d7=new b,Y9=new b,T8=new b,O1=new b,F1=new b,U9=new b;function mJ(J,Q,Z,W,H){for(let $=0,K=J.length-3;$<=K;$+=3){U9.fromArray(J,$);let X=H.x*Math.abs(U9.x)+H.y*Math.abs(U9.y)+H.z*Math.abs(U9.z),U=Q.dot(U9),Y=Z.dot(U9),N=W.dot(U9);if(Math.max(-Math.max(U,Y,N),Math.min(U,Y,N))>X)return!1}return!0}var UK=new O9,A8=new b,cJ=new b;class n8{constructor(J=new b,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let Z=this.center;if(Q!==void 0)Z.copy(Q);else UK.setFromPoints(J).getCenter(Z);let W=0;for(let H=0,$=J.length;H<$;H++)W=Math.max(W,Z.distanceToSquared(J[H]));return this.radius=Math.sqrt(W),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let Z=this.center.distanceToSquared(J);if(Q.copy(J),Z>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;A8.subVectors(J,this.center);let Q=A8.lengthSq();if(Q>this.radius*this.radius){let Z=Math.sqrt(Q),W=(Z-this.radius)*0.5;this.center.addScaledVector(A8,W/Z),this.radius+=W}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else cJ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(A8.copy(J.center).add(cJ)),this.expandByPoint(A8.copy(J.center).sub(cJ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var I7=new b,nJ=new b,R1=new b,u7=new b,sJ=new b,M1=new b,oJ=new b;class HZ{constructor(J=new b,Q=new b(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,I7)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let Z=Q.dot(this.direction);if(Z<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,Z)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=I7.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return I7.copy(this.origin).addScaledVector(this.direction,Q),I7.distanceToSquared(J)}distanceSqToSegment(J,Q,Z,W){nJ.copy(J).add(Q).multiplyScalar(0.5),R1.copy(Q).sub(J).normalize(),u7.copy(this.origin).sub(nJ);let H=J.distanceTo(Q)*0.5,$=-this.direction.dot(R1),K=u7.dot(this.direction),X=-u7.dot(R1),U=u7.lengthSq(),Y=Math.abs(1-$*$),N,G,E,q;if(Y>0)if(N=$*X-K,G=$*K-X,q=H*Y,N>=0)if(G>=-q)if(G<=q){let V=1/Y;N*=V,G*=V,E=N*(N+$*G+2*K)+G*($*N+G+2*X)+U}else G=H,N=Math.max(0,-($*G+K)),E=-N*N+G*(G+2*X)+U;else G=-H,N=Math.max(0,-($*G+K)),E=-N*N+G*(G+2*X)+U;else if(G<=-q)N=Math.max(0,-(-$*H+K)),G=N>0?-H:Math.min(Math.max(-H,-X),H),E=-N*N+G*(G+2*X)+U;else if(G<=q)N=0,G=Math.min(Math.max(-H,-X),H),E=G*(G+2*X)+U;else N=Math.max(0,-($*H+K)),G=N>0?H:Math.min(Math.max(-H,-X),H),E=-N*N+G*(G+2*X)+U;else G=$>0?-H:H,N=Math.max(0,-($*G+K)),E=-N*N+G*(G+2*X)+U;if(Z)Z.copy(this.origin).addScaledVector(this.direction,N);if(W)W.copy(nJ).addScaledVector(R1,G);return E}intersectSphere(J,Q){I7.subVectors(J.center,this.origin);let Z=I7.dot(this.direction),W=I7.dot(I7)-Z*Z,H=J.radius*J.radius;if(W>H)return null;let $=Math.sqrt(H-W),K=Z-$,X=Z+$;if(X<0)return null;if(K<0)return this.at(X,Q);return this.at(K,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let Z=-(this.origin.dot(J.normal)+J.constant)/Q;return Z>=0?Z:null}intersectPlane(J,Q){let Z=this.distanceToPlane(J);if(Z===null)return null;return this.at(Z,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let Z,W,H,$,K,X,U=1/this.direction.x,Y=1/this.direction.y,N=1/this.direction.z,G=this.origin;if(U>=0)Z=(J.min.x-G.x)*U,W=(J.max.x-G.x)*U;else Z=(J.max.x-G.x)*U,W=(J.min.x-G.x)*U;if(Y>=0)H=(J.min.y-G.y)*Y,$=(J.max.y-G.y)*Y;else H=(J.max.y-G.y)*Y,$=(J.min.y-G.y)*Y;if(Z>$||H>W)return null;if(H>Z||isNaN(Z))Z=H;if($<W||isNaN(W))W=$;if(N>=0)K=(J.min.z-G.z)*N,X=(J.max.z-G.z)*N;else K=(J.max.z-G.z)*N,X=(J.min.z-G.z)*N;if(Z>X||K>W)return null;if(K>Z||Z!==Z)Z=K;if(X<W||W!==W)W=X;if(W<0)return null;return this.at(Z>=0?Z:W,Q)}intersectsBox(J){return this.intersectBox(J,I7)!==null}intersectTriangle(J,Q,Z,W,H){sJ.subVectors(Q,J),M1.subVectors(Z,J),oJ.crossVectors(sJ,M1);let $=this.direction.dot(oJ),K;if($>0){if(W)return null;K=1}else if($<0)K=-1,$=-$;else return null;u7.subVectors(this.origin,J);let X=K*this.direction.dot(M1.crossVectors(u7,M1));if(X<0)return null;let U=K*this.direction.dot(sJ.cross(u7));if(U<0)return null;if(X+U>$)return null;let Y=-K*u7.dot(oJ);if(Y<0)return null;return this.at(Y/$,H)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class N6{constructor(J,Q,Z,W,H,$,K,X,U,Y,N,G,E,q,V,L){if(N6.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,Z,W,H,$,K,X,U,Y,N,G,E,q,V,L)}set(J,Q,Z,W,H,$,K,X,U,Y,N,G,E,q,V,L){let D=this.elements;return D[0]=J,D[4]=Q,D[8]=Z,D[12]=W,D[1]=H,D[5]=$,D[9]=K,D[13]=X,D[2]=U,D[6]=Y,D[10]=N,D[14]=G,D[3]=E,D[7]=q,D[11]=V,D[15]=L,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new N6().fromArray(this.elements)}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],Q[9]=Z[9],Q[10]=Z[10],Q[11]=Z[11],Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],Q[15]=Z[15],this}copyPosition(J){let Q=this.elements,Z=J.elements;return Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,Z){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),Z.setFromMatrixColumn(this,2),this}makeBasis(J,Q,Z){return this.set(J.x,Q.x,Z.x,0,J.y,Q.y,Z.y,0,J.z,Q.z,Z.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,Z=J.elements,W=1/n9.setFromMatrixColumn(J,0).length(),H=1/n9.setFromMatrixColumn(J,1).length(),$=1/n9.setFromMatrixColumn(J,2).length();return Q[0]=Z[0]*W,Q[1]=Z[1]*W,Q[2]=Z[2]*W,Q[3]=0,Q[4]=Z[4]*H,Q[5]=Z[5]*H,Q[6]=Z[6]*H,Q[7]=0,Q[8]=Z[8]*$,Q[9]=Z[9]*$,Q[10]=Z[10]*$,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,Z=J.x,W=J.y,H=J.z,$=Math.cos(Z),K=Math.sin(Z),X=Math.cos(W),U=Math.sin(W),Y=Math.cos(H),N=Math.sin(H);if(J.order==="XYZ"){let G=$*Y,E=$*N,q=K*Y,V=K*N;Q[0]=X*Y,Q[4]=-X*N,Q[8]=U,Q[1]=E+q*U,Q[5]=G-V*U,Q[9]=-K*X,Q[2]=V-G*U,Q[6]=q+E*U,Q[10]=$*X}else if(J.order==="YXZ"){let G=X*Y,E=X*N,q=U*Y,V=U*N;Q[0]=G+V*K,Q[4]=q*K-E,Q[8]=$*U,Q[1]=$*N,Q[5]=$*Y,Q[9]=-K,Q[2]=E*K-q,Q[6]=V+G*K,Q[10]=$*X}else if(J.order==="ZXY"){let G=X*Y,E=X*N,q=U*Y,V=U*N;Q[0]=G-V*K,Q[4]=-$*N,Q[8]=q+E*K,Q[1]=E+q*K,Q[5]=$*Y,Q[9]=V-G*K,Q[2]=-$*U,Q[6]=K,Q[10]=$*X}else if(J.order==="ZYX"){let G=$*Y,E=$*N,q=K*Y,V=K*N;Q[0]=X*Y,Q[4]=q*U-E,Q[8]=G*U+V,Q[1]=X*N,Q[5]=V*U+G,Q[9]=E*U-q,Q[2]=-U,Q[6]=K*X,Q[10]=$*X}else if(J.order==="YZX"){let G=$*X,E=$*U,q=K*X,V=K*U;Q[0]=X*Y,Q[4]=V-G*N,Q[8]=q*N+E,Q[1]=N,Q[5]=$*Y,Q[9]=-K*Y,Q[2]=-U*Y,Q[6]=E*N+q,Q[10]=G-V*N}else if(J.order==="XZY"){let G=$*X,E=$*U,q=K*X,V=K*U;Q[0]=X*Y,Q[4]=-N,Q[8]=U*Y,Q[1]=G*N+V,Q[5]=$*Y,Q[9]=E*N-q,Q[2]=q*N-E,Q[6]=K*Y,Q[10]=V*N+G}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(GK,J,EK)}lookAt(J,Q,Z){let W=this.elements;if(i6.subVectors(J,Q),i6.lengthSq()===0)i6.z=1;if(i6.normalize(),m7.crossVectors(Z,i6),m7.lengthSq()===0){if(Math.abs(Z.z)===1)i6.x+=0.0001;else i6.z+=0.0001;i6.normalize(),m7.crossVectors(Z,i6)}return m7.normalize(),L1.crossVectors(i6,m7),W[0]=m7.x,W[4]=L1.x,W[8]=i6.x,W[1]=m7.y,W[5]=L1.y,W[9]=i6.y,W[2]=m7.z,W[6]=L1.z,W[10]=i6.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,W=Q.elements,H=this.elements,$=Z[0],K=Z[4],X=Z[8],U=Z[12],Y=Z[1],N=Z[5],G=Z[9],E=Z[13],q=Z[2],V=Z[6],L=Z[10],D=Z[14],F=Z[3],_=Z[7],B=Z[11],z=Z[15],A=W[0],T=W[4],I=W[8],x=W[12],C=W[1],M=W[5],P=W[9],f=W[13],g=W[2],h=W[6],m=W[10],s=W[14],J0=W[3],o=W[7],U0=W[11],F0=W[15];return H[0]=$*A+K*C+X*g+U*J0,H[4]=$*T+K*M+X*h+U*o,H[8]=$*I+K*P+X*m+U*U0,H[12]=$*x+K*f+X*s+U*F0,H[1]=Y*A+N*C+G*g+E*J0,H[5]=Y*T+N*M+G*h+E*o,H[9]=Y*I+N*P+G*m+E*U0,H[13]=Y*x+N*f+G*s+E*F0,H[2]=q*A+V*C+L*g+D*J0,H[6]=q*T+V*M+L*h+D*o,H[10]=q*I+V*P+L*m+D*U0,H[14]=q*x+V*f+L*s+D*F0,H[3]=F*A+_*C+B*g+z*J0,H[7]=F*T+_*M+B*h+z*o,H[11]=F*I+_*P+B*m+z*U0,H[15]=F*x+_*f+B*s+z*F0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[4],W=J[8],H=J[12],$=J[1],K=J[5],X=J[9],U=J[13],Y=J[2],N=J[6],G=J[10],E=J[14],q=J[3],V=J[7],L=J[11],D=J[15];return q*(+H*X*N-W*U*N-H*K*G+Z*U*G+W*K*E-Z*X*E)+V*(+Q*X*E-Q*U*G+H*$*G-W*$*E+W*U*Y-H*X*Y)+L*(+Q*U*N-Q*K*E-H*$*N+Z*$*E+H*K*Y-Z*U*Y)+D*(-W*K*Y-Q*X*N+Q*K*G+W*$*N-Z*$*G+Z*X*Y)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,Z){let W=this.elements;if(J.isVector3)W[12]=J.x,W[13]=J.y,W[14]=J.z;else W[12]=J,W[13]=Q,W[14]=Z;return this}invert(){let J=this.elements,Q=J[0],Z=J[1],W=J[2],H=J[3],$=J[4],K=J[5],X=J[6],U=J[7],Y=J[8],N=J[9],G=J[10],E=J[11],q=J[12],V=J[13],L=J[14],D=J[15],F=N*L*U-V*G*U+V*X*E-K*L*E-N*X*D+K*G*D,_=q*G*U-Y*L*U-q*X*E+$*L*E+Y*X*D-$*G*D,B=Y*V*U-q*N*U+q*K*E-$*V*E-Y*K*D+$*N*D,z=q*N*X-Y*V*X-q*K*G+$*V*G+Y*K*L-$*N*L,A=Q*F+Z*_+W*B+H*z;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return J[0]=F*T,J[1]=(V*G*H-N*L*H-V*W*E+Z*L*E+N*W*D-Z*G*D)*T,J[2]=(K*L*H-V*X*H+V*W*U-Z*L*U-K*W*D+Z*X*D)*T,J[3]=(N*X*H-K*G*H-N*W*U+Z*G*U+K*W*E-Z*X*E)*T,J[4]=_*T,J[5]=(Y*L*H-q*G*H+q*W*E-Q*L*E-Y*W*D+Q*G*D)*T,J[6]=(q*X*H-$*L*H-q*W*U+Q*L*U+$*W*D-Q*X*D)*T,J[7]=($*G*H-Y*X*H+Y*W*U-Q*G*U-$*W*E+Q*X*E)*T,J[8]=B*T,J[9]=(q*N*H-Y*V*H-q*Z*E+Q*V*E+Y*Z*D-Q*N*D)*T,J[10]=($*V*H-q*K*H+q*Z*U-Q*V*U-$*Z*D+Q*K*D)*T,J[11]=(Y*K*H-$*N*H-Y*Z*U+Q*N*U+$*Z*E-Q*K*E)*T,J[12]=z*T,J[13]=(Y*V*W-q*N*W+q*Z*G-Q*V*G-Y*Z*L+Q*N*L)*T,J[14]=(q*K*W-$*V*W-q*Z*X+Q*V*X+$*Z*L-Q*K*L)*T,J[15]=($*N*W-Y*K*W+Y*Z*X-Q*N*X-$*Z*G+Q*K*G)*T,this}scale(J){let Q=this.elements,Z=J.x,W=J.y,H=J.z;return Q[0]*=Z,Q[4]*=W,Q[8]*=H,Q[1]*=Z,Q[5]*=W,Q[9]*=H,Q[2]*=Z,Q[6]*=W,Q[10]*=H,Q[3]*=Z,Q[7]*=W,Q[11]*=H,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],Z=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],W=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,Z,W))}makeTranslation(J,Q,Z){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,Z,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(1,0,0,0,0,Q,-Z,0,0,Z,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,0,Z,0,0,1,0,0,-Z,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,0,Z,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let Z=Math.cos(Q),W=Math.sin(Q),H=1-Z,$=J.x,K=J.y,X=J.z,U=H*$,Y=H*K;return this.set(U*$+Z,U*K-W*X,U*X+W*K,0,U*K+W*X,Y*K+Z,Y*X-W*$,0,U*X-W*K,Y*X+W*$,H*X*X+Z,0,0,0,0,1),this}makeScale(J,Q,Z){return this.set(J,0,0,0,0,Q,0,0,0,0,Z,0,0,0,0,1),this}makeShear(J,Q,Z,W,H,$){return this.set(1,Z,H,0,J,1,$,0,Q,W,1,0,0,0,0,1),this}compose(J,Q,Z){let W=this.elements,H=Q._x,$=Q._y,K=Q._z,X=Q._w,U=H+H,Y=$+$,N=K+K,G=H*U,E=H*Y,q=H*N,V=$*Y,L=$*N,D=K*N,F=X*U,_=X*Y,B=X*N,z=Z.x,A=Z.y,T=Z.z;return W[0]=(1-(V+D))*z,W[1]=(E+B)*z,W[2]=(q-_)*z,W[3]=0,W[4]=(E-B)*A,W[5]=(1-(G+D))*A,W[6]=(L+F)*A,W[7]=0,W[8]=(q+_)*T,W[9]=(L-F)*T,W[10]=(1-(G+V))*T,W[11]=0,W[12]=J.x,W[13]=J.y,W[14]=J.z,W[15]=1,this}decompose(J,Q,Z){let W=this.elements,H=n9.set(W[0],W[1],W[2]).length(),$=n9.set(W[4],W[5],W[6]).length(),K=n9.set(W[8],W[9],W[10]).length();if(this.determinant()<0)H=-H;J.x=W[12],J.y=W[13],J.z=W[14],Y7.copy(this);let U=1/H,Y=1/$,N=1/K;return Y7.elements[0]*=U,Y7.elements[1]*=U,Y7.elements[2]*=U,Y7.elements[4]*=Y,Y7.elements[5]*=Y,Y7.elements[6]*=Y,Y7.elements[8]*=N,Y7.elements[9]*=N,Y7.elements[10]*=N,Q.setFromRotationMatrix(Y7),Z.x=H,Z.y=$,Z.z=K,this}makePerspective(J,Q,Z,W,H,$,K=2000,X=!1){let U=this.elements,Y=2*H/(Q-J),N=2*H/(Z-W),G=(Q+J)/(Q-J),E=(Z+W)/(Z-W),q,V;if(X)q=H/($-H),V=$*H/($-H);else if(K===2000)q=-($+H)/($-H),V=-2*$*H/($-H);else if(K===2001)q=-$/($-H),V=-$*H/($-H);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+K);return U[0]=Y,U[4]=0,U[8]=G,U[12]=0,U[1]=0,U[5]=N,U[9]=E,U[13]=0,U[2]=0,U[6]=0,U[10]=q,U[14]=V,U[3]=0,U[7]=0,U[11]=-1,U[15]=0,this}makeOrthographic(J,Q,Z,W,H,$,K=2000,X=!1){let U=this.elements,Y=2/(Q-J),N=2/(Z-W),G=-(Q+J)/(Q-J),E=-(Z+W)/(Z-W),q,V;if(X)q=1/($-H),V=$/($-H);else if(K===2000)q=-2/($-H),V=-($+H)/($-H);else if(K===2001)q=-1/($-H),V=-H/($-H);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+K);return U[0]=Y,U[4]=0,U[8]=0,U[12]=G,U[1]=0,U[5]=N,U[9]=0,U[13]=E,U[2]=0,U[6]=0,U[10]=q,U[14]=V,U[3]=0,U[7]=0,U[11]=0,U[15]=1,this}equals(J){let Q=this.elements,Z=J.elements;for(let W=0;W<16;W++)if(Q[W]!==Z[W])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<16;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J[Q+9]=Z[9],J[Q+10]=Z[10],J[Q+11]=Z[11],J[Q+12]=Z[12],J[Q+13]=Z[13],J[Q+14]=Z[14],J[Q+15]=Z[15],J}}var n9=new b,Y7=new N6,GK=new b(0,0,0),EK=new b(1,1,1),m7=new b,L1=new b,i6=new b,NW=new N6,qW=new t7;class G7{constructor(J=0,Q=0,Z=0,W=G7.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=Z,this._order=W}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,Z,W=this._order){return this._x=J,this._y=Q,this._z=Z,this._order=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,Z=!0){let W=J.elements,H=W[0],$=W[4],K=W[8],X=W[1],U=W[5],Y=W[9],N=W[2],G=W[6],E=W[10];switch(Q){case"XYZ":if(this._y=Math.asin(a0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(-Y,E),this._z=Math.atan2(-$,H);else this._x=Math.atan2(G,U),this._z=0;break;case"YXZ":if(this._x=Math.asin(-a0(Y,-1,1)),Math.abs(Y)<0.9999999)this._y=Math.atan2(K,E),this._z=Math.atan2(X,U);else this._y=Math.atan2(-N,H),this._z=0;break;case"ZXY":if(this._x=Math.asin(a0(G,-1,1)),Math.abs(G)<0.9999999)this._y=Math.atan2(-N,E),this._z=Math.atan2(-$,U);else this._y=0,this._z=Math.atan2(X,H);break;case"ZYX":if(this._y=Math.asin(-a0(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(G,E),this._z=Math.atan2(X,H);else this._x=0,this._z=Math.atan2(-$,U);break;case"YZX":if(this._z=Math.asin(a0(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-Y,U),this._y=Math.atan2(-N,H);else this._x=0,this._y=Math.atan2(K,E);break;case"XZY":if(this._z=Math.asin(-a0($,-1,1)),Math.abs($)<0.9999999)this._x=Math.atan2(G,U),this._y=Math.atan2(K,H);else this._x=Math.atan2(-Y,E),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,Z===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,Z){return NW.makeRotationFromQuaternion(J),this.setFromRotationMatrix(NW,Q,Z)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return qW.setFromEuler(this),this.setFromQuaternion(qW,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}G7.DEFAULT_ORDER="XYZ";class a1{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var NK=0,DW=new b,s9=new t7,w7=new N6,V1=new b,S8=new b,qK=new b,DK=new t7,OW=new b(1,0,0),FW=new b(0,1,0),RW=new b(0,0,1),MW={type:"added"},OK={type:"removed"},o9={type:"childadded",child:null},iJ={type:"childremoved",child:null};class w6 extends r7{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:NK++}),this.uuid=m8(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=w6.DEFAULT_UP.clone();let J=new b,Q=new G7,Z=new t7,W=new b(1,1,1);function H(){Z.setFromEuler(Q,!1)}function $(){Q.setFromQuaternion(Z,void 0,!1)}Q._onChange(H),Z._onChange($),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:Z},scale:{configurable:!0,enumerable:!0,value:W},modelViewMatrix:{value:new N6},normalMatrix:{value:new m0}}),this.matrix=new N6,this.matrixWorld=new N6,this.matrixAutoUpdate=w6.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=w6.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new a1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return s9.setFromAxisAngle(J,Q),this.quaternion.multiply(s9),this}rotateOnWorldAxis(J,Q){return s9.setFromAxisAngle(J,Q),this.quaternion.premultiply(s9),this}rotateX(J){return this.rotateOnAxis(OW,J)}rotateY(J){return this.rotateOnAxis(FW,J)}rotateZ(J){return this.rotateOnAxis(RW,J)}translateOnAxis(J,Q){return DW.copy(J).applyQuaternion(this.quaternion),this.position.add(DW.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(OW,J)}translateY(J){return this.translateOnAxis(FW,J)}translateZ(J){return this.translateOnAxis(RW,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(w7.copy(this.matrixWorld).invert())}lookAt(J,Q,Z){if(J.isVector3)V1.copy(J);else V1.set(J,Q,Z);let W=this.parent;if(this.updateWorldMatrix(!0,!1),S8.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)w7.lookAt(S8,V1,this.up);else w7.lookAt(V1,S8,this.up);if(this.quaternion.setFromRotationMatrix(w7),W)w7.extractRotation(W.matrixWorld),s9.setFromRotationMatrix(w7),this.quaternion.premultiply(s9.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(MW),o9.child=J,this.dispatchEvent(o9),o9.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.remove(arguments[Z]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(OK),iJ.child=J,this.dispatchEvent(iJ),iJ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),w7.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),w7.multiply(J.parent.matrixWorld);return J.applyMatrix4(w7),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(MW),o9.child=J,this.dispatchEvent(o9),o9.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let Z=0,W=this.children.length;Z<W;Z++){let $=this.children[Z].getObjectByProperty(J,Q);if($!==void 0)return $}return}getObjectsByProperty(J,Q,Z=[]){if(this[J]===Q)Z.push(this);let W=this.children;for(let H=0,$=W.length;H<$;H++)W[H].getObjectsByProperty(J,Q,Z);return Z}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(S8,J,qK),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(S8,DK,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let Z=0,W=Q.length;Z<W;Z++)Q[Z].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let Z=0,W=Q.length;Z<W;Z++)Q[Z].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let Z=0,W=Q.length;Z<W;Z++)Q[Z].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let Z=this.parent;if(J===!0&&Z!==null)Z.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let W=this.children;for(let H=0,$=W.length;H<$;H++)W[H].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",Z={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Z.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let W={};if(W.uuid=this.uuid,W.type=this.type,this.name!=="")W.name=this.name;if(this.castShadow===!0)W.castShadow=!0;if(this.receiveShadow===!0)W.receiveShadow=!0;if(this.visible===!1)W.visible=!1;if(this.frustumCulled===!1)W.frustumCulled=!1;if(this.renderOrder!==0)W.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)W.userData=this.userData;if(W.layers=this.layers.mask,W.matrix=this.matrix.toArray(),W.up=this.up.toArray(),this.matrixAutoUpdate===!1)W.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(W.type="InstancedMesh",W.count=this.count,W.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)W.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(W.type="BatchedMesh",W.perObjectFrustumCulled=this.perObjectFrustumCulled,W.sortObjects=this.sortObjects,W.drawRanges=this._drawRanges,W.reservedRanges=this._reservedRanges,W.geometryInfo=this._geometryInfo.map((K)=>({...K,boundingBox:K.boundingBox?K.boundingBox.toJSON():void 0,boundingSphere:K.boundingSphere?K.boundingSphere.toJSON():void 0})),W.instanceInfo=this._instanceInfo.map((K)=>({...K})),W.availableInstanceIds=this._availableInstanceIds.slice(),W.availableGeometryIds=this._availableGeometryIds.slice(),W.nextIndexStart=this._nextIndexStart,W.nextVertexStart=this._nextVertexStart,W.geometryCount=this._geometryCount,W.maxInstanceCount=this._maxInstanceCount,W.maxVertexCount=this._maxVertexCount,W.maxIndexCount=this._maxIndexCount,W.geometryInitialized=this._geometryInitialized,W.matricesTexture=this._matricesTexture.toJSON(J),W.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)W.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)W.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)W.boundingBox=this.boundingBox.toJSON()}function H(K,X){if(K[X.uuid]===void 0)K[X.uuid]=X.toJSON(J);return X.uuid}if(this.isScene){if(this.background){if(this.background.isColor)W.background=this.background.toJSON();else if(this.background.isTexture)W.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)W.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){W.geometry=H(J.geometries,this.geometry);let K=this.geometry.parameters;if(K!==void 0&&K.shapes!==void 0){let X=K.shapes;if(Array.isArray(X))for(let U=0,Y=X.length;U<Y;U++){let N=X[U];H(J.shapes,N)}else H(J.shapes,X)}}if(this.isSkinnedMesh){if(W.bindMode=this.bindMode,W.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)H(J.skeletons,this.skeleton),W.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let K=[];for(let X=0,U=this.material.length;X<U;X++)K.push(H(J.materials,this.material[X]));W.material=K}else W.material=H(J.materials,this.material);if(this.children.length>0){W.children=[];for(let K=0;K<this.children.length;K++)W.children.push(this.children[K].toJSON(J).object)}if(this.animations.length>0){W.animations=[];for(let K=0;K<this.animations.length;K++){let X=this.animations[K];W.animations.push(H(J.animations,X))}}if(Q){let K=$(J.geometries),X=$(J.materials),U=$(J.textures),Y=$(J.images),N=$(J.shapes),G=$(J.skeletons),E=$(J.animations),q=$(J.nodes);if(K.length>0)Z.geometries=K;if(X.length>0)Z.materials=X;if(U.length>0)Z.textures=U;if(Y.length>0)Z.images=Y;if(N.length>0)Z.shapes=N;if(G.length>0)Z.skeletons=G;if(E.length>0)Z.animations=E;if(q.length>0)Z.nodes=q}return Z.object=W,Z;function $(K){let X=[];for(let U in K){let Y=K[U];delete Y.metadata,X.push(Y)}return X}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let Z=0;Z<J.children.length;Z++){let W=J.children[Z];this.add(W.clone())}return this}}w6.DEFAULT_UP=new b(0,1,0);w6.DEFAULT_MATRIX_AUTO_UPDATE=!0;w6.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var U7=new b,T7=new b,aJ=new b,A7=new b,i9=new b,a9=new b,LW=new b,rJ=new b,tJ=new b,eJ=new b,JQ=new R6,QQ=new R6,ZQ=new R6;class W7{constructor(J=new b,Q=new b,Z=new b){this.a=J,this.b=Q,this.c=Z}static getNormal(J,Q,Z,W){W.subVectors(Z,Q),U7.subVectors(J,Q),W.cross(U7);let H=W.lengthSq();if(H>0)return W.multiplyScalar(1/Math.sqrt(H));return W.set(0,0,0)}static getBarycoord(J,Q,Z,W,H){U7.subVectors(W,Q),T7.subVectors(Z,Q),aJ.subVectors(J,Q);let $=U7.dot(U7),K=U7.dot(T7),X=U7.dot(aJ),U=T7.dot(T7),Y=T7.dot(aJ),N=$*U-K*K;if(N===0)return H.set(0,0,0),null;let G=1/N,E=(U*X-K*Y)*G,q=($*Y-K*X)*G;return H.set(1-E-q,q,E)}static containsPoint(J,Q,Z,W){if(this.getBarycoord(J,Q,Z,W,A7)===null)return!1;return A7.x>=0&&A7.y>=0&&A7.x+A7.y<=1}static getInterpolation(J,Q,Z,W,H,$,K,X){if(this.getBarycoord(J,Q,Z,W,A7)===null){if(X.x=0,X.y=0,"z"in X)X.z=0;if("w"in X)X.w=0;return null}return X.setScalar(0),X.addScaledVector(H,A7.x),X.addScaledVector($,A7.y),X.addScaledVector(K,A7.z),X}static getInterpolatedAttribute(J,Q,Z,W,H,$){return JQ.setScalar(0),QQ.setScalar(0),ZQ.setScalar(0),JQ.fromBufferAttribute(J,Q),QQ.fromBufferAttribute(J,Z),ZQ.fromBufferAttribute(J,W),$.setScalar(0),$.addScaledVector(JQ,H.x),$.addScaledVector(QQ,H.y),$.addScaledVector(ZQ,H.z),$}static isFrontFacing(J,Q,Z,W){return U7.subVectors(Z,Q),T7.subVectors(J,Q),U7.cross(T7).dot(W)<0?!0:!1}set(J,Q,Z){return this.a.copy(J),this.b.copy(Q),this.c.copy(Z),this}setFromPointsAndIndices(J,Q,Z,W){return this.a.copy(J[Q]),this.b.copy(J[Z]),this.c.copy(J[W]),this}setFromAttributeAndIndices(J,Q,Z,W){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,Z),this.c.fromBufferAttribute(J,W),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return U7.subVectors(this.c,this.b),T7.subVectors(this.a,this.b),U7.cross(T7).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return W7.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return W7.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,Z,W,H){return W7.getInterpolation(J,this.a,this.b,this.c,Q,Z,W,H)}containsPoint(J){return W7.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return W7.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let Z=this.a,W=this.b,H=this.c,$,K;i9.subVectors(W,Z),a9.subVectors(H,Z),rJ.subVectors(J,Z);let X=i9.dot(rJ),U=a9.dot(rJ);if(X<=0&&U<=0)return Q.copy(Z);tJ.subVectors(J,W);let Y=i9.dot(tJ),N=a9.dot(tJ);if(Y>=0&&N<=Y)return Q.copy(W);let G=X*N-Y*U;if(G<=0&&X>=0&&Y<=0)return $=X/(X-Y),Q.copy(Z).addScaledVector(i9,$);eJ.subVectors(J,H);let E=i9.dot(eJ),q=a9.dot(eJ);if(q>=0&&E<=q)return Q.copy(H);let V=E*U-X*q;if(V<=0&&U>=0&&q<=0)return K=U/(U-q),Q.copy(Z).addScaledVector(a9,K);let L=Y*q-E*N;if(L<=0&&N-Y>=0&&E-q>=0)return LW.subVectors(H,W),K=(N-Y)/(N-Y+(E-q)),Q.copy(W).addScaledVector(LW,K);let D=1/(L+V+G);return $=V*D,K=G*D,Q.copy(Z).addScaledVector(i9,$).addScaledVector(a9,K)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var vH={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},c7={h:0,s:0,l:0},k1={h:0,s:0,l:0};function WQ(J,Q,Z){if(Z<0)Z+=1;if(Z>1)Z-=1;if(Z<0.16666666666666666)return J+(Q-J)*6*Z;if(Z<0.5)return Q;if(Z<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-Z);return J}class o0{constructor(J,Q,Z){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,Z)}set(J,Q,Z){if(Q===void 0&&Z===void 0){let W=J;if(W&&W.isColor)this.copy(W);else if(typeof W==="number")this.setHex(W);else if(typeof W==="string")this.setStyle(W)}else this.setRGB(J,Q,Z);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,t0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,Z,W=t0.workingColorSpace){return this.r=J,this.g=Q,this.b=Z,t0.colorSpaceToWorking(this,W),this}setHSL(J,Q,Z,W=t0.workingColorSpace){if(J=$K(J,1),Q=a0(Q,0,1),Z=a0(Z,0,1),Q===0)this.r=this.g=this.b=Z;else{let H=Z<=0.5?Z*(1+Q):Z+Q-Z*Q,$=2*Z-H;this.r=WQ($,H,J+0.3333333333333333),this.g=WQ($,H,J),this.b=WQ($,H,J-0.3333333333333333)}return t0.colorSpaceToWorking(this,W),this}setStyle(J,Q="srgb"){function Z(H){if(H===void 0)return;if(parseFloat(H)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let W;if(W=/^(\w+)\(([^\)]*)\)/.exec(J)){let H,$=W[1],K=W[2];switch($){case"rgb":case"rgba":if(H=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K))return Z(H[4]),this.setRGB(Math.min(255,parseInt(H[1],10))/255,Math.min(255,parseInt(H[2],10))/255,Math.min(255,parseInt(H[3],10))/255,Q);if(H=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K))return Z(H[4]),this.setRGB(Math.min(100,parseInt(H[1],10))/100,Math.min(100,parseInt(H[2],10))/100,Math.min(100,parseInt(H[3],10))/100,Q);break;case"hsl":case"hsla":if(H=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K))return Z(H[4]),this.setHSL(parseFloat(H[1])/360,parseFloat(H[2])/100,parseFloat(H[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(W=/^\#([A-Fa-f\d]+)$/.exec(J)){let H=W[1],$=H.length;if($===3)return this.setRGB(parseInt(H.charAt(0),16)/15,parseInt(H.charAt(1),16)/15,parseInt(H.charAt(2),16)/15,Q);else if($===6)return this.setHex(parseInt(H,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let Z=vH[J.toLowerCase()];if(Z!==void 0)this.setHex(Z,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=j7(J.r),this.g=j7(J.g),this.b=j7(J.b),this}copyLinearToSRGB(J){return this.r=J8(J.r),this.g=J8(J.g),this.b=J8(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return t0.workingToColorSpace(j6.copy(this),J),Math.round(a0(j6.r*255,0,255))*65536+Math.round(a0(j6.g*255,0,255))*256+Math.round(a0(j6.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=t0.workingColorSpace){t0.workingToColorSpace(j6.copy(this),Q);let{r:Z,g:W,b:H}=j6,$=Math.max(Z,W,H),K=Math.min(Z,W,H),X,U,Y=(K+$)/2;if(K===$)X=0,U=0;else{let N=$-K;switch(U=Y<=0.5?N/($+K):N/(2-$-K),$){case Z:X=(W-H)/N+(W<H?6:0);break;case W:X=(H-Z)/N+2;break;case H:X=(Z-W)/N+4;break}X/=6}return J.h=X,J.s=U,J.l=Y,J}getRGB(J,Q=t0.workingColorSpace){return t0.workingToColorSpace(j6.copy(this),Q),J.r=j6.r,J.g=j6.g,J.b=j6.b,J}getStyle(J="srgb"){t0.workingToColorSpace(j6.copy(this),J);let{r:Q,g:Z,b:W}=j6;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${Z.toFixed(3)} ${W.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round(Z*255)},${Math.round(W*255)})`}offsetHSL(J,Q,Z){return this.getHSL(c7),this.setHSL(c7.h+J,c7.s+Q,c7.l+Z)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,Z){return this.r=J.r+(Q.r-J.r)*Z,this.g=J.g+(Q.g-J.g)*Z,this.b=J.b+(Q.b-J.b)*Z,this}lerpHSL(J,Q){this.getHSL(c7),J.getHSL(k1);let Z=gJ(c7.h,k1.h,Q),W=gJ(c7.s,k1.s,Q),H=gJ(c7.l,k1.l,Q);return this.setHSL(Z,W,H),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,Z=this.g,W=this.b,H=J.elements;return this.r=H[0]*Q+H[3]*Z+H[6]*W,this.g=H[1]*Q+H[4]*Z+H[7]*W,this.b=H[2]*Q+H[5]*Z+H[8]*W,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var j6=new o0;o0.NAMES=vH;var FK=0;class F9 extends r7{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:FK++}),this.uuid=m8(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new o0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let Z=J[Q];if(Z===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(W&&W.isColor)W.set(Z);else if(W&&W.isVector3&&(Z&&Z.isVector3))W.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let Z={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.color&&this.color.isColor)Z.color=this.color.getHex();if(this.roughness!==void 0)Z.roughness=this.roughness;if(this.metalness!==void 0)Z.metalness=this.metalness;if(this.sheen!==void 0)Z.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Z.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Z.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Z.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)Z.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Z.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Z.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Z.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Z.shininess=this.shininess;if(this.clearcoat!==void 0)Z.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Z.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Z.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Z.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Z.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,Z.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)Z.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)Z.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)Z.dispersion=this.dispersion;if(this.iridescence!==void 0)Z.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Z.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)Z.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Z.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Z.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)Z.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Z.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Z.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)Z.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)Z.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Z.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)Z.lightMap=this.lightMap.toJSON(J).uuid,Z.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Z.aoMap=this.aoMap.toJSON(J).uuid,Z.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Z.bumpMap=this.bumpMap.toJSON(J).uuid,Z.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Z.normalMap=this.normalMap.toJSON(J).uuid,Z.normalMapType=this.normalMapType,Z.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Z.displacementMap=this.displacementMap.toJSON(J).uuid,Z.displacementScale=this.displacementScale,Z.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Z.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Z.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Z.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)Z.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Z.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Z.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(Z.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)Z.combine=this.combine}if(this.envMapRotation!==void 0)Z.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Z.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Z.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Z.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Z.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)Z.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Z.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)Z.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Z.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)Z.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Z.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Z.size=this.size;if(this.shadowSide!==null)Z.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)Z.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)Z.blending=this.blending;if(this.side!==0)Z.side=this.side;if(this.vertexColors===!0)Z.vertexColors=!0;if(this.opacity<1)Z.opacity=this.opacity;if(this.transparent===!0)Z.transparent=!0;if(this.blendSrc!==204)Z.blendSrc=this.blendSrc;if(this.blendDst!==205)Z.blendDst=this.blendDst;if(this.blendEquation!==100)Z.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)Z.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)Z.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)Z.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)Z.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)Z.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)Z.depthFunc=this.depthFunc;if(this.depthTest===!1)Z.depthTest=this.depthTest;if(this.depthWrite===!1)Z.depthWrite=this.depthWrite;if(this.colorWrite===!1)Z.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)Z.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)Z.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)Z.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)Z.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)Z.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)Z.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)Z.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)Z.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)Z.rotation=this.rotation;if(this.polygonOffset===!0)Z.polygonOffset=!0;if(this.polygonOffsetFactor!==0)Z.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)Z.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)Z.linewidth=this.linewidth;if(this.dashSize!==void 0)Z.dashSize=this.dashSize;if(this.gapSize!==void 0)Z.gapSize=this.gapSize;if(this.scale!==void 0)Z.scale=this.scale;if(this.dithering===!0)Z.dithering=!0;if(this.alphaTest>0)Z.alphaTest=this.alphaTest;if(this.alphaHash===!0)Z.alphaHash=!0;if(this.alphaToCoverage===!0)Z.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)Z.premultipliedAlpha=!0;if(this.forceSinglePass===!0)Z.forceSinglePass=!0;if(this.wireframe===!0)Z.wireframe=!0;if(this.wireframeLinewidth>1)Z.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")Z.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")Z.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)Z.flatShading=!0;if(this.visible===!1)Z.visible=!1;if(this.toneMapped===!1)Z.toneMapped=!1;if(this.fog===!1)Z.fog=!1;if(Object.keys(this.userData).length>0)Z.userData=this.userData;function W(H){let $=[];for(let K in H){let X=H[K];delete X.metadata,$.push(X)}return $}if(Q){let H=W(J.textures),$=W(J.images);if(H.length>0)Z.textures=H;if($.length>0)Z.images=$}return Z}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,Z=null;if(Q!==null){let W=Q.length;Z=Array(W);for(let H=0;H!==W;++H)Z[H]=Q[H].clone()}return this.clippingPlanes=Z,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class r1 extends F9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new o0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new G7,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var C6=new b,B1=new y0,RK=0;class d6{constructor(J,Q,Z=!1){if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:RK++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=Z,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,Z){J*=this.itemSize,Z*=Q.itemSize;for(let W=0,H=this.itemSize;W<H;W++)this.array[J+W]=Q.array[Z+W];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,Z=this.count;Q<Z;Q++)B1.fromBufferAttribute(this,Q),B1.applyMatrix3(J),this.setXY(Q,B1.x,B1.y);else if(this.itemSize===3)for(let Q=0,Z=this.count;Q<Z;Q++)C6.fromBufferAttribute(this,Q),C6.applyMatrix3(J),this.setXYZ(Q,C6.x,C6.y,C6.z);return this}applyMatrix4(J){for(let Q=0,Z=this.count;Q<Z;Q++)C6.fromBufferAttribute(this,Q),C6.applyMatrix4(J),this.setXYZ(Q,C6.x,C6.y,C6.z);return this}applyNormalMatrix(J){for(let Q=0,Z=this.count;Q<Z;Q++)C6.fromBufferAttribute(this,Q),C6.applyNormalMatrix(J),this.setXYZ(Q,C6.x,C6.y,C6.z);return this}transformDirection(J){for(let Q=0,Z=this.count;Q<Z;Q++)C6.fromBufferAttribute(this,Q),C6.transformDirection(J),this.setXYZ(Q,C6.x,C6.y,C6.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let Z=this.array[J*this.itemSize+Q];if(this.normalized)Z=w8(Z,this.array);return Z}setComponent(J,Q,Z){if(this.normalized)Z=l6(Z,this.array);return this.array[J*this.itemSize+Q]=Z,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=w8(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=l6(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=w8(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=l6(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=w8(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=l6(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=w8(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=l6(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,Z){if(J*=this.itemSize,this.normalized)Q=l6(Q,this.array),Z=l6(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=Z,this}setXYZ(J,Q,Z,W){if(J*=this.itemSize,this.normalized)Q=l6(Q,this.array),Z=l6(Z,this.array),W=l6(W,this.array);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=W,this}setXYZW(J,Q,Z,W,H){if(J*=this.itemSize,this.normalized)Q=l6(Q,this.array),Z=l6(Z,this.array),W=l6(W,this.array),H=l6(H,this.array);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=W,this.array[J+3]=H,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class t1 extends d6{constructor(J,Q,Z){super(new Uint16Array(J),Q,Z)}}class e1 extends d6{constructor(J,Q,Z){super(new Uint32Array(J),Q,Z)}}class _6 extends d6{constructor(J,Q,Z){super(new Float32Array(J),Q,Z)}}var MK=0,Z7=new N6,HQ=new w6,r9=new b,a6=new O9,j8=new O9,I6=new b;class r6 extends r7{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:MK++}),this.uuid=m8(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((JZ(J))?e1:t1)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,Z=0){this.groups.push({start:J,count:Q,materialIndex:Z})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let Z=this.attributes.normal;if(Z!==void 0){let H=new m0().getNormalMatrix(J);Z.applyNormalMatrix(H),Z.needsUpdate=!0}let W=this.attributes.tangent;if(W!==void 0)W.transformDirection(J),W.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return Z7.makeRotationFromQuaternion(J),this.applyMatrix4(Z7),this}rotateX(J){return Z7.makeRotationX(J),this.applyMatrix4(Z7),this}rotateY(J){return Z7.makeRotationY(J),this.applyMatrix4(Z7),this}rotateZ(J){return Z7.makeRotationZ(J),this.applyMatrix4(Z7),this}translate(J,Q,Z){return Z7.makeTranslation(J,Q,Z),this.applyMatrix4(Z7),this}scale(J,Q,Z){return Z7.makeScale(J,Q,Z),this.applyMatrix4(Z7),this}lookAt(J){return HQ.lookAt(J),HQ.updateMatrix(),this.applyMatrix4(HQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(r9).negate(),this.translate(r9.x,r9.y,r9.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let Z=[];for(let W=0,H=J.length;W<H;W++){let $=J[W];Z.push($.x,$.y,$.z||0)}this.setAttribute("position",new _6(Z,3))}else{let Z=Math.min(J.length,Q.count);for(let W=0;W<Z;W++){let H=J[W];Q.setXYZ(W,H.x,H.y,H.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new O9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let Z=0,W=Q.length;Z<W;Z++){let H=Q[Z];if(a6.setFromBufferAttribute(H),this.morphTargetsRelative)I6.addVectors(this.boundingBox.min,a6.min),this.boundingBox.expandByPoint(I6),I6.addVectors(this.boundingBox.max,a6.max),this.boundingBox.expandByPoint(I6);else this.boundingBox.expandByPoint(a6.min),this.boundingBox.expandByPoint(a6.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new n8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(J){let Z=this.boundingSphere.center;if(a6.setFromBufferAttribute(J),Q)for(let H=0,$=Q.length;H<$;H++){let K=Q[H];if(j8.setFromBufferAttribute(K),this.morphTargetsRelative)I6.addVectors(a6.min,j8.min),a6.expandByPoint(I6),I6.addVectors(a6.max,j8.max),a6.expandByPoint(I6);else a6.expandByPoint(j8.min),a6.expandByPoint(j8.max)}a6.getCenter(Z);let W=0;for(let H=0,$=J.count;H<$;H++)I6.fromBufferAttribute(J,H),W=Math.max(W,Z.distanceToSquared(I6));if(Q)for(let H=0,$=Q.length;H<$;H++){let K=Q[H],X=this.morphTargetsRelative;for(let U=0,Y=K.count;U<Y;U++){if(I6.fromBufferAttribute(K,U),X)r9.fromBufferAttribute(J,U),I6.add(r9);W=Math.max(W,Z.distanceToSquared(I6))}}if(this.boundingSphere.radius=Math.sqrt(W),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Z,normal:W,uv:H}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new d6(new Float32Array(4*Z.count),4));let $=this.getAttribute("tangent"),K=[],X=[];for(let I=0;I<Z.count;I++)K[I]=new b,X[I]=new b;let U=new b,Y=new b,N=new b,G=new y0,E=new y0,q=new y0,V=new b,L=new b;function D(I,x,C){U.fromBufferAttribute(Z,I),Y.fromBufferAttribute(Z,x),N.fromBufferAttribute(Z,C),G.fromBufferAttribute(H,I),E.fromBufferAttribute(H,x),q.fromBufferAttribute(H,C),Y.sub(U),N.sub(U),E.sub(G),q.sub(G);let M=1/(E.x*q.y-q.x*E.y);if(!isFinite(M))return;V.copy(Y).multiplyScalar(q.y).addScaledVector(N,-E.y).multiplyScalar(M),L.copy(N).multiplyScalar(E.x).addScaledVector(Y,-q.x).multiplyScalar(M),K[I].add(V),K[x].add(V),K[C].add(V),X[I].add(L),X[x].add(L),X[C].add(L)}let F=this.groups;if(F.length===0)F=[{start:0,count:J.count}];for(let I=0,x=F.length;I<x;++I){let C=F[I],M=C.start,P=C.count;for(let f=M,g=M+P;f<g;f+=3)D(J.getX(f+0),J.getX(f+1),J.getX(f+2))}let _=new b,B=new b,z=new b,A=new b;function T(I){z.fromBufferAttribute(W,I),A.copy(z);let x=K[I];_.copy(x),_.sub(z.multiplyScalar(z.dot(x))).normalize(),B.crossVectors(A,x);let M=B.dot(X[I])<0?-1:1;$.setXYZW(I,_.x,_.y,_.z,M)}for(let I=0,x=F.length;I<x;++I){let C=F[I],M=C.start,P=C.count;for(let f=M,g=M+P;f<g;f+=3)T(J.getX(f+0)),T(J.getX(f+1)),T(J.getX(f+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let Z=this.getAttribute("normal");if(Z===void 0)Z=new d6(new Float32Array(Q.count*3),3),this.setAttribute("normal",Z);else for(let G=0,E=Z.count;G<E;G++)Z.setXYZ(G,0,0,0);let W=new b,H=new b,$=new b,K=new b,X=new b,U=new b,Y=new b,N=new b;if(J)for(let G=0,E=J.count;G<E;G+=3){let q=J.getX(G+0),V=J.getX(G+1),L=J.getX(G+2);W.fromBufferAttribute(Q,q),H.fromBufferAttribute(Q,V),$.fromBufferAttribute(Q,L),Y.subVectors($,H),N.subVectors(W,H),Y.cross(N),K.fromBufferAttribute(Z,q),X.fromBufferAttribute(Z,V),U.fromBufferAttribute(Z,L),K.add(Y),X.add(Y),U.add(Y),Z.setXYZ(q,K.x,K.y,K.z),Z.setXYZ(V,X.x,X.y,X.z),Z.setXYZ(L,U.x,U.y,U.z)}else for(let G=0,E=Q.count;G<E;G+=3)W.fromBufferAttribute(Q,G+0),H.fromBufferAttribute(Q,G+1),$.fromBufferAttribute(Q,G+2),Y.subVectors($,H),N.subVectors(W,H),Y.cross(N),Z.setXYZ(G+0,Y.x,Y.y,Y.z),Z.setXYZ(G+1,Y.x,Y.y,Y.z),Z.setXYZ(G+2,Y.x,Y.y,Y.z);this.normalizeNormals(),Z.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,Z=J.count;Q<Z;Q++)I6.fromBufferAttribute(J,Q),I6.normalize(),J.setXYZ(Q,I6.x,I6.y,I6.z)}toNonIndexed(){function J(K,X){let{array:U,itemSize:Y,normalized:N}=K,G=new U.constructor(X.length*Y),E=0,q=0;for(let V=0,L=X.length;V<L;V++){if(K.isInterleavedBufferAttribute)E=X[V]*K.data.stride+K.offset;else E=X[V]*Y;for(let D=0;D<Y;D++)G[q++]=U[E++]}return new d6(G,Y,N)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new r6,Z=this.index.array,W=this.attributes;for(let K in W){let X=W[K],U=J(X,Z);Q.setAttribute(K,U)}let H=this.morphAttributes;for(let K in H){let X=[],U=H[K];for(let Y=0,N=U.length;Y<N;Y++){let G=U[Y],E=J(G,Z);X.push(E)}Q.morphAttributes[K]=X}Q.morphTargetsRelative=this.morphTargetsRelative;let $=this.groups;for(let K=0,X=$.length;K<X;K++){let U=$[K];Q.addGroup(U.start,U.count,U.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let X=this.parameters;for(let U in X)if(X[U]!==void 0)J[U]=X[U];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let Z=this.attributes;for(let X in Z){let U=Z[X];J.data.attributes[X]=U.toJSON(J.data)}let W={},H=!1;for(let X in this.morphAttributes){let U=this.morphAttributes[X],Y=[];for(let N=0,G=U.length;N<G;N++){let E=U[N];Y.push(E.toJSON(J.data))}if(Y.length>0)W[X]=Y,H=!0}if(H)J.data.morphAttributes=W,J.data.morphTargetsRelative=this.morphTargetsRelative;let $=this.groups;if($.length>0)J.data.groups=JSON.parse(JSON.stringify($));let K=this.boundingSphere;if(K!==null)J.data.boundingSphere=K.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let Z=J.index;if(Z!==null)this.setIndex(Z.clone());let W=J.attributes;for(let U in W){let Y=W[U];this.setAttribute(U,Y.clone(Q))}let H=J.morphAttributes;for(let U in H){let Y=[],N=H[U];for(let G=0,E=N.length;G<E;G++)Y.push(N[G].clone(Q));this.morphAttributes[U]=Y}this.morphTargetsRelative=J.morphTargetsRelative;let $=J.groups;for(let U=0,Y=$.length;U<Y;U++){let N=$[U];this.addGroup(N.start,N.count,N.materialIndex)}let K=J.boundingBox;if(K!==null)this.boundingBox=K.clone();let X=J.boundingSphere;if(X!==null)this.boundingSphere=X.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var VW=new N6,G9=new HZ,C1=new n8,kW=new b,_1=new b,z1=new b,P1=new b,$Q=new b,I1=new b,BW=new b,w1=new b;class u6 extends w6{constructor(J=new r6,Q=new r1){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,Z=Object.keys(Q);if(Z.length>0){let W=Q[Z[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let H=0,$=W.length;H<$;H++){let K=W[H].name||String(H);this.morphTargetInfluences.push(0),this.morphTargetDictionary[K]=H}}}}getVertexPosition(J,Q){let Z=this.geometry,W=Z.attributes.position,H=Z.morphAttributes.position,$=Z.morphTargetsRelative;Q.fromBufferAttribute(W,J);let K=this.morphTargetInfluences;if(H&&K){I1.set(0,0,0);for(let X=0,U=H.length;X<U;X++){let Y=K[X],N=H[X];if(Y===0)continue;if($Q.fromBufferAttribute(N,J),$)I1.addScaledVector($Q,Y);else I1.addScaledVector($Q.sub(Q),Y)}Q.add(I1)}return Q}raycast(J,Q){let Z=this.geometry,W=this.material,H=this.matrixWorld;if(W===void 0)return;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(C1.copy(Z.boundingSphere),C1.applyMatrix4(H),G9.copy(J.ray).recast(J.near),C1.containsPoint(G9.origin)===!1){if(G9.intersectSphere(C1,kW)===null)return;if(G9.origin.distanceToSquared(kW)>(J.far-J.near)**2)return}if(VW.copy(H).invert(),G9.copy(J.ray).applyMatrix4(VW),Z.boundingBox!==null){if(G9.intersectsBox(Z.boundingBox)===!1)return}this._computeIntersections(J,Q,G9)}_computeIntersections(J,Q,Z){let W,H=this.geometry,$=this.material,K=H.index,X=H.attributes.position,U=H.attributes.uv,Y=H.attributes.uv1,N=H.attributes.normal,G=H.groups,E=H.drawRange;if(K!==null)if(Array.isArray($))for(let q=0,V=G.length;q<V;q++){let L=G[q],D=$[L.materialIndex],F=Math.max(L.start,E.start),_=Math.min(K.count,Math.min(L.start+L.count,E.start+E.count));for(let B=F,z=_;B<z;B+=3){let A=K.getX(B),T=K.getX(B+1),I=K.getX(B+2);if(W=T1(this,D,J,Z,U,Y,N,A,T,I),W)W.faceIndex=Math.floor(B/3),W.face.materialIndex=L.materialIndex,Q.push(W)}}else{let q=Math.max(0,E.start),V=Math.min(K.count,E.start+E.count);for(let L=q,D=V;L<D;L+=3){let F=K.getX(L),_=K.getX(L+1),B=K.getX(L+2);if(W=T1(this,$,J,Z,U,Y,N,F,_,B),W)W.faceIndex=Math.floor(L/3),Q.push(W)}}else if(X!==void 0)if(Array.isArray($))for(let q=0,V=G.length;q<V;q++){let L=G[q],D=$[L.materialIndex],F=Math.max(L.start,E.start),_=Math.min(X.count,Math.min(L.start+L.count,E.start+E.count));for(let B=F,z=_;B<z;B+=3){let A=B,T=B+1,I=B+2;if(W=T1(this,D,J,Z,U,Y,N,A,T,I),W)W.faceIndex=Math.floor(B/3),W.face.materialIndex=L.materialIndex,Q.push(W)}}else{let q=Math.max(0,E.start),V=Math.min(X.count,E.start+E.count);for(let L=q,D=V;L<D;L+=3){let F=L,_=L+1,B=L+2;if(W=T1(this,$,J,Z,U,Y,N,F,_,B),W)W.faceIndex=Math.floor(L/3),Q.push(W)}}}}function LK(J,Q,Z,W,H,$,K,X){let U;if(Q.side===1)U=W.intersectTriangle(K,$,H,!0,X);else U=W.intersectTriangle(H,$,K,Q.side===0,X);if(U===null)return null;w1.copy(X),w1.applyMatrix4(J.matrixWorld);let Y=Z.ray.origin.distanceTo(w1);if(Y<Z.near||Y>Z.far)return null;return{distance:Y,point:w1.clone(),object:J}}function T1(J,Q,Z,W,H,$,K,X,U,Y){J.getVertexPosition(X,_1),J.getVertexPosition(U,z1),J.getVertexPosition(Y,P1);let N=LK(J,Q,Z,W,_1,z1,P1,BW);if(N){let G=new b;if(W7.getBarycoord(BW,_1,z1,P1,G),H)N.uv=W7.getInterpolatedAttribute(H,X,U,Y,G,new y0);if($)N.uv1=W7.getInterpolatedAttribute($,X,U,Y,G,new y0);if(K){if(N.normal=W7.getInterpolatedAttribute(K,X,U,Y,G,new b),N.normal.dot(W.direction)>0)N.normal.multiplyScalar(-1)}let E={a:X,b:U,c:Y,normal:new b,materialIndex:0};W7.getNormal(_1,z1,P1,E.normal),N.face=E,N.barycoord=G}return N}class e7 extends r6{constructor(J=1,Q=1,Z=1,W=1,H=1,$=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:Z,widthSegments:W,heightSegments:H,depthSegments:$};let K=this;W=Math.floor(W),H=Math.floor(H),$=Math.floor($);let X=[],U=[],Y=[],N=[],G=0,E=0;q("z","y","x",-1,-1,Z,Q,J,$,H,0),q("z","y","x",1,-1,Z,Q,-J,$,H,1),q("x","z","y",1,1,J,Z,Q,W,$,2),q("x","z","y",1,-1,J,Z,-Q,W,$,3),q("x","y","z",1,-1,J,Q,Z,W,H,4),q("x","y","z",-1,-1,J,Q,-Z,W,H,5),this.setIndex(X),this.setAttribute("position",new _6(U,3)),this.setAttribute("normal",new _6(Y,3)),this.setAttribute("uv",new _6(N,2));function q(V,L,D,F,_,B,z,A,T,I,x){let C=B/T,M=z/I,P=B/2,f=z/2,g=A/2,h=T+1,m=I+1,s=0,J0=0,o=new b;for(let U0=0;U0<m;U0++){let F0=U0*M-f;for(let i=0;i<h;i++){let Q0=i*C-P;o[V]=Q0*F,o[L]=F0*_,o[D]=g,U.push(o.x,o.y,o.z),o[V]=0,o[L]=0,o[D]=A>0?1:-1,Y.push(o.x,o.y,o.z),N.push(i/T),N.push(1-U0/I),s+=1}}for(let U0=0;U0<I;U0++)for(let F0=0;F0<T;F0++){let i=G+F0+h*U0,Q0=G+F0+h*(U0+1),N0=G+(F0+1)+h*(U0+1),K0=G+(F0+1)+h*U0;X.push(i,Q0,K0),X.push(Q0,N0,K0),J0+=6}K.addGroup(E,J0,x),E+=J0,G+=s}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new e7(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function R9(J){let Q={};for(let Z in J){Q[Z]={};for(let W in J[Z]){let H=J[Z][W];if(H&&(H.isColor||H.isMatrix3||H.isMatrix4||H.isVector2||H.isVector3||H.isVector4||H.isTexture||H.isQuaternion))if(H.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[Z][W]=null;else Q[Z][W]=H.clone();else if(Array.isArray(H))Q[Z][W]=H.slice();else Q[Z][W]=H}}return Q}function v6(J){let Q={};for(let Z=0;Z<J.length;Z++){let W=R9(J[Z]);for(let H in W)Q[H]=W[H]}return Q}function VK(J){let Q=[];for(let Z=0;Z<J.length;Z++)Q.push(J[Z].clone());return Q}function $Z(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return t0.workingColorSpace}var fH={clone:R9,merge:v6},kK=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,BK=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class H7 extends F9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kK,this.fragmentShader=BK,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=R9(J.uniforms),this.uniformsGroups=VK(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let W in this.uniforms){let $=this.uniforms[W].value;if($&&$.isTexture)Q.uniforms[W]={type:"t",value:$.toJSON(J).uuid};else if($&&$.isColor)Q.uniforms[W]={type:"c",value:$.getHex()};else if($&&$.isVector2)Q.uniforms[W]={type:"v2",value:$.toArray()};else if($&&$.isVector3)Q.uniforms[W]={type:"v3",value:$.toArray()};else if($&&$.isVector4)Q.uniforms[W]={type:"v4",value:$.toArray()};else if($&&$.isMatrix3)Q.uniforms[W]={type:"m3",value:$.toArray()};else if($&&$.isMatrix4)Q.uniforms[W]={type:"m4",value:$.toArray()};else Q.uniforms[W]={value:$}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let Z={};for(let W in this.extensions)if(this.extensions[W]===!0)Z[W]=!0;if(Object.keys(Z).length>0)Q.extensions=Z;return Q}}class JJ extends w6{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new N6,this.projectionMatrix=new N6,this.projectionMatrixInverse=new N6,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var n7=new b,CW=new y0,_W=new y0;class h6 extends JJ{constructor(J=50,Q=1,Z=0.1,W=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=Z,this.far=W,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=v1*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(xJ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return v1*2*Math.atan(Math.tan(xJ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,Z){n7.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(n7.x,n7.y).multiplyScalar(-J/n7.z),n7.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(n7.x,n7.y).multiplyScalar(-J/n7.z)}getViewSize(J,Q){return this.getViewBounds(J,CW,_W),Q.subVectors(_W,CW)}setViewOffset(J,Q,Z,W,H,$){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=W,this.view.width=H,this.view.height=$,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(xJ*0.5*this.fov)/this.zoom,Z=2*Q,W=this.aspect*Z,H=-0.5*W,$=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:X,fullHeight:U}=$;H+=$.offsetX*W/X,Q-=$.offsetY*Z/U,W*=$.width/X,Z*=$.height/U}let K=this.filmOffset;if(K!==0)H+=J*K/this.getFilmWidth();this.projectionMatrix.makePerspective(H,H+W,Q,Q-Z,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var t9=-90,e9=1;class KZ extends w6{constructor(J,Q,Z){super();this.type="CubeCamera",this.renderTarget=Z,this.coordinateSystem=null,this.activeMipmapLevel=0;let W=new h6(t9,e9,J,Q);W.layers=this.layers,this.add(W);let H=new h6(t9,e9,J,Q);H.layers=this.layers,this.add(H);let $=new h6(t9,e9,J,Q);$.layers=this.layers,this.add($);let K=new h6(t9,e9,J,Q);K.layers=this.layers,this.add(K);let X=new h6(t9,e9,J,Q);X.layers=this.layers,this.add(X);let U=new h6(t9,e9,J,Q);U.layers=this.layers,this.add(U)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[Z,W,H,$,K,X]=Q;for(let U of Q)this.remove(U);if(J===2000)Z.up.set(0,1,0),Z.lookAt(1,0,0),W.up.set(0,1,0),W.lookAt(-1,0,0),H.up.set(0,0,-1),H.lookAt(0,1,0),$.up.set(0,0,1),$.lookAt(0,-1,0),K.up.set(0,1,0),K.lookAt(0,0,1),X.up.set(0,1,0),X.lookAt(0,0,-1);else if(J===2001)Z.up.set(0,-1,0),Z.lookAt(-1,0,0),W.up.set(0,-1,0),W.lookAt(1,0,0),H.up.set(0,0,1),H.lookAt(0,1,0),$.up.set(0,0,-1),$.lookAt(0,-1,0),K.up.set(0,-1,0),K.lookAt(0,0,1),X.up.set(0,-1,0),X.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let U of Q)this.add(U),U.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Z,activeMipmapLevel:W}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[H,$,K,X,U,Y]=this.children,N=J.getRenderTarget(),G=J.getActiveCubeFace(),E=J.getActiveMipmapLevel(),q=J.xr.enabled;J.xr.enabled=!1;let V=Z.texture.generateMipmaps;Z.texture.generateMipmaps=!1,J.setRenderTarget(Z,0,W),J.render(Q,H),J.setRenderTarget(Z,1,W),J.render(Q,$),J.setRenderTarget(Z,2,W),J.render(Q,K),J.setRenderTarget(Z,3,W),J.render(Q,X),J.setRenderTarget(Z,4,W),J.render(Q,U),Z.texture.generateMipmaps=V,J.setRenderTarget(Z,5,W),J.render(Q,Y),J.setRenderTarget(N,G,E),J.xr.enabled=q,Z.texture.needsPMREMUpdate=!0}}class QJ extends b6{constructor(J=[],Q=301,Z,W,H,$,K,X,U,Y){super(J,Q,Z,W,H,$,K,X,U,Y);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class XZ extends f7{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let Z={width:J,height:J,depth:1},W=[Z,Z,Z,Z,Z,Z];this.texture=new QJ(W),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let Z={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},W=new e7(5,5,5),H=new H7({name:"CubemapFromEquirect",uniforms:R9(Z.uniforms),vertexShader:Z.vertexShader,fragmentShader:Z.fragmentShader,side:1,blending:0});H.uniforms.tEquirect.value=Q;let $=new u6(W,H),K=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new KZ(1,10,this).update(J,$),Q.minFilter=K,$.geometry.dispose(),$.material.dispose(),this}clear(J,Q=!0,Z=!0,W=!0){let H=J.getRenderTarget();for(let $=0;$<6;$++)J.setRenderTarget(this,$),J.clear(Q,Z,W);J.setRenderTarget(H)}}class s7 extends w6{constructor(){super();this.isGroup=!0,this.type="Group"}}var CK={type:"move"};class s8{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new s7,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new s7,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new s7,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let Z of J.hand.values())this._getHandJoint(Q,Z)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,Z){let W=null,H=null,$=null,K=this._targetRay,X=this._grip,U=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(U&&J.hand){$=!0;for(let V of J.hand.values()){let L=Q.getJointPose(V,Z),D=this._getHandJoint(U,V);if(L!==null)D.matrix.fromArray(L.transform.matrix),D.matrix.decompose(D.position,D.rotation,D.scale),D.matrixWorldNeedsUpdate=!0,D.jointRadius=L.radius;D.visible=L!==null}let Y=U.joints["index-finger-tip"],N=U.joints["thumb-tip"],G=Y.position.distanceTo(N.position),E=0.02,q=0.005;if(U.inputState.pinching&&G>E+q)U.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!U.inputState.pinching&&G<=E-q)U.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(X!==null&&J.gripSpace){if(H=Q.getPose(J.gripSpace,Z),H!==null){if(X.matrix.fromArray(H.transform.matrix),X.matrix.decompose(X.position,X.rotation,X.scale),X.matrixWorldNeedsUpdate=!0,H.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(H.linearVelocity);else X.hasLinearVelocity=!1;if(H.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(H.angularVelocity);else X.hasAngularVelocity=!1}}if(K!==null){if(W=Q.getPose(J.targetRaySpace,Z),W===null&&H!==null)W=H;if(W!==null){if(K.matrix.fromArray(W.transform.matrix),K.matrix.decompose(K.position,K.rotation,K.scale),K.matrixWorldNeedsUpdate=!0,W.linearVelocity)K.hasLinearVelocity=!0,K.linearVelocity.copy(W.linearVelocity);else K.hasLinearVelocity=!1;if(W.angularVelocity)K.hasAngularVelocity=!0,K.angularVelocity.copy(W.angularVelocity);else K.hasAngularVelocity=!1;this.dispatchEvent(CK)}}}if(K!==null)K.visible=W!==null;if(X!==null)X.visible=H!==null;if(U!==null)U.visible=$!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let Z=new s7;Z.matrixAutoUpdate=!1,Z.visible=!1,J.joints[Q.jointName]=Z,J.add(Z)}return J.joints[Q.jointName]}}class o8{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new o0(J),this.density=Q}clone(){return new o8(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ZJ extends w6{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new G7,this.environmentIntensity=1,this.environmentRotation=new G7,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var KQ=new b,_K=new b,zK=new m0;class S7{constructor(J=new b(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,Z,W){return this.normal.set(J,Q,Z),this.constant=W,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,Z){let W=KQ.subVectors(Z,Q).cross(_K.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(W,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let Z=J.delta(KQ),W=this.normal.dot(Z);if(W===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let H=-(J.start.dot(this.normal)+this.constant)/W;if(H<0||H>1)return null;return Q.copy(J.start).addScaledVector(Z,H)}intersectsLine(J){let Q=this.distanceToPoint(J.start),Z=this.distanceToPoint(J.end);return Q<0&&Z>0||Z<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let Z=Q||zK.getNormalMatrix(J),W=this.coplanarPoint(KQ).applyMatrix4(J),H=this.normal.applyMatrix3(Z).normalize();return this.constant=-W.dot(H),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var E9=new n8,PK=new y0(0.5,0.5),A1=new b;class i8{constructor(J=new S7,Q=new S7,Z=new S7,W=new S7,H=new S7,$=new S7){this.planes=[J,Q,Z,W,H,$]}set(J,Q,Z,W,H,$){let K=this.planes;return K[0].copy(J),K[1].copy(Q),K[2].copy(Z),K[3].copy(W),K[4].copy(H),K[5].copy($),this}copy(J){let Q=this.planes;for(let Z=0;Z<6;Z++)Q[Z].copy(J.planes[Z]);return this}setFromProjectionMatrix(J,Q=2000,Z=!1){let W=this.planes,H=J.elements,$=H[0],K=H[1],X=H[2],U=H[3],Y=H[4],N=H[5],G=H[6],E=H[7],q=H[8],V=H[9],L=H[10],D=H[11],F=H[12],_=H[13],B=H[14],z=H[15];if(W[0].setComponents(U-$,E-Y,D-q,z-F).normalize(),W[1].setComponents(U+$,E+Y,D+q,z+F).normalize(),W[2].setComponents(U+K,E+N,D+V,z+_).normalize(),W[3].setComponents(U-K,E-N,D-V,z-_).normalize(),Z)W[4].setComponents(X,G,L,B).normalize(),W[5].setComponents(U-X,E-G,D-L,z-B).normalize();else if(W[4].setComponents(U-X,E-G,D-L,z-B).normalize(),Q===2000)W[5].setComponents(U+X,E+G,D+L,z+B).normalize();else if(Q===2001)W[5].setComponents(X,G,L,B).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();E9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();E9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(E9)}intersectsSprite(J){E9.center.set(0,0,0);let Q=PK.distanceTo(J.center);return E9.radius=0.7071067811865476+Q,E9.applyMatrix4(J.matrixWorld),this.intersectsSphere(E9)}intersectsSphere(J){let Q=this.planes,Z=J.center,W=-J.radius;for(let H=0;H<6;H++)if(Q[H].distanceToPoint(Z)<W)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let Z=0;Z<6;Z++){let W=Q[Z];if(A1.x=W.normal.x>0?J.max.x:J.min.x,A1.y=W.normal.y>0?J.max.y:J.min.y,A1.z=W.normal.z>0?J.max.z:J.min.z,W.distanceToPoint(A1)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class WJ extends b6{constructor(J,Q,Z=1014,W,H,$,K=1003,X=1003,U,Y=1026,N=1){if(Y!==1026&&Y!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let G={width:J,height:Q,depth:N};super(G,W,H,$,K,X,Y,Z,U);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new c8(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class HJ extends b6{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class U8 extends r6{constructor(J=1,Q=1,Z=1,W=32,H=1,$=!1,K=0,X=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:Z,radialSegments:W,heightSegments:H,openEnded:$,thetaStart:K,thetaLength:X};let U=this;W=Math.floor(W),H=Math.floor(H);let Y=[],N=[],G=[],E=[],q=0,V=[],L=Z/2,D=0;if(F(),$===!1){if(J>0)_(!0);if(Q>0)_(!1)}this.setIndex(Y),this.setAttribute("position",new _6(N,3)),this.setAttribute("normal",new _6(G,3)),this.setAttribute("uv",new _6(E,2));function F(){let B=new b,z=new b,A=0,T=(Q-J)/Z;for(let I=0;I<=H;I++){let x=[],C=I/H,M=C*(Q-J)+J;for(let P=0;P<=W;P++){let f=P/W,g=f*X+K,h=Math.sin(g),m=Math.cos(g);z.x=M*h,z.y=-C*Z+L,z.z=M*m,N.push(z.x,z.y,z.z),B.set(h,T,m).normalize(),G.push(B.x,B.y,B.z),E.push(f,1-C),x.push(q++)}V.push(x)}for(let I=0;I<W;I++)for(let x=0;x<H;x++){let C=V[x][I],M=V[x+1][I],P=V[x+1][I+1],f=V[x][I+1];if(J>0||x!==0)Y.push(C,M,f),A+=3;if(Q>0||x!==H-1)Y.push(M,P,f),A+=3}U.addGroup(D,A,0),D+=A}function _(B){let z=q,A=new y0,T=new b,I=0,x=B===!0?J:Q,C=B===!0?1:-1;for(let P=1;P<=W;P++)N.push(0,L*C,0),G.push(0,C,0),E.push(0.5,0.5),q++;let M=q;for(let P=0;P<=W;P++){let g=P/W*X+K,h=Math.cos(g),m=Math.sin(g);T.x=x*m,T.y=L*C,T.z=x*h,N.push(T.x,T.y,T.z),G.push(0,C,0),A.x=h*0.5+0.5,A.y=m*0.5*C+0.5,E.push(A.x,A.y),q++}for(let P=0;P<W;P++){let f=z+P,g=M+P;if(B===!0)Y.push(g,g+1,f);else Y.push(g+1,g,f);I+=3}U.addGroup(D,I,B===!0?1:2),D+=I}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new U8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class E7{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(J,Q){let Z=this.getUtoTmapping(J);return this.getPoint(Z,Q)}getPoints(J=5){let Q=[];for(let Z=0;Z<=J;Z++)Q.push(this.getPoint(Z/J));return Q}getSpacedPoints(J=5){let Q=[];for(let Z=0;Z<=J;Z++)Q.push(this.getPointAt(Z/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],Z,W=this.getPoint(0),H=0;Q.push(0);for(let $=1;$<=J;$++)Z=this.getPoint($/J),H+=Z.distanceTo(W),Q.push(H),W=Z;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let Z=this.getLengths(),W=0,H=Z.length,$;if(Q)$=Q;else $=J*Z[H-1];let K=0,X=H-1,U;while(K<=X)if(W=Math.floor(K+(X-K)/2),U=Z[W]-$,U<0)K=W+1;else if(U>0)X=W-1;else{X=W;break}if(W=X,Z[W]===$)return W/(H-1);let Y=Z[W],G=Z[W+1]-Y,E=($-Y)/G;return(W+E)/(H-1)}getTangent(J,Q){let W=J-0.0001,H=J+0.0001;if(W<0)W=0;if(H>1)H=1;let $=this.getPoint(W),K=this.getPoint(H),X=Q||($.isVector2?new y0:new b);return X.copy(K).sub($).normalize(),X}getTangentAt(J,Q){let Z=this.getUtoTmapping(J);return this.getTangent(Z,Q)}computeFrenetFrames(J,Q=!1){let Z=new b,W=[],H=[],$=[],K=new b,X=new N6;for(let E=0;E<=J;E++){let q=E/J;W[E]=this.getTangentAt(q,new b)}H[0]=new b,$[0]=new b;let U=Number.MAX_VALUE,Y=Math.abs(W[0].x),N=Math.abs(W[0].y),G=Math.abs(W[0].z);if(Y<=U)U=Y,Z.set(1,0,0);if(N<=U)U=N,Z.set(0,1,0);if(G<=U)Z.set(0,0,1);K.crossVectors(W[0],Z).normalize(),H[0].crossVectors(W[0],K),$[0].crossVectors(W[0],H[0]);for(let E=1;E<=J;E++){if(H[E]=H[E-1].clone(),$[E]=$[E-1].clone(),K.crossVectors(W[E-1],W[E]),K.length()>Number.EPSILON){K.normalize();let q=Math.acos(a0(W[E-1].dot(W[E]),-1,1));H[E].applyMatrix4(X.makeRotationAxis(K,q))}$[E].crossVectors(W[E],H[E])}if(Q===!0){let E=Math.acos(a0(H[0].dot(H[J]),-1,1));if(E/=J,W[0].dot(K.crossVectors(H[0],H[J]))>0)E=-E;for(let q=1;q<=J;q++)H[q].applyMatrix4(X.makeRotationAxis(W[q],E*q)),$[q].crossVectors(W[q],H[q])}return{tangents:W,normals:H,binormals:$}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class $J extends E7{constructor(J=0,Q=0,Z=1,W=1,H=0,$=Math.PI*2,K=!1,X=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=Z,this.yRadius=W,this.aStartAngle=H,this.aEndAngle=$,this.aClockwise=K,this.aRotation=X}getPoint(J,Q=new y0){let Z=Q,W=Math.PI*2,H=this.aEndAngle-this.aStartAngle,$=Math.abs(H)<Number.EPSILON;while(H<0)H+=W;while(H>W)H-=W;if(H<Number.EPSILON)if($)H=0;else H=W;if(this.aClockwise===!0&&!$)if(H===W)H=-W;else H=H-W;let K=this.aStartAngle+J*H,X=this.aX+this.xRadius*Math.cos(K),U=this.aY+this.yRadius*Math.sin(K);if(this.aRotation!==0){let Y=Math.cos(this.aRotation),N=Math.sin(this.aRotation),G=X-this.aX,E=U-this.aY;X=G*Y-E*N+this.aX,U=G*N+E*Y+this.aY}return Z.set(X,U)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class YZ extends $J{constructor(J,Q,Z,W,H,$){super(J,Q,Z,Z,W,H,$);this.isArcCurve=!0,this.type="ArcCurve"}}function UZ(){let J=0,Q=0,Z=0,W=0;function H($,K,X,U){J=$,Q=X,Z=-3*$+3*K-2*X-U,W=2*$-2*K+X+U}return{initCatmullRom:function($,K,X,U,Y){H(K,X,Y*(X-$),Y*(U-K))},initNonuniformCatmullRom:function($,K,X,U,Y,N,G){let E=(K-$)/Y-(X-$)/(Y+N)+(X-K)/N,q=(X-K)/N-(U-K)/(N+G)+(U-X)/G;E*=N,q*=N,H(K,X,E,q)},calc:function($){let K=$*$,X=K*$;return J+Q*$+Z*K+W*X}}}var S1=new b,XQ=new UZ,YQ=new UZ,UQ=new UZ;class M9 extends E7{constructor(J=[],Q=!1,Z="centripetal",W=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=Z,this.tension=W}getPoint(J,Q=new b){let Z=Q,W=this.points,H=W.length,$=(H-(this.closed?0:1))*J,K=Math.floor($),X=$-K;if(this.closed)K+=K>0?0:(Math.floor(Math.abs(K)/H)+1)*H;else if(X===0&&K===H-1)K=H-2,X=1;let U,Y;if(this.closed||K>0)U=W[(K-1)%H];else S1.subVectors(W[0],W[1]).add(W[0]),U=S1;let N=W[K%H],G=W[(K+1)%H];if(this.closed||K+2<H)Y=W[(K+2)%H];else S1.subVectors(W[H-1],W[H-2]).add(W[H-1]),Y=S1;if(this.curveType==="centripetal"||this.curveType==="chordal"){let E=this.curveType==="chordal"?0.5:0.25,q=Math.pow(U.distanceToSquared(N),E),V=Math.pow(N.distanceToSquared(G),E),L=Math.pow(G.distanceToSquared(Y),E);if(V<0.0001)V=1;if(q<0.0001)q=V;if(L<0.0001)L=V;XQ.initNonuniformCatmullRom(U.x,N.x,G.x,Y.x,q,V,L),YQ.initNonuniformCatmullRom(U.y,N.y,G.y,Y.y,q,V,L),UQ.initNonuniformCatmullRom(U.z,N.z,G.z,Y.z,q,V,L)}else if(this.curveType==="catmullrom")XQ.initCatmullRom(U.x,N.x,G.x,Y.x,this.tension),YQ.initCatmullRom(U.y,N.y,G.y,Y.y,this.tension),UQ.initCatmullRom(U.z,N.z,G.z,Y.z,this.tension);return Z.set(XQ.calc(X),YQ.calc(X),UQ.calc(X)),Z}copy(J){super.copy(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let W=J.points[Q];this.points.push(W.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,Z=this.points.length;Q<Z;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let W=J.points[Q];this.points.push(new b().fromArray(W))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function zW(J,Q,Z,W,H){let $=(W-Q)*0.5,K=(H-Z)*0.5,X=J*J,U=J*X;return(2*Z-2*W+$+K)*U+(-3*Z+3*W-2*$-K)*X+$*J+Z}function IK(J,Q){let Z=1-J;return Z*Z*Q}function wK(J,Q){return 2*(1-J)*J*Q}function TK(J,Q){return J*J*Q}function v8(J,Q,Z,W){return IK(J,Q)+wK(J,Z)+TK(J,W)}function AK(J,Q){let Z=1-J;return Z*Z*Z*Q}function SK(J,Q){let Z=1-J;return 3*Z*Z*J*Q}function jK(J,Q){return 3*(1-J)*J*J*Q}function vK(J,Q){return J*J*J*Q}function f8(J,Q,Z,W,H){return AK(J,Q)+SK(J,Z)+jK(J,W)+vK(J,H)}class GZ extends E7{constructor(J=new y0,Q=new y0,Z=new y0,W=new y0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=Z,this.v3=W}getPoint(J,Q=new y0){let Z=Q,W=this.v0,H=this.v1,$=this.v2,K=this.v3;return Z.set(f8(J,W.x,H.x,$.x,K.x),f8(J,W.y,H.y,$.y,K.y)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class EZ extends E7{constructor(J=new b,Q=new b,Z=new b,W=new b){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=Z,this.v3=W}getPoint(J,Q=new b){let Z=Q,W=this.v0,H=this.v1,$=this.v2,K=this.v3;return Z.set(f8(J,W.x,H.x,$.x,K.x),f8(J,W.y,H.y,$.y,K.y),f8(J,W.z,H.z,$.z,K.z)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class NZ extends E7{constructor(J=new y0,Q=new y0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new y0){let Z=Q;if(J===1)Z.copy(this.v2);else Z.copy(this.v2).sub(this.v1),Z.multiplyScalar(J).add(this.v1);return Z}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new y0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class qZ extends E7{constructor(J=new b,Q=new b){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new b){let Z=Q;if(J===1)Z.copy(this.v2);else Z.copy(this.v2).sub(this.v1),Z.multiplyScalar(J).add(this.v1);return Z}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new b){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class DZ extends E7{constructor(J=new y0,Q=new y0,Z=new y0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=Z}getPoint(J,Q=new y0){let Z=Q,W=this.v0,H=this.v1,$=this.v2;return Z.set(v8(J,W.x,H.x,$.x),v8(J,W.y,H.y,$.y)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class KJ extends E7{constructor(J=new b,Q=new b,Z=new b){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=Z}getPoint(J,Q=new b){let Z=Q,W=this.v0,H=this.v1,$=this.v2;return Z.set(v8(J,W.x,H.x,$.x),v8(J,W.y,H.y,$.y),v8(J,W.z,H.z,$.z)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class OZ extends E7{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new y0){let Z=Q,W=this.points,H=(W.length-1)*J,$=Math.floor(H),K=H-$,X=W[$===0?$:$-1],U=W[$],Y=W[$>W.length-2?W.length-1:$+1],N=W[$>W.length-3?W.length-1:$+2];return Z.set(zW(K,X.x,U.x,Y.x,N.x),zW(K,X.y,U.y,Y.y,N.y)),Z}copy(J){super.copy(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let W=J.points[Q];this.points.push(W.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,Z=this.points.length;Q<Z;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let W=J.points[Q];this.points.push(new y0().fromArray(W))}return this}}var fK=Object.freeze({__proto__:null,ArcCurve:YZ,CatmullRomCurve3:M9,CubicBezierCurve:GZ,CubicBezierCurve3:EZ,EllipseCurve:$J,LineCurve:NZ,LineCurve3:qZ,QuadraticBezierCurve:DZ,QuadraticBezierCurve3:KJ,SplineCurve:OZ});class a8 extends r6{constructor(J=1,Q=1,Z=1,W=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:Z,heightSegments:W};let H=J/2,$=Q/2,K=Math.floor(Z),X=Math.floor(W),U=K+1,Y=X+1,N=J/K,G=Q/X,E=[],q=[],V=[],L=[];for(let D=0;D<Y;D++){let F=D*G-$;for(let _=0;_<U;_++){let B=_*N-H;q.push(B,-F,0),V.push(0,0,1),L.push(_/K),L.push(1-D/X)}}for(let D=0;D<X;D++)for(let F=0;F<K;F++){let _=F+U*D,B=F+U*(D+1),z=F+1+U*(D+1),A=F+1+U*D;E.push(_,B,A),E.push(B,z,A)}this.setIndex(E),this.setAttribute("position",new _6(q,3)),this.setAttribute("normal",new _6(V,3)),this.setAttribute("uv",new _6(L,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new a8(J.width,J.height,J.widthSegments,J.heightSegments)}}class G8 extends r6{constructor(J=1,Q=32,Z=16,W=0,H=Math.PI*2,$=0,K=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:Z,phiStart:W,phiLength:H,thetaStart:$,thetaLength:K},Q=Math.max(3,Math.floor(Q)),Z=Math.max(2,Math.floor(Z));let X=Math.min($+K,Math.PI),U=0,Y=[],N=new b,G=new b,E=[],q=[],V=[],L=[];for(let D=0;D<=Z;D++){let F=[],_=D/Z,B=0;if(D===0&&$===0)B=0.5/Q;else if(D===Z&&X===Math.PI)B=-0.5/Q;for(let z=0;z<=Q;z++){let A=z/Q;N.x=-J*Math.cos(W+A*H)*Math.sin($+_*K),N.y=J*Math.cos($+_*K),N.z=J*Math.sin(W+A*H)*Math.sin($+_*K),q.push(N.x,N.y,N.z),G.copy(N).normalize(),V.push(G.x,G.y,G.z),L.push(A+B,1-_),F.push(U++)}Y.push(F)}for(let D=0;D<Z;D++)for(let F=0;F<Q;F++){let _=Y[D][F+1],B=Y[D][F],z=Y[D+1][F],A=Y[D+1][F+1];if(D!==0||$>0)E.push(_,B,A);if(D!==Z-1||X<Math.PI)E.push(B,z,A)}this.setIndex(E),this.setAttribute("position",new _6(q,3)),this.setAttribute("normal",new _6(V,3)),this.setAttribute("uv",new _6(L,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new G8(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class r8 extends r6{constructor(J=new KJ(new b(-1,-1,0),new b(-1,1,0),new b(1,1,0)),Q=64,Z=1,W=8,H=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:Z,radialSegments:W,closed:H};let $=J.computeFrenetFrames(Q,H);this.tangents=$.tangents,this.normals=$.normals,this.binormals=$.binormals;let K=new b,X=new b,U=new y0,Y=new b,N=[],G=[],E=[],q=[];V(),this.setIndex(q),this.setAttribute("position",new _6(N,3)),this.setAttribute("normal",new _6(G,3)),this.setAttribute("uv",new _6(E,2));function V(){for(let _=0;_<Q;_++)L(_);L(H===!1?Q:0),F(),D()}function L(_){Y=J.getPointAt(_/Q,Y);let B=$.normals[_],z=$.binormals[_];for(let A=0;A<=W;A++){let T=A/W*Math.PI*2,I=Math.sin(T),x=-Math.cos(T);X.x=x*B.x+I*z.x,X.y=x*B.y+I*z.y,X.z=x*B.z+I*z.z,X.normalize(),G.push(X.x,X.y,X.z),K.x=Y.x+Z*X.x,K.y=Y.y+Z*X.y,K.z=Y.z+Z*X.z,N.push(K.x,K.y,K.z)}}function D(){for(let _=1;_<=Q;_++)for(let B=1;B<=W;B++){let z=(W+1)*(_-1)+(B-1),A=(W+1)*_+(B-1),T=(W+1)*_+B,I=(W+1)*(_-1)+B;q.push(z,A,I),q.push(A,T,I)}}function F(){for(let _=0;_<=Q;_++)for(let B=0;B<=W;B++)U.x=_/Q,U.y=B/W,E.push(U.x,U.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new r8(new fK[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class E8 extends F9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new o0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new o0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new y0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new G7,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class FZ extends F9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class RZ extends F9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function j1(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function yK(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class N8{constructor(J,Q,Z,W){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=W!==void 0?W:new Q.constructor(Z),this.sampleValues=Q,this.valueSize=Z,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,Z=this._cachedIndex,W=Q[Z],H=Q[Z-1];Z:{J:{let $;Q:{W:if(!(J<W)){for(let K=Z+2;;){if(W===void 0){if(J<H)break W;return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}if(Z===K)break;if(H=W,W=Q[++Z],J<W)break J}$=Q.length;break Q}if(!(J>=H)){let K=Q[1];if(J<K)Z=2,H=K;for(let X=Z-2;;){if(H===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===X)break;if(W=H,H=Q[--Z-1],J>=H)break J}$=Z,Z=0;break Q}break Z}while(Z<$){let K=Z+$>>>1;if(J<Q[K])$=K;else Z=K+1}if(W=Q[Z],H=Q[Z-1],H===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(W===void 0)return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}this._cachedIndex=Z,this.intervalChanged_(Z,H,W)}return this.interpolate_(Z,H,J,W)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,Z=this.sampleValues,W=this.valueSize,H=J*W;for(let $=0;$!==W;++$)Q[$]=Z[H+$];return Q}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class MZ extends N8{constructor(J,Q,Z,W){super(J,Q,Z,W);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,Z){let W=this.parameterPositions,H=J-2,$=J+1,K=W[H],X=W[$];if(K===void 0)switch(this.getSettings_().endingStart){case 2401:H=J,K=2*Q-Z;break;case 2402:H=W.length-2,K=Q+W[H]-W[H+1];break;default:H=J,K=Z}if(X===void 0)switch(this.getSettings_().endingEnd){case 2401:$=J,X=2*Z-Q;break;case 2402:$=1,X=Z+W[1]-W[0];break;default:$=J-1,X=Q}let U=(Z-Q)*0.5,Y=this.valueSize;this._weightPrev=U/(Q-K),this._weightNext=U/(X-Z),this._offsetPrev=H*Y,this._offsetNext=$*Y}interpolate_(J,Q,Z,W){let H=this.resultBuffer,$=this.sampleValues,K=this.valueSize,X=J*K,U=X-K,Y=this._offsetPrev,N=this._offsetNext,G=this._weightPrev,E=this._weightNext,q=(Z-Q)/(W-Q),V=q*q,L=V*q,D=-G*L+2*G*V-G*q,F=(1+G)*L+(-1.5-2*G)*V+(-0.5+G)*q+1,_=(-1-E)*L+(1.5+E)*V+0.5*q,B=E*L-E*V;for(let z=0;z!==K;++z)H[z]=D*$[Y+z]+F*$[U+z]+_*$[X+z]+B*$[N+z];return H}}class LZ extends N8{constructor(J,Q,Z,W){super(J,Q,Z,W)}interpolate_(J,Q,Z,W){let H=this.resultBuffer,$=this.sampleValues,K=this.valueSize,X=J*K,U=X-K,Y=(Z-Q)/(W-Q),N=1-Y;for(let G=0;G!==K;++G)H[G]=$[U+G]*N+$[X+G]*Y;return H}}class VZ extends N8{constructor(J,Q,Z,W){super(J,Q,Z,W)}interpolate_(J){return this.copySampleValue_(J-1)}}class $7{constructor(J,Q,Z,W){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=j1(Q,this.TimeBufferType),this.values=j1(Z,this.ValueBufferType),this.setInterpolation(W||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,Z;if(Q.toJSON!==this.toJSON)Z=Q.toJSON(J);else{Z={name:J.name,times:j1(J.times,Array),values:j1(J.values,Array)};let W=J.getInterpolation();if(W!==J.DefaultInterpolation)Z.interpolation=W}return Z.type=J.ValueTypeName,Z}InterpolantFactoryMethodDiscrete(J){return new VZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new LZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new MZ(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let Z="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Z);return console.warn("THREE.KeyframeTrack:",Z),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let Z=0,W=Q.length;Z!==W;++Z)Q[Z]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let Z=0,W=Q.length;Z!==W;++Z)Q[Z]*=J}return this}trim(J,Q){let Z=this.times,W=Z.length,H=0,$=W-1;while(H!==W&&Z[H]<J)++H;while($!==-1&&Z[$]>Q)--$;if(++$,H!==0||$!==W){if(H>=$)$=Math.max($,1),H=$-1;let K=this.getValueSize();this.times=Z.slice(H,$),this.values=this.values.slice(H*K,$*K)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let Z=this.times,W=this.values,H=Z.length;if(H===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let $=null;for(let K=0;K!==H;K++){let X=Z[K];if(typeof X==="number"&&isNaN(X)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,K,X),J=!1;break}if($!==null&&$>X){console.error("THREE.KeyframeTrack: Out of order keys.",this,K,X,$),J=!1;break}$=X}if(W!==void 0){if(yK(W))for(let K=0,X=W.length;K!==X;++K){let U=W[K];if(isNaN(U)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,K,U),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),Z=this.getValueSize(),W=this.getInterpolation()===2302,H=J.length-1,$=1;for(let K=1;K<H;++K){let X=!1,U=J[K],Y=J[K+1];if(U!==Y&&(K!==1||U!==J[0]))if(!W){let N=K*Z,G=N-Z,E=N+Z;for(let q=0;q!==Z;++q){let V=Q[N+q];if(V!==Q[G+q]||V!==Q[E+q]){X=!0;break}}}else X=!0;if(X){if(K!==$){J[$]=J[K];let N=K*Z,G=$*Z;for(let E=0;E!==Z;++E)Q[G+E]=Q[N+E]}++$}}if(H>0){J[$]=J[H];for(let K=H*Z,X=$*Z,U=0;U!==Z;++U)Q[X+U]=Q[K+U];++$}if($!==J.length)this.times=J.slice(0,$),this.values=Q.slice(0,$*Z);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),W=new this.constructor(this.name,J,Q);return W.createInterpolant=this.createInterpolant,W}}$7.prototype.ValueTypeName="";$7.prototype.TimeBufferType=Float32Array;$7.prototype.ValueBufferType=Float32Array;$7.prototype.DefaultInterpolation=2301;class L9 extends $7{constructor(J,Q,Z){super(J,Q,Z)}}L9.prototype.ValueTypeName="bool";L9.prototype.ValueBufferType=Array;L9.prototype.DefaultInterpolation=2300;L9.prototype.InterpolantFactoryMethodLinear=void 0;L9.prototype.InterpolantFactoryMethodSmooth=void 0;class kZ extends $7{constructor(J,Q,Z,W){super(J,Q,Z,W)}}kZ.prototype.ValueTypeName="color";class BZ extends $7{constructor(J,Q,Z,W){super(J,Q,Z,W)}}BZ.prototype.ValueTypeName="number";class CZ extends N8{constructor(J,Q,Z,W){super(J,Q,Z,W)}interpolate_(J,Q,Z,W){let H=this.resultBuffer,$=this.sampleValues,K=this.valueSize,X=(Z-Q)/(W-Q),U=J*K;for(let Y=U+K;U!==Y;U+=4)t7.slerpFlat(H,0,$,U-K,$,U,X);return H}}class XJ extends $7{constructor(J,Q,Z,W){super(J,Q,Z,W)}InterpolantFactoryMethodLinear(J){return new CZ(this.times,this.values,this.getValueSize(),J)}}XJ.prototype.ValueTypeName="quaternion";XJ.prototype.InterpolantFactoryMethodSmooth=void 0;class V9 extends $7{constructor(J,Q,Z){super(J,Q,Z)}}V9.prototype.ValueTypeName="string";V9.prototype.ValueBufferType=Array;V9.prototype.DefaultInterpolation=2300;V9.prototype.InterpolantFactoryMethodLinear=void 0;V9.prototype.InterpolantFactoryMethodSmooth=void 0;class _Z extends $7{constructor(J,Q,Z,W){super(J,Q,Z,W)}}_Z.prototype.ValueTypeName="vector";class zZ{constructor(J,Q,Z){let W=this,H=!1,$=0,K=0,X=void 0,U=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=Z,this.abortController=new AbortController,this.itemStart=function(Y){if(K++,H===!1){if(W.onStart!==void 0)W.onStart(Y,$,K)}H=!0},this.itemEnd=function(Y){if($++,W.onProgress!==void 0)W.onProgress(Y,$,K);if($===K){if(H=!1,W.onLoad!==void 0)W.onLoad()}},this.itemError=function(Y){if(W.onError!==void 0)W.onError(Y)},this.resolveURL=function(Y){if(X)return X(Y);return Y},this.setURLModifier=function(Y){return X=Y,this},this.addHandler=function(Y,N){return U.push(Y,N),this},this.removeHandler=function(Y){let N=U.indexOf(Y);if(N!==-1)U.splice(N,2);return this},this.getHandler=function(Y){for(let N=0,G=U.length;N<G;N+=2){let E=U[N],q=U[N+1];if(E.global)E.lastIndex=0;if(E.test(Y))return q}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var yH=new zZ;class PZ{constructor(J){this.manager=J!==void 0?J:yH,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let Z=this;return new Promise(function(W,H){Z.load(J,W,Q,H)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}abort(){return this}}PZ.DEFAULT_MATERIAL_NAME="__DEFAULT";class YJ extends w6{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new o0(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class UJ extends YJ{constructor(J,Q,Z){super(J,Z);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(w6.DEFAULT_UP),this.updateMatrix(),this.groundColor=new o0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var GQ=new N6,PW=new b,IW=new b;class hH{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new y0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new N6,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new i8,this._frameExtents=new y0(1,1),this._viewportCount=1,this._viewports=[new R6(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,Z=this.matrix;if(PW.setFromMatrixPosition(J.matrixWorld),Q.position.copy(PW),IW.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(IW),Q.updateMatrixWorld(),GQ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(GQ,Q.coordinateSystem,Q.reversedDepth),Q.reversedDepth)Z.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else Z.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);Z.multiply(GQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}class GJ extends JJ{constructor(J=-1,Q=1,Z=1,W=-1,H=0.1,$=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=Z,this.bottom=W,this.near=H,this.far=$,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,Z,W,H,$){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=W,this.view.width=H,this.view.height=$,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),Z=(this.right+this.left)/2,W=(this.top+this.bottom)/2,H=Z-J,$=Z+J,K=W+Q,X=W-Q;if(this.view!==null&&this.view.enabled){let U=(this.right-this.left)/this.view.fullWidth/this.zoom,Y=(this.top-this.bottom)/this.view.fullHeight/this.zoom;H+=U*this.view.offsetX,$=H+U*this.view.width,K-=Y*this.view.offsetY,X=K-Y*this.view.height}this.projectionMatrix.makeOrthographic(H,$,K,X,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class bH extends hH{constructor(){super(new GJ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class EJ extends YJ{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(w6.DEFAULT_UP),this.updateMatrix(),this.target=new w6,this.shadow=new bH}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class IZ extends h6{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J}}var wZ="\\[\\]\\.:\\/",hK=new RegExp("["+wZ+"]","g"),TZ="[^"+wZ+"]",bK="[^"+wZ.replace("\\.","")+"]",xK=/((?:WC+[\/:])*)/.source.replace("WC",TZ),gK=/(WCOD+)?/.source.replace("WCOD",bK),pK=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",TZ),lK=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",TZ),dK=new RegExp("^"+xK+gK+pK+lK+"$"),uK=["material","materials","bones","map"];class xH{constructor(J,Q,Z){let W=Z||Z6.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,W)}getValue(J,Q){this.bind();let Z=this._targetGroup.nCachedObjects_,W=this._bindings[Z];if(W!==void 0)W.getValue(J,Q)}setValue(J,Q){let Z=this._bindings;for(let W=this._targetGroup.nCachedObjects_,H=Z.length;W!==H;++W)Z[W].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].unbind()}}class Z6{constructor(J,Q,Z){this.path=Q,this.parsedPath=Z||Z6.parseTrackName(Q),this.node=Z6.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,Z){if(!(J&&J.isAnimationObjectGroup))return new Z6(J,Q,Z);else return new Z6.Composite(J,Q,Z)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(hK,"")}static parseTrackName(J){let Q=dK.exec(J);if(Q===null)throw Error("PropertyBinding: Cannot parse trackName: "+J);let Z={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},W=Z.nodeName&&Z.nodeName.lastIndexOf(".");if(W!==void 0&&W!==-1){let H=Z.nodeName.substring(W+1);if(uK.indexOf(H)!==-1)Z.nodeName=Z.nodeName.substring(0,W),Z.objectName=H}if(Z.propertyName===null||Z.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+J);return Z}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let Z=J.skeleton.getBoneByName(Q);if(Z!==void 0)return Z}if(J.children){let Z=function(H){for(let $=0;$<H.length;$++){let K=H[$];if(K.name===Q||K.uuid===Q)return K;let X=Z(K.children);if(X)return X}return null},W=Z(J.children);if(W)return W}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let Z=this.resolvedProperty;for(let W=0,H=Z.length;W!==H;++W)J[Q++]=Z[W]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let Z=this.resolvedProperty;for(let W=0,H=Z.length;W!==H;++W)Z[W]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let W=0,H=Z.length;W!==H;++W)Z[W]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let W=0,H=Z.length;W!==H;++W)Z[W]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,Z=Q.objectName,W=Q.propertyName,H=Q.propertyIndex;if(!J)J=Z6.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(Z){let U=Q.objectIndex;switch(Z){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let Y=0;Y<J.length;Y++)if(J[Y].name===U){U=Y;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[Z]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[Z]}if(U!==void 0){if(J[U]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[U]}}let $=J[W];if($===void 0){let U=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+U+"."+W+" but it wasn't found.",J);return}let K=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)K=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)K=this.Versioning.MatrixWorldNeedsUpdate;let X=this.BindingType.Direct;if(H!==void 0){if(W==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[H]!==void 0)H=J.morphTargetDictionary[H]}X=this.BindingType.ArrayElement,this.resolvedProperty=$,this.propertyIndex=H}else if($.fromArray!==void 0&&$.toArray!==void 0)X=this.BindingType.HasFromToArray,this.resolvedProperty=$;else if(Array.isArray($))X=this.BindingType.EntireArray,this.resolvedProperty=$;else this.propertyName=W;this.getValue=this.GetterByBindingType[X],this.setValue=this.SetterByBindingTypeAndVersioning[X][K]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Z6.Composite=xH;Z6.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Z6.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Z6.prototype.GetterByBindingType=[Z6.prototype._getValue_direct,Z6.prototype._getValue_array,Z6.prototype._getValue_arrayElement,Z6.prototype._getValue_toArray];Z6.prototype.SetterByBindingTypeAndVersioning=[[Z6.prototype._setValue_direct,Z6.prototype._setValue_direct_setNeedsUpdate,Z6.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Z6.prototype._setValue_array,Z6.prototype._setValue_array_setNeedsUpdate,Z6.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Z6.prototype._setValue_arrayElement,Z6.prototype._setValue_arrayElement_setNeedsUpdate,Z6.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Z6.prototype._setValue_fromArray,Z6.prototype._setValue_fromArray_setNeedsUpdate,Z6.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kE=new Float32Array(1);function AZ(J,Q,Z,W){let H=mK(W);switch(Z){case 1021:return J*Q;case 1028:return J*Q/H.components*H.byteLength;case 1029:return J*Q/H.components*H.byteLength;case 1030:return J*Q*2/H.components*H.byteLength;case 1031:return J*Q*2/H.components*H.byteLength;case 1022:return J*Q*3/H.components*H.byteLength;case 1023:return J*Q*4/H.components*H.byteLength;case 1033:return J*Q*4/H.components*H.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${Z} format.`)}function mK(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function Y$(){let J=null,Q=!1,Z=null,W=null;function H($,K){Z($,K),W=J.requestAnimationFrame(H)}return{start:function(){if(Q===!0)return;if(Z===null)return;W=J.requestAnimationFrame(H),Q=!0},stop:function(){J.cancelAnimationFrame(W),Q=!1},setAnimationLoop:function($){Z=$},setContext:function($){J=$}}}function rK(J){let Q=new WeakMap;function Z(X,U){let{array:Y,usage:N}=X,G=Y.byteLength,E=J.createBuffer();J.bindBuffer(U,E),J.bufferData(U,Y,N),X.onUploadCallback();let q;if(Y instanceof Float32Array)q=J.FLOAT;else if(typeof Float16Array<"u"&&Y instanceof Float16Array)q=J.HALF_FLOAT;else if(Y instanceof Uint16Array)if(X.isFloat16BufferAttribute)q=J.HALF_FLOAT;else q=J.UNSIGNED_SHORT;else if(Y instanceof Int16Array)q=J.SHORT;else if(Y instanceof Uint32Array)q=J.UNSIGNED_INT;else if(Y instanceof Int32Array)q=J.INT;else if(Y instanceof Int8Array)q=J.BYTE;else if(Y instanceof Uint8Array)q=J.UNSIGNED_BYTE;else if(Y instanceof Uint8ClampedArray)q=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+Y);return{buffer:E,type:q,bytesPerElement:Y.BYTES_PER_ELEMENT,version:X.version,size:G}}function W(X,U,Y){let{array:N,updateRanges:G}=U;if(J.bindBuffer(Y,X),G.length===0)J.bufferSubData(Y,0,N);else{G.sort((q,V)=>q.start-V.start);let E=0;for(let q=1;q<G.length;q++){let V=G[E],L=G[q];if(L.start<=V.start+V.count+1)V.count=Math.max(V.count,L.start+L.count-V.start);else++E,G[E]=L}G.length=E+1;for(let q=0,V=G.length;q<V;q++){let L=G[q];J.bufferSubData(Y,L.start*N.BYTES_PER_ELEMENT,N,L.start,L.count)}U.clearUpdateRanges()}U.onUploadCallback()}function H(X){if(X.isInterleavedBufferAttribute)X=X.data;return Q.get(X)}function $(X){if(X.isInterleavedBufferAttribute)X=X.data;let U=Q.get(X);if(U)J.deleteBuffer(U.buffer),Q.delete(X)}function K(X,U){if(X.isInterleavedBufferAttribute)X=X.data;if(X.isGLBufferAttribute){let N=Q.get(X);if(!N||N.version<X.version)Q.set(X,{buffer:X.buffer,type:X.type,bytesPerElement:X.elementSize,version:X.version});return}let Y=Q.get(X);if(Y===void 0)Q.set(X,Z(X,U));else if(Y.version<X.version){if(Y.size!==X.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");W(Y.buffer,X,U),Y.version=X.version}}return{get:H,remove:$,update:K}}var tK=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eK=`#ifdef USE_ALPHAHASH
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
#endif`,JX=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,QX=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ZX=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,WX=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,HX=`#ifdef USE_AOMAP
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
#endif`,$X=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,KX=`#ifdef USE_BATCHING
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
#endif`,XX=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,YX=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,UX=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,GX=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,EX=`#ifdef USE_IRIDESCENCE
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
#endif`,NX=`#ifdef USE_BUMPMAP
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
#endif`,qX=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,DX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,OX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,FX=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,RX=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,MX=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,LX=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,VX=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kX=`#define PI 3.141592653589793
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
} // validated`,BX=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,CX=`vec3 transformedNormal = objectNormal;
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
#endif`,_X=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zX=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,PX=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,IX=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wX="gl_FragColor = linearToOutputTexel( gl_FragColor );",TX=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,AX=`#ifdef USE_ENVMAP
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
#endif`,SX=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,jX=`#ifdef USE_ENVMAP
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
#endif`,vX=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fX=`#ifdef USE_ENVMAP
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
#endif`,yX=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hX=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bX=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xX=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gX=`#ifdef USE_GRADIENTMAP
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
}`,pX=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lX=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uX=`uniform bool receiveShadow;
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
#endif`,mX=`#ifdef USE_ENVMAP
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
#endif`,cX=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sX=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,oX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iX=`PhysicalMaterial material;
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
#endif`,aX=`struct PhysicalMaterial {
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
}`,rX=`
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
#endif`,tX=`#if defined( RE_IndirectDiffuse )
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
#endif`,eX=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,JY=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,QY=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZY=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,WY=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,HY=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$Y=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,KY=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,XY=`#if defined( USE_POINTS_UV )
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
#endif`,YY=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,UY=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,GY=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,EY=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,NY=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qY=`#ifdef USE_MORPHTARGETS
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
#endif`,DY=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OY=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,FY=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,RY=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MY=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LY=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,VY=`#ifdef USE_NORMALMAP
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
#endif`,kY=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,BY=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,CY=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_Y=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zY=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,PY=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,IY=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wY=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,TY=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,AY=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,SY=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jY=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yY=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hY=`float getShadowMask() {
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
}`,bY=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xY=`#ifdef USE_SKINNING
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
#endif`,gY=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pY=`#ifdef USE_SKINNING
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
#endif`,lY=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dY=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uY=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mY=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cY=`#ifdef USE_TRANSMISSION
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
#endif`,nY=`#ifdef USE_TRANSMISSION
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
#endif`,sY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aY=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rY=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tY=`uniform sampler2D t2D;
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
}`,eY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JU=`#ifdef ENVMAP_TYPE_CUBE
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
}`,QU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZU=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WU=`#include <common>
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
}`,HU=`#if DEPTH_PACKING == 3200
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
}`,$U=`#define DISTANCE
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
}`,KU=`#define DISTANCE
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
}`,XU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,YU=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UU=`uniform float scale;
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
}`,GU=`uniform vec3 diffuse;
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
}`,EU=`#include <common>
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
}`,NU=`uniform vec3 diffuse;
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
}`,qU=`#define LAMBERT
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
}`,DU=`#define LAMBERT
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
}`,OU=`#define MATCAP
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
}`,FU=`#define MATCAP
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
}`,RU=`#define NORMAL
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
}`,MU=`#define NORMAL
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
}`,LU=`#define PHONG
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
}`,VU=`#define PHONG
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
}`,kU=`#define STANDARD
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
}`,BU=`#define STANDARD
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
}`,CU=`#define TOON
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
}`,_U=`#define TOON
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
}`,zU=`uniform float size;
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
}`,PU=`uniform vec3 diffuse;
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
}`,IU=`#include <common>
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
}`,wU=`uniform vec3 color;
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
}`,TU=`uniform float rotation;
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
}`,AU=`uniform vec3 diffuse;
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
}`,c0={alphahash_fragment:tK,alphahash_pars_fragment:eK,alphamap_fragment:JX,alphamap_pars_fragment:QX,alphatest_fragment:ZX,alphatest_pars_fragment:WX,aomap_fragment:HX,aomap_pars_fragment:$X,batching_pars_vertex:KX,batching_vertex:XX,begin_vertex:YX,beginnormal_vertex:UX,bsdfs:GX,iridescence_fragment:EX,bumpmap_pars_fragment:NX,clipping_planes_fragment:qX,clipping_planes_pars_fragment:DX,clipping_planes_pars_vertex:OX,clipping_planes_vertex:FX,color_fragment:RX,color_pars_fragment:MX,color_pars_vertex:LX,color_vertex:VX,common:kX,cube_uv_reflection_fragment:BX,defaultnormal_vertex:CX,displacementmap_pars_vertex:_X,displacementmap_vertex:zX,emissivemap_fragment:PX,emissivemap_pars_fragment:IX,colorspace_fragment:wX,colorspace_pars_fragment:TX,envmap_fragment:AX,envmap_common_pars_fragment:SX,envmap_pars_fragment:jX,envmap_pars_vertex:vX,envmap_physical_pars_fragment:mX,envmap_vertex:fX,fog_vertex:yX,fog_pars_vertex:hX,fog_fragment:bX,fog_pars_fragment:xX,gradientmap_pars_fragment:gX,lightmap_pars_fragment:pX,lights_lambert_fragment:lX,lights_lambert_pars_fragment:dX,lights_pars_begin:uX,lights_toon_fragment:cX,lights_toon_pars_fragment:nX,lights_phong_fragment:sX,lights_phong_pars_fragment:oX,lights_physical_fragment:iX,lights_physical_pars_fragment:aX,lights_fragment_begin:rX,lights_fragment_maps:tX,lights_fragment_end:eX,logdepthbuf_fragment:JY,logdepthbuf_pars_fragment:QY,logdepthbuf_pars_vertex:ZY,logdepthbuf_vertex:WY,map_fragment:HY,map_pars_fragment:$Y,map_particle_fragment:KY,map_particle_pars_fragment:XY,metalnessmap_fragment:YY,metalnessmap_pars_fragment:UY,morphinstance_vertex:GY,morphcolor_vertex:EY,morphnormal_vertex:NY,morphtarget_pars_vertex:qY,morphtarget_vertex:DY,normal_fragment_begin:OY,normal_fragment_maps:FY,normal_pars_fragment:RY,normal_pars_vertex:MY,normal_vertex:LY,normalmap_pars_fragment:VY,clearcoat_normal_fragment_begin:kY,clearcoat_normal_fragment_maps:BY,clearcoat_pars_fragment:CY,iridescence_pars_fragment:_Y,opaque_fragment:zY,packing:PY,premultiplied_alpha_fragment:IY,project_vertex:wY,dithering_fragment:TY,dithering_pars_fragment:AY,roughnessmap_fragment:SY,roughnessmap_pars_fragment:jY,shadowmap_pars_fragment:vY,shadowmap_pars_vertex:fY,shadowmap_vertex:yY,shadowmask_pars_fragment:hY,skinbase_vertex:bY,skinning_pars_vertex:xY,skinning_vertex:gY,skinnormal_vertex:pY,specularmap_fragment:lY,specularmap_pars_fragment:dY,tonemapping_fragment:uY,tonemapping_pars_fragment:mY,transmission_fragment:cY,transmission_pars_fragment:nY,uv_pars_fragment:sY,uv_pars_vertex:oY,uv_vertex:iY,worldpos_vertex:aY,background_vert:rY,background_frag:tY,backgroundCube_vert:eY,backgroundCube_frag:JU,cube_vert:QU,cube_frag:ZU,depth_vert:WU,depth_frag:HU,distanceRGBA_vert:$U,distanceRGBA_frag:KU,equirect_vert:XU,equirect_frag:YU,linedashed_vert:UU,linedashed_frag:GU,meshbasic_vert:EU,meshbasic_frag:NU,meshlambert_vert:qU,meshlambert_frag:DU,meshmatcap_vert:OU,meshmatcap_frag:FU,meshnormal_vert:RU,meshnormal_frag:MU,meshphong_vert:LU,meshphong_frag:VU,meshphysical_vert:kU,meshphysical_frag:BU,meshtoon_vert:CU,meshtoon_frag:_U,points_vert:zU,points_frag:PU,shadow_vert:IU,shadow_frag:wU,sprite_vert:TU,sprite_frag:AU},O0={common:{diffuse:{value:new o0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new m0},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new m0}},envmap:{envMap:{value:null},envMapRotation:{value:new m0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new m0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new m0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new m0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new m0},normalScale:{value:new y0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new m0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new m0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new m0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new m0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new o0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new o0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0},uvTransform:{value:new m0}},sprite:{diffuse:{value:new o0(16777215)},opacity:{value:1},center:{value:new y0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new m0},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0}}},V7={basic:{uniforms:v6([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.fog]),vertexShader:c0.meshbasic_vert,fragmentShader:c0.meshbasic_frag},lambert:{uniforms:v6([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,O0.lights,{emissive:{value:new o0(0)}}]),vertexShader:c0.meshlambert_vert,fragmentShader:c0.meshlambert_frag},phong:{uniforms:v6([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,O0.lights,{emissive:{value:new o0(0)},specular:{value:new o0(1118481)},shininess:{value:30}}]),vertexShader:c0.meshphong_vert,fragmentShader:c0.meshphong_frag},standard:{uniforms:v6([O0.common,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.roughnessmap,O0.metalnessmap,O0.fog,O0.lights,{emissive:{value:new o0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:c0.meshphysical_vert,fragmentShader:c0.meshphysical_frag},toon:{uniforms:v6([O0.common,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.gradientmap,O0.fog,O0.lights,{emissive:{value:new o0(0)}}]),vertexShader:c0.meshtoon_vert,fragmentShader:c0.meshtoon_frag},matcap:{uniforms:v6([O0.common,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,{matcap:{value:null}}]),vertexShader:c0.meshmatcap_vert,fragmentShader:c0.meshmatcap_frag},points:{uniforms:v6([O0.points,O0.fog]),vertexShader:c0.points_vert,fragmentShader:c0.points_frag},dashed:{uniforms:v6([O0.common,O0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:c0.linedashed_vert,fragmentShader:c0.linedashed_frag},depth:{uniforms:v6([O0.common,O0.displacementmap]),vertexShader:c0.depth_vert,fragmentShader:c0.depth_frag},normal:{uniforms:v6([O0.common,O0.bumpmap,O0.normalmap,O0.displacementmap,{opacity:{value:1}}]),vertexShader:c0.meshnormal_vert,fragmentShader:c0.meshnormal_frag},sprite:{uniforms:v6([O0.sprite,O0.fog]),vertexShader:c0.sprite_vert,fragmentShader:c0.sprite_frag},background:{uniforms:{uvTransform:{value:new m0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:c0.background_vert,fragmentShader:c0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new m0}},vertexShader:c0.backgroundCube_vert,fragmentShader:c0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:c0.cube_vert,fragmentShader:c0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:c0.equirect_vert,fragmentShader:c0.equirect_frag},distanceRGBA:{uniforms:v6([O0.common,O0.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:c0.distanceRGBA_vert,fragmentShader:c0.distanceRGBA_frag},shadow:{uniforms:v6([O0.lights,O0.fog,{color:{value:new o0(0)},opacity:{value:1}}]),vertexShader:c0.shadow_vert,fragmentShader:c0.shadow_frag}};V7.physical={uniforms:v6([V7.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new m0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new m0},clearcoatNormalScale:{value:new y0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new m0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new m0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new m0},sheen:{value:0},sheenColor:{value:new o0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new m0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new m0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new m0},transmissionSamplerSize:{value:new y0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new m0},attenuationDistance:{value:0},attenuationColor:{value:new o0(0)},specularColor:{value:new o0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new m0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new m0},anisotropyVector:{value:new y0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new m0}}]),vertexShader:c0.meshphysical_vert,fragmentShader:c0.meshphysical_frag};var NJ={r:0,b:0,g:0},k9=new G7,SU=new N6;function jU(J,Q,Z,W,H,$,K){let X=new o0(0),U=$===!0?0:1,Y,N,G=null,E=0,q=null;function V(B){let z=B.isScene===!0?B.background:null;if(z&&z.isTexture)z=(B.backgroundBlurriness>0?Z:Q).get(z);return z}function L(B){let z=!1,A=V(B);if(A===null)F(X,U);else if(A&&A.isColor)F(A,1),z=!0;let T=J.xr.getEnvironmentBlendMode();if(T==="additive")W.buffers.color.setClear(0,0,0,1,K);else if(T==="alpha-blend")W.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||z)W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function D(B,z){let A=V(z);if(A&&(A.isCubeTexture||A.mapping===x8)){if(N===void 0)N=new u6(new e7(1,1,1),new H7({name:"BackgroundCubeMaterial",uniforms:R9(V7.backgroundCube.uniforms),vertexShader:V7.backgroundCube.vertexShader,fragmentShader:V7.backgroundCube.fragmentShader,side:x6,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),N.geometry.deleteAttribute("normal"),N.geometry.deleteAttribute("uv"),N.onBeforeRender=function(T,I,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(N.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),H.update(N);if(k9.copy(z.backgroundRotation),k9.x*=-1,k9.y*=-1,k9.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1)k9.y*=-1,k9.z*=-1;if(N.material.uniforms.envMap.value=A,N.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,N.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,N.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,N.material.uniforms.backgroundRotation.value.setFromMatrix4(SU.makeRotationFromEuler(k9)),N.material.toneMapped=t0.getTransfer(A.colorSpace)!==G6,G!==A||E!==A.version||q!==J.toneMapping)N.material.needsUpdate=!0,G=A,E=A.version,q=J.toneMapping;N.layers.enableAll(),B.unshift(N,N.geometry,N.material,0,0,null)}else if(A&&A.isTexture){if(Y===void 0)Y=new u6(new a8(2,2),new H7({name:"BackgroundMaterial",uniforms:R9(V7.background.uniforms),vertexShader:V7.background.vertexShader,fragmentShader:V7.background.fragmentShader,side:Z8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Y.geometry.deleteAttribute("normal"),Object.defineProperty(Y.material,"map",{get:function(){return this.uniforms.t2D.value}}),H.update(Y);if(Y.material.uniforms.t2D.value=A,Y.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,Y.material.toneMapped=t0.getTransfer(A.colorSpace)!==G6,A.matrixAutoUpdate===!0)A.updateMatrix();if(Y.material.uniforms.uvTransform.value.copy(A.matrix),G!==A||E!==A.version||q!==J.toneMapping)Y.material.needsUpdate=!0,G=A,E=A.version,q=J.toneMapping;Y.layers.enableAll(),B.unshift(Y,Y.geometry,Y.material,0,0,null)}}function F(B,z){B.getRGB(NJ,$Z(J)),W.buffers.color.setClear(NJ.r,NJ.g,NJ.b,z,K)}function _(){if(N!==void 0)N.geometry.dispose(),N.material.dispose(),N=void 0;if(Y!==void 0)Y.geometry.dispose(),Y.material.dispose(),Y=void 0}return{getClearColor:function(){return X},setClearColor:function(B,z=1){X.set(B),U=z,F(X,U)},getClearAlpha:function(){return U},setClearAlpha:function(B){U=B,F(X,U)},render:L,addToRenderList:D,dispose:_}}function vU(J,Q){let Z=J.getParameter(J.MAX_VERTEX_ATTRIBS),W={},H=E(null),$=H,K=!1;function X(M,P,f,g,h){let m=!1,s=G(g,f,P);if($!==s)$=s,Y($.object);if(m=q(M,g,f,h),m)V(M,g,f,h);if(h!==null)Q.update(h,J.ELEMENT_ARRAY_BUFFER);if(m||K){if(K=!1,z(M,P,f,g),h!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(h).buffer)}}function U(){return J.createVertexArray()}function Y(M){return J.bindVertexArray(M)}function N(M){return J.deleteVertexArray(M)}function G(M,P,f){let g=f.wireframe===!0,h=W[M.id];if(h===void 0)h={},W[M.id]=h;let m=h[P.id];if(m===void 0)m={},h[P.id]=m;let s=m[g];if(s===void 0)s=E(U()),m[g]=s;return s}function E(M){let P=[],f=[],g=[];for(let h=0;h<Z;h++)P[h]=0,f[h]=0,g[h]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:f,attributeDivisors:g,object:M,attributes:{},index:null}}function q(M,P,f,g){let h=$.attributes,m=P.attributes,s=0,J0=f.getAttributes();for(let o in J0)if(J0[o].location>=0){let F0=h[o],i=m[o];if(i===void 0){if(o==="instanceMatrix"&&M.instanceMatrix)i=M.instanceMatrix;if(o==="instanceColor"&&M.instanceColor)i=M.instanceColor}if(F0===void 0)return!0;if(F0.attribute!==i)return!0;if(i&&F0.data!==i.data)return!0;s++}if($.attributesNum!==s)return!0;if($.index!==g)return!0;return!1}function V(M,P,f,g){let h={},m=P.attributes,s=0,J0=f.getAttributes();for(let o in J0)if(J0[o].location>=0){let F0=m[o];if(F0===void 0){if(o==="instanceMatrix"&&M.instanceMatrix)F0=M.instanceMatrix;if(o==="instanceColor"&&M.instanceColor)F0=M.instanceColor}let i={};if(i.attribute=F0,F0&&F0.data)i.data=F0.data;h[o]=i,s++}$.attributes=h,$.attributesNum=s,$.index=g}function L(){let M=$.newAttributes;for(let P=0,f=M.length;P<f;P++)M[P]=0}function D(M){F(M,0)}function F(M,P){let{newAttributes:f,enabledAttributes:g,attributeDivisors:h}=$;if(f[M]=1,g[M]===0)J.enableVertexAttribArray(M),g[M]=1;if(h[M]!==P)J.vertexAttribDivisor(M,P),h[M]=P}function _(){let{newAttributes:M,enabledAttributes:P}=$;for(let f=0,g=P.length;f<g;f++)if(P[f]!==M[f])J.disableVertexAttribArray(f),P[f]=0}function B(M,P,f,g,h,m,s){if(s===!0)J.vertexAttribIPointer(M,P,f,h,m);else J.vertexAttribPointer(M,P,f,g,h,m)}function z(M,P,f,g){L();let h=g.attributes,m=f.getAttributes(),s=P.defaultAttributeValues;for(let J0 in m){let o=m[J0];if(o.location>=0){let U0=h[J0];if(U0===void 0){if(J0==="instanceMatrix"&&M.instanceMatrix)U0=M.instanceMatrix;if(J0==="instanceColor"&&M.instanceColor)U0=M.instanceColor}if(U0!==void 0){let{normalized:F0,itemSize:i}=U0,Q0=Q.get(U0);if(Q0===void 0)continue;let{buffer:N0,type:K0,bytesPerElement:u}=Q0,r=K0===J.INT||K0===J.UNSIGNED_INT||U0.gpuType===FQ;if(U0.isInterleavedBufferAttribute){let t=U0.data,q0=t.stride,C0=U0.offset;if(t.isInstancedInterleavedBuffer){for(let l0=0;l0<o.locationSize;l0++)F(o.location+l0,t.meshPerAttribute);if(M.isInstancedMesh!==!0&&g._maxInstanceCount===void 0)g._maxInstanceCount=t.meshPerAttribute*t.count}else for(let l0=0;l0<o.locationSize;l0++)D(o.location+l0);J.bindBuffer(J.ARRAY_BUFFER,N0);for(let l0=0;l0<o.locationSize;l0++)B(o.location+l0,i/o.locationSize,K0,F0,q0*u,(C0+i/o.locationSize*l0)*u,r)}else{if(U0.isInstancedBufferAttribute){for(let t=0;t<o.locationSize;t++)F(o.location+t,U0.meshPerAttribute);if(M.isInstancedMesh!==!0&&g._maxInstanceCount===void 0)g._maxInstanceCount=U0.meshPerAttribute*U0.count}else for(let t=0;t<o.locationSize;t++)D(o.location+t);J.bindBuffer(J.ARRAY_BUFFER,N0);for(let t=0;t<o.locationSize;t++)B(o.location+t,i/o.locationSize,K0,F0,i*u,i/o.locationSize*t*u,r)}}else if(s!==void 0){let F0=s[J0];if(F0!==void 0)switch(F0.length){case 2:J.vertexAttrib2fv(o.location,F0);break;case 3:J.vertexAttrib3fv(o.location,F0);break;case 4:J.vertexAttrib4fv(o.location,F0);break;default:J.vertexAttrib1fv(o.location,F0)}}}}_()}function A(){x();for(let M in W){let P=W[M];for(let f in P){let g=P[f];for(let h in g)N(g[h].object),delete g[h];delete P[f]}delete W[M]}}function T(M){if(W[M.id]===void 0)return;let P=W[M.id];for(let f in P){let g=P[f];for(let h in g)N(g[h].object),delete g[h];delete P[f]}delete W[M.id]}function I(M){for(let P in W){let f=W[P];if(f[M.id]===void 0)continue;let g=f[M.id];for(let h in g)N(g[h].object),delete g[h];delete f[M.id]}}function x(){if(C(),K=!0,$===H)return;$=H,Y($.object)}function C(){H.geometry=null,H.program=null,H.wireframe=!1}return{setup:X,reset:x,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:I,initAttributes:L,enableAttribute:D,disableUnusedAttributes:_}}function fU(J,Q,Z){let W;function H(Y){W=Y}function $(Y,N){J.drawArrays(W,Y,N),Z.update(N,W,1)}function K(Y,N,G){if(G===0)return;J.drawArraysInstanced(W,Y,N,G),Z.update(N,W,G)}function X(Y,N,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(W,Y,0,N,0,G);let q=0;for(let V=0;V<G;V++)q+=N[V];Z.update(q,W,1)}function U(Y,N,G,E){if(G===0)return;let q=Q.get("WEBGL_multi_draw");if(q===null)for(let V=0;V<Y.length;V++)K(Y[V],N[V],E[V]);else{q.multiDrawArraysInstancedWEBGL(W,Y,0,N,0,E,0,G);let V=0;for(let L=0;L<G;L++)V+=N[L]*E[L];Z.update(V,W,1)}}this.setMode=H,this.render=$,this.renderInstances=K,this.renderMultiDraw=X,this.renderMultiDrawInstances=U}function yU(J,Q,Z,W){let H;function $(){if(H!==void 0)return H;if(Q.has("EXT_texture_filter_anisotropic")===!0){let I=Q.get("EXT_texture_filter_anisotropic");H=J.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else H=0;return H}function K(I){if(I!==L7&&W.convert(I)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function X(I){let x=I===l8&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(I!==i7&&W.convert(I)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==a7&&!x)return!1;return!0}function U(I){if(I==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";I="mediump"}if(I==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let Y=Z.precision!==void 0?Z.precision:"highp",N=U(Y);if(N!==Y)console.warn("THREE.WebGLRenderer:",Y,"not supported, using",N,"instead."),Y=N;let G=Z.logarithmicDepthBuffer===!0,E=Z.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),q=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=J.getParameter(J.MAX_TEXTURE_SIZE),D=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),F=J.getParameter(J.MAX_VERTEX_ATTRIBS),_=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),B=J.getParameter(J.MAX_VARYING_VECTORS),z=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),A=V>0,T=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:$,getMaxPrecision:U,textureFormatReadable:K,textureTypeReadable:X,precision:Y,logarithmicDepthBuffer:G,reversedDepthBuffer:E,maxTextures:q,maxVertexTextures:V,maxTextureSize:L,maxCubemapSize:D,maxAttributes:F,maxVertexUniforms:_,maxVaryings:B,maxFragmentUniforms:z,vertexTextures:A,maxSamples:T}}function hU(J){let Q=this,Z=null,W=0,H=!1,$=!1,K=new S7,X=new m0,U={value:null,needsUpdate:!1};this.uniform=U,this.numPlanes=0,this.numIntersection=0,this.init=function(G,E){let q=G.length!==0||E||W!==0||H;return H=E,W=G.length,q},this.beginShadows=function(){$=!0,N(null)},this.endShadows=function(){$=!1},this.setGlobalState=function(G,E){Z=N(G,E,0)},this.setState=function(G,E,q){let{clippingPlanes:V,clipIntersection:L,clipShadows:D}=G,F=J.get(G);if(!H||V===null||V.length===0||$&&!D)if($)N(null);else Y();else{let _=$?0:W,B=_*4,z=F.clippingState||null;U.value=z,z=N(V,E,B,q);for(let A=0;A!==B;++A)z[A]=Z[A];F.clippingState=z,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=_}};function Y(){if(U.value!==Z)U.value=Z,U.needsUpdate=W>0;Q.numPlanes=W,Q.numIntersection=0}function N(G,E,q,V){let L=G!==null?G.length:0,D=null;if(L!==0){if(D=U.value,V!==!0||D===null){let F=q+L*4,_=E.matrixWorldInverse;if(X.getNormalMatrix(_),D===null||D.length<F)D=new Float32Array(F);for(let B=0,z=q;B!==L;++B,z+=4)K.copy(G[B]).applyMatrix4(_,X),K.normal.toArray(D,z),D[z+3]=K.constant}U.value=D,U.needsUpdate=!0}return Q.numPlanes=L,Q.numIntersection=0,D}}function bU(J){let Q=new WeakMap;function Z(K,X){if(X===l1)K.mapping=H8;else if(X===d1)K.mapping=N9;return K}function W(K){if(K&&K.isTexture){let X=K.mapping;if(X===l1||X===d1)if(Q.has(K)){let U=Q.get(K).texture;return Z(U,K.mapping)}else{let U=K.image;if(U&&U.height>0){let Y=new XZ(U.height);return Y.fromEquirectangularTexture(J,K),Q.set(K,Y),K.addEventListener("dispose",H),Z(Y.texture,K.mapping)}else return null}}return K}function H(K){let X=K.target;X.removeEventListener("dispose",H);let U=Q.get(X);if(U!==void 0)Q.delete(X),U.dispose()}function $(){Q=new WeakMap}return{get:W,dispose:$}}var D8=4,gH=[0.125,0.215,0.35,0.446,0.526,0.582],_9=20,SZ=new GJ,pH=new o0,jZ=null,vZ=0,fZ=0,yZ=!1,C9=(1+Math.sqrt(5))/2,q8=1/C9,lH=[new b(-C9,q8,0),new b(C9,q8,0),new b(-q8,0,C9),new b(q8,0,C9),new b(0,C9,-q8),new b(0,C9,q8),new b(-1,1,-1),new b(1,1,-1),new b(-1,1,1),new b(1,1,1)],xU=new b;class bZ{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,Z=0.1,W=100,H={}){let{size:$=256,position:K=xU}=H;jZ=this._renderer.getRenderTarget(),vZ=this._renderer.getActiveCubeFace(),fZ=this._renderer.getActiveMipmapLevel(),yZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize($);let X=this._allocateTargets();if(X.depthBuffer=!0,this._sceneToCubeUV(J,Z,W,X,K),Q>0)this._blur(X,0,0,Q);return this._applyPMREM(X),this._cleanup(X),X}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=mH(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=uH(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(jZ,vZ,fZ),this._renderer.xr.enabled=yZ,J.scissorTest=!1,qJ(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===H8||J.mapping===N9)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);jZ=this._renderer.getRenderTarget(),vZ=this._renderer.getActiveCubeFace(),fZ=this._renderer.getActiveMipmapLevel(),yZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let Z=Q||this._allocateTargets();return this._textureToCubeUV(J,Z),this._applyPMREM(Z),this._cleanup(Z),Z}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,Z={magFilter:q9,minFilter:q9,generateMipmaps:!1,type:l8,format:L7,colorSpace:u8,depthBuffer:!1},W=dH(J,Q,Z);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=dH(J,Q,Z);let{_lodMax:H}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gU(H)),this._blurMaterial=pU(H,J,Q)}return W}_compileMaterial(J){let Q=new u6(this._lodPlanes[0],J);this._renderer.compile(Q,SZ)}_sceneToCubeUV(J,Q,Z,W,H){let X=new h6(90,1,Q,Z),U=[1,-1,1,1,1,1],Y=[1,1,1,-1,-1,-1],N=this._renderer,G=N.autoClear,E=N.toneMapping;if(N.getClearColor(pH),N.toneMapping=v7,N.autoClear=!1,N.state.buffers.depth.getReversed())N.setRenderTarget(W),N.clearDepth(),N.setRenderTarget(null);let V=new r1({name:"PMREM.Background",side:x6,depthWrite:!1,depthTest:!1}),L=new u6(new e7,V),D=!1,F=J.background;if(F){if(F.isColor)V.color.copy(F),J.background=null,D=!0}else V.color.copy(pH),D=!0;for(let _=0;_<6;_++){let B=_%3;if(B===0)X.up.set(0,U[_],0),X.position.set(H.x,H.y,H.z),X.lookAt(H.x+Y[_],H.y,H.z);else if(B===1)X.up.set(0,0,U[_]),X.position.set(H.x,H.y,H.z),X.lookAt(H.x,H.y+Y[_],H.z);else X.up.set(0,U[_],0),X.position.set(H.x,H.y,H.z),X.lookAt(H.x,H.y,H.z+Y[_]);let z=this._cubeSize;if(qJ(W,B*z,_>2?z:0,z,z),N.setRenderTarget(W),D)N.render(L,X);N.render(J,X)}L.geometry.dispose(),L.material.dispose(),N.toneMapping=E,N.autoClear=G,J.background=F}_textureToCubeUV(J,Q){let Z=this._renderer,W=J.mapping===H8||J.mapping===N9;if(W){if(this._cubemapMaterial===null)this._cubemapMaterial=mH();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=uH();let H=W?this._cubemapMaterial:this._equirectMaterial,$=new u6(this._lodPlanes[0],H),K=H.uniforms;K.envMap.value=J;let X=this._cubeSize;qJ(Q,0,0,3*X,2*X),Z.setRenderTarget(Q),Z.render($,SZ)}_applyPMREM(J){let Q=this._renderer,Z=Q.autoClear;Q.autoClear=!1;let W=this._lodPlanes.length;for(let H=1;H<W;H++){let $=Math.sqrt(this._sigmas[H]*this._sigmas[H]-this._sigmas[H-1]*this._sigmas[H-1]),K=lH[(W-H-1)%lH.length];this._blur(J,H-1,H,$,K)}Q.autoClear=Z}_blur(J,Q,Z,W,H){let $=this._pingPongRenderTarget;this._halfBlur(J,$,Q,Z,W,"latitudinal",H),this._halfBlur($,J,Z,Z,W,"longitudinal",H)}_halfBlur(J,Q,Z,W,H,$,K){let X=this._renderer,U=this._blurMaterial;if($!=="latitudinal"&&$!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let Y=3,N=new u6(this._lodPlanes[W],U),G=U.uniforms,E=this._sizeLods[Z]-1,q=isFinite(H)?Math.PI/(2*E):2*Math.PI/(2*_9-1),V=H/q,L=isFinite(H)?1+Math.floor(Y*V):_9;if(L>_9)console.warn(`sigmaRadians, ${H}, is too large and will clip, as it requested ${L} samples when the maximum is set to ${_9}`);let D=[],F=0;for(let T=0;T<_9;++T){let I=T/V,x=Math.exp(-I*I/2);if(D.push(x),T===0)F+=x;else if(T<L)F+=2*x}for(let T=0;T<D.length;T++)D[T]=D[T]/F;if(G.envMap.value=J.texture,G.samples.value=L,G.weights.value=D,G.latitudinal.value=$==="latitudinal",K)G.poleAxis.value=K;let{_lodMax:_}=this;G.dTheta.value=q,G.mipInt.value=_-Z;let B=this._sizeLods[W],z=3*B*(W>_-D8?W-_+D8:0),A=4*(this._cubeSize-B);qJ(Q,z,A,3*B,2*B),X.setRenderTarget(Q),X.render(N,SZ)}}function gU(J){let Q=[],Z=[],W=[],H=J,$=J-D8+1+gH.length;for(let K=0;K<$;K++){let X=Math.pow(2,H);Z.push(X);let U=1/X;if(K>J-D8)U=gH[K-J+D8-1];else if(K===0)U=0;W.push(U);let Y=1/(X-2),N=-Y,G=1+Y,E=[N,N,G,N,G,G,N,N,G,G,N,G],q=6,V=6,L=3,D=2,F=1,_=new Float32Array(L*V*q),B=new Float32Array(D*V*q),z=new Float32Array(F*V*q);for(let T=0;T<q;T++){let I=T%3*2/3-1,x=T>2?0:-1,C=[I,x,0,I+0.6666666666666666,x,0,I+0.6666666666666666,x+1,0,I,x,0,I+0.6666666666666666,x+1,0,I,x+1,0];_.set(C,L*V*T),B.set(E,D*V*T);let M=[T,T,T,T,T,T];z.set(M,F*V*T)}let A=new r6;if(A.setAttribute("position",new d6(_,L)),A.setAttribute("uv",new d6(B,D)),A.setAttribute("faceIndex",new d6(z,F)),Q.push(A),H>D8)H--}return{lodPlanes:Q,sizeLods:Z,sigmas:W}}function dH(J,Q,Z){let W=new f7(J,Q,Z);return W.texture.mapping=x8,W.texture.name="PMREM.cubeUv",W.scissorTest=!0,W}function qJ(J,Q,Z,W,H){J.viewport.set(Q,Z,W,H),J.scissor.set(Q,Z,W,H)}function pU(J,Q,Z){let W=new Float32Array(_9),H=new b(0,1,0);return new H7({name:"SphericalGaussianBlur",defines:{n:_9,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/Z,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:W},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:H}},vertexShader:gZ(),fragmentShader:`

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
		`,blending:o7,depthTest:!1,depthWrite:!1})}function uH(){return new H7({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gZ(),fragmentShader:`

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
		`,blending:o7,depthTest:!1,depthWrite:!1})}function mH(){return new H7({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gZ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:o7,depthTest:!1,depthWrite:!1})}function gZ(){return`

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
	`}function lU(J){let Q=new WeakMap,Z=null;function W(X){if(X&&X.isTexture){let U=X.mapping,Y=U===l1||U===d1,N=U===H8||U===N9;if(Y||N){let G=Q.get(X),E=G!==void 0?G.texture.pmremVersion:0;if(X.isRenderTargetTexture&&X.pmremVersion!==E){if(Z===null)Z=new bZ(J);return G=Y?Z.fromEquirectangular(X,G):Z.fromCubemap(X,G),G.texture.pmremVersion=X.pmremVersion,Q.set(X,G),G.texture}else if(G!==void 0)return G.texture;else{let q=X.image;if(Y&&q&&q.height>0||N&&q&&H(q)){if(Z===null)Z=new bZ(J);return G=Y?Z.fromEquirectangular(X):Z.fromCubemap(X),G.texture.pmremVersion=X.pmremVersion,Q.set(X,G),X.addEventListener("dispose",$),G.texture}else return null}}}return X}function H(X){let U=0,Y=6;for(let N=0;N<Y;N++)if(X[N]!==void 0)U++;return U===Y}function $(X){let U=X.target;U.removeEventListener("dispose",$);let Y=Q.get(U);if(Y!==void 0)Q.delete(U),Y.dispose()}function K(){if(Q=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:W,dispose:K}}function dU(J){let Q={};function Z(W){if(Q[W]!==void 0)return Q[W];let H;switch(W){case"WEBGL_depth_texture":H=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":H=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":H=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":H=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:H=J.getExtension(W)}return Q[W]=H,H}return{has:function(W){return Z(W)!==null},init:function(){Z("EXT_color_buffer_float"),Z("WEBGL_clip_cull_distance"),Z("OES_texture_float_linear"),Z("EXT_color_buffer_half_float"),Z("WEBGL_multisampled_render_to_texture"),Z("WEBGL_render_shared_exponent")},get:function(W){let H=Z(W);if(H===null)Q8("THREE.WebGLRenderer: "+W+" extension not supported.");return H}}}function uU(J,Q,Z,W){let H={},$=new WeakMap;function K(G){let E=G.target;if(E.index!==null)Q.remove(E.index);for(let V in E.attributes)Q.remove(E.attributes[V]);E.removeEventListener("dispose",K),delete H[E.id];let q=$.get(E);if(q)Q.remove(q),$.delete(E);if(W.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0)delete E._maxInstanceCount;Z.memory.geometries--}function X(G,E){if(H[E.id]===!0)return E;return E.addEventListener("dispose",K),H[E.id]=!0,Z.memory.geometries++,E}function U(G){let E=G.attributes;for(let q in E)Q.update(E[q],J.ARRAY_BUFFER)}function Y(G){let E=[],q=G.index,V=G.attributes.position,L=0;if(q!==null){let _=q.array;L=q.version;for(let B=0,z=_.length;B<z;B+=3){let A=_[B+0],T=_[B+1],I=_[B+2];E.push(A,T,T,I,I,A)}}else if(V!==void 0){let _=V.array;L=V.version;for(let B=0,z=_.length/3-1;B<z;B+=3){let A=B+0,T=B+1,I=B+2;E.push(A,T,T,I,I,A)}}else return;let D=new((JZ(E))?e1:t1)(E,1);D.version=L;let F=$.get(G);if(F)Q.remove(F);$.set(G,D)}function N(G){let E=$.get(G);if(E){let q=G.index;if(q!==null){if(E.version<q.version)Y(G)}}else Y(G);return $.get(G)}return{get:X,update:U,getWireframeAttribute:N}}function mU(J,Q,Z){let W;function H(E){W=E}let $,K;function X(E){$=E.type,K=E.bytesPerElement}function U(E,q){J.drawElements(W,q,$,E*K),Z.update(q,W,1)}function Y(E,q,V){if(V===0)return;J.drawElementsInstanced(W,q,$,E*K,V),Z.update(q,W,V)}function N(E,q,V){if(V===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(W,q,0,$,E,0,V);let D=0;for(let F=0;F<V;F++)D+=q[F];Z.update(D,W,1)}function G(E,q,V,L){if(V===0)return;let D=Q.get("WEBGL_multi_draw");if(D===null)for(let F=0;F<E.length;F++)Y(E[F]/K,q[F],L[F]);else{D.multiDrawElementsInstancedWEBGL(W,q,0,$,E,0,L,0,V);let F=0;for(let _=0;_<V;_++)F+=q[_]*L[_];Z.update(F,W,1)}}this.setMode=H,this.setIndex=X,this.render=U,this.renderInstances=Y,this.renderMultiDraw=N,this.renderMultiDrawInstances=G}function cU(J){let Q={geometries:0,textures:0},Z={frame:0,calls:0,triangles:0,points:0,lines:0};function W($,K,X){switch(Z.calls++,K){case J.TRIANGLES:Z.triangles+=X*($/3);break;case J.LINES:Z.lines+=X*($/2);break;case J.LINE_STRIP:Z.lines+=X*($-1);break;case J.LINE_LOOP:Z.lines+=X*$;break;case J.POINTS:Z.points+=X*$;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",K);break}}function H(){Z.calls=0,Z.triangles=0,Z.points=0,Z.lines=0}return{memory:Q,render:Z,programs:null,autoReset:!0,reset:H,update:W}}function nU(J,Q,Z){let W=new WeakMap,H=new R6;function $(K,X,U){let Y=K.morphTargetInfluences,N=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,G=N!==void 0?N.length:0,E=W.get(X);if(E===void 0||E.count!==G){let C=function(){I.dispose(),W.delete(X),X.removeEventListener("dispose",C)};if(E!==void 0)E.texture.dispose();let q=X.morphAttributes.position!==void 0,V=X.morphAttributes.normal!==void 0,L=X.morphAttributes.color!==void 0,D=X.morphAttributes.position||[],F=X.morphAttributes.normal||[],_=X.morphAttributes.color||[],B=0;if(q===!0)B=1;if(V===!0)B=2;if(L===!0)B=3;let z=X.attributes.position.count*B,A=1;if(z>Q.maxTextureSize)A=Math.ceil(z/Q.maxTextureSize),z=Q.maxTextureSize;let T=new Float32Array(z*A*4*G),I=new i1(T,z,A,G);I.type=a7,I.needsUpdate=!0;let x=B*4;for(let M=0;M<G;M++){let P=D[M],f=F[M],g=_[M],h=z*A*4*M;for(let m=0;m<P.count;m++){let s=m*x;if(q===!0)H.fromBufferAttribute(P,m),T[h+s+0]=H.x,T[h+s+1]=H.y,T[h+s+2]=H.z,T[h+s+3]=0;if(V===!0)H.fromBufferAttribute(f,m),T[h+s+4]=H.x,T[h+s+5]=H.y,T[h+s+6]=H.z,T[h+s+7]=0;if(L===!0)H.fromBufferAttribute(g,m),T[h+s+8]=H.x,T[h+s+9]=H.y,T[h+s+10]=H.z,T[h+s+11]=g.itemSize===4?H.w:1}}E={count:G,texture:I,size:new y0(z,A)},W.set(X,E),X.addEventListener("dispose",C)}if(K.isInstancedMesh===!0&&K.morphTexture!==null)U.getUniforms().setValue(J,"morphTexture",K.morphTexture,Z);else{let q=0;for(let L=0;L<Y.length;L++)q+=Y[L];let V=X.morphTargetsRelative?1:1-q;U.getUniforms().setValue(J,"morphTargetBaseInfluence",V),U.getUniforms().setValue(J,"morphTargetInfluences",Y)}U.getUniforms().setValue(J,"morphTargetsTexture",E.texture,Z),U.getUniforms().setValue(J,"morphTargetsTextureSize",E.size)}return{update:$}}function sU(J,Q,Z,W){let H=new WeakMap;function $(U){let Y=W.render.frame,N=U.geometry,G=Q.get(U,N);if(H.get(G)!==Y)Q.update(G),H.set(G,Y);if(U.isInstancedMesh){if(U.hasEventListener("dispose",X)===!1)U.addEventListener("dispose",X);if(H.get(U)!==Y){if(Z.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)Z.update(U.instanceColor,J.ARRAY_BUFFER);H.set(U,Y)}}if(U.isSkinnedMesh){let E=U.skeleton;if(H.get(E)!==Y)E.update(),H.set(E,Y)}return G}function K(){H=new WeakMap}function X(U){let Y=U.target;if(Y.removeEventListener("dispose",X),Z.remove(Y.instanceMatrix),Y.instanceColor!==null)Z.remove(Y.instanceColor)}return{update:$,dispose:K}}var U$=new b6,cH=new WJ(1,1),G$=new i1,E$=new WZ,N$=new QJ,nH=[],sH=[],oH=new Float32Array(16),iH=new Float32Array(9),aH=new Float32Array(4);function O8(J,Q,Z){let W=J[0];if(W<=0||W>0)return J;let H=Q*Z,$=nH[H];if($===void 0)$=new Float32Array(H),nH[H]=$;if(Q!==0){W.toArray($,0);for(let K=1,X=0;K!==Q;++K)X+=Z,J[K].toArray($,X)}return $}function z6(J,Q){if(J.length!==Q.length)return!1;for(let Z=0,W=J.length;Z<W;Z++)if(J[Z]!==Q[Z])return!1;return!0}function P6(J,Q){for(let Z=0,W=Q.length;Z<W;Z++)J[Z]=Q[Z]}function OJ(J,Q){let Z=sH[Q];if(Z===void 0)Z=new Int32Array(Q),sH[Q]=Z;for(let W=0;W!==Q;++W)Z[W]=J.allocateTextureUnit();return Z}function oU(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1f(this.addr,Q),Z[0]=Q}function iU(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(z6(Z,Q))return;J.uniform2fv(this.addr,Q),P6(Z,Q)}}function aU(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else if(Q.r!==void 0){if(Z[0]!==Q.r||Z[1]!==Q.g||Z[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),Z[0]=Q.r,Z[1]=Q.g,Z[2]=Q.b}else{if(z6(Z,Q))return;J.uniform3fv(this.addr,Q),P6(Z,Q)}}function rU(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(z6(Z,Q))return;J.uniform4fv(this.addr,Q),P6(Z,Q)}}function tU(J,Q){let Z=this.cache,W=Q.elements;if(W===void 0){if(z6(Z,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),P6(Z,Q)}else{if(z6(Z,W))return;aH.set(W),J.uniformMatrix2fv(this.addr,!1,aH),P6(Z,W)}}function eU(J,Q){let Z=this.cache,W=Q.elements;if(W===void 0){if(z6(Z,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),P6(Z,Q)}else{if(z6(Z,W))return;iH.set(W),J.uniformMatrix3fv(this.addr,!1,iH),P6(Z,W)}}function J5(J,Q){let Z=this.cache,W=Q.elements;if(W===void 0){if(z6(Z,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),P6(Z,Q)}else{if(z6(Z,W))return;oH.set(W),J.uniformMatrix4fv(this.addr,!1,oH),P6(Z,W)}}function Q5(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1i(this.addr,Q),Z[0]=Q}function Z5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(z6(Z,Q))return;J.uniform2iv(this.addr,Q),P6(Z,Q)}}function W5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(z6(Z,Q))return;J.uniform3iv(this.addr,Q),P6(Z,Q)}}function H5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(z6(Z,Q))return;J.uniform4iv(this.addr,Q),P6(Z,Q)}}function $5(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1ui(this.addr,Q),Z[0]=Q}function K5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(z6(Z,Q))return;J.uniform2uiv(this.addr,Q),P6(Z,Q)}}function X5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(z6(Z,Q))return;J.uniform3uiv(this.addr,Q),P6(Z,Q)}}function Y5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(z6(Z,Q))return;J.uniform4uiv(this.addr,Q),P6(Z,Q)}}function U5(J,Q,Z){let W=this.cache,H=Z.allocateTextureUnit();if(W[0]!==H)J.uniform1i(this.addr,H),W[0]=H;let $;if(this.type===J.SAMPLER_2D_SHADOW)cH.compareFunction=rQ,$=cH;else $=U$;Z.setTexture2D(Q||$,H)}function G5(J,Q,Z){let W=this.cache,H=Z.allocateTextureUnit();if(W[0]!==H)J.uniform1i(this.addr,H),W[0]=H;Z.setTexture3D(Q||E$,H)}function E5(J,Q,Z){let W=this.cache,H=Z.allocateTextureUnit();if(W[0]!==H)J.uniform1i(this.addr,H),W[0]=H;Z.setTextureCube(Q||N$,H)}function N5(J,Q,Z){let W=this.cache,H=Z.allocateTextureUnit();if(W[0]!==H)J.uniform1i(this.addr,H),W[0]=H;Z.setTexture2DArray(Q||G$,H)}function q5(J){switch(J){case 5126:return oU;case 35664:return iU;case 35665:return aU;case 35666:return rU;case 35674:return tU;case 35675:return eU;case 35676:return J5;case 5124:case 35670:return Q5;case 35667:case 35671:return Z5;case 35668:case 35672:return W5;case 35669:case 35673:return H5;case 5125:return $5;case 36294:return K5;case 36295:return X5;case 36296:return Y5;case 35678:case 36198:case 36298:case 36306:case 35682:return U5;case 35679:case 36299:case 36307:return G5;case 35680:case 36300:case 36308:case 36293:return E5;case 36289:case 36303:case 36311:case 36292:return N5}}function D5(J,Q){J.uniform1fv(this.addr,Q)}function O5(J,Q){let Z=O8(Q,this.size,2);J.uniform2fv(this.addr,Z)}function F5(J,Q){let Z=O8(Q,this.size,3);J.uniform3fv(this.addr,Z)}function R5(J,Q){let Z=O8(Q,this.size,4);J.uniform4fv(this.addr,Z)}function M5(J,Q){let Z=O8(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,Z)}function L5(J,Q){let Z=O8(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,Z)}function V5(J,Q){let Z=O8(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,Z)}function k5(J,Q){J.uniform1iv(this.addr,Q)}function B5(J,Q){J.uniform2iv(this.addr,Q)}function C5(J,Q){J.uniform3iv(this.addr,Q)}function _5(J,Q){J.uniform4iv(this.addr,Q)}function z5(J,Q){J.uniform1uiv(this.addr,Q)}function P5(J,Q){J.uniform2uiv(this.addr,Q)}function I5(J,Q){J.uniform3uiv(this.addr,Q)}function w5(J,Q){J.uniform4uiv(this.addr,Q)}function T5(J,Q,Z){let W=this.cache,H=Q.length,$=OJ(Z,H);if(!z6(W,$))J.uniform1iv(this.addr,$),P6(W,$);for(let K=0;K!==H;++K)Z.setTexture2D(Q[K]||U$,$[K])}function A5(J,Q,Z){let W=this.cache,H=Q.length,$=OJ(Z,H);if(!z6(W,$))J.uniform1iv(this.addr,$),P6(W,$);for(let K=0;K!==H;++K)Z.setTexture3D(Q[K]||E$,$[K])}function S5(J,Q,Z){let W=this.cache,H=Q.length,$=OJ(Z,H);if(!z6(W,$))J.uniform1iv(this.addr,$),P6(W,$);for(let K=0;K!==H;++K)Z.setTextureCube(Q[K]||N$,$[K])}function j5(J,Q,Z){let W=this.cache,H=Q.length,$=OJ(Z,H);if(!z6(W,$))J.uniform1iv(this.addr,$),P6(W,$);for(let K=0;K!==H;++K)Z.setTexture2DArray(Q[K]||G$,$[K])}function v5(J){switch(J){case 5126:return D5;case 35664:return O5;case 35665:return F5;case 35666:return R5;case 35674:return M5;case 35675:return L5;case 35676:return V5;case 5124:case 35670:return k5;case 35667:case 35671:return B5;case 35668:case 35672:return C5;case 35669:case 35673:return _5;case 5125:return z5;case 36294:return P5;case 36295:return I5;case 36296:return w5;case 35678:case 36198:case 36298:case 36306:case 35682:return T5;case 35679:case 36299:case 36307:return A5;case 35680:case 36300:case 36308:case 36293:return S5;case 36289:case 36303:case 36311:case 36292:return j5}}class q${constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.setValue=q5(Q.type)}}class D${constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=v5(Q.type)}}class O${constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,Z){let W=this.seq;for(let H=0,$=W.length;H!==$;++H){let K=W[H];K.setValue(J,Q[K.id],Z)}}}var hZ=/(\w+)(\])?(\[|\.)?/g;function rH(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function f5(J,Q,Z){let W=J.name,H=W.length;hZ.lastIndex=0;while(!0){let $=hZ.exec(W),K=hZ.lastIndex,X=$[1],U=$[2]==="]",Y=$[3];if(U)X=X|0;if(Y===void 0||Y==="["&&K+2===H){rH(Z,Y===void 0?new q$(X,J,Q):new D$(X,J,Q));break}else{let G=Z.map[X];if(G===void 0)G=new O$(X),rH(Z,G);Z=G}}}class e8{constructor(J,Q){this.seq=[],this.map={};let Z=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let W=0;W<Z;++W){let H=J.getActiveUniform(Q,W),$=J.getUniformLocation(Q,H.name);f5(H,$,this)}}setValue(J,Q,Z,W){let H=this.map[Q];if(H!==void 0)H.setValue(J,Z,W)}setOptional(J,Q,Z){let W=Q[Z];if(W!==void 0)this.setValue(J,Z,W)}static upload(J,Q,Z,W){for(let H=0,$=Q.length;H!==$;++H){let K=Q[H],X=Z[K.id];if(X.needsUpdate!==!1)K.setValue(J,X.value,W)}}static seqWithValue(J,Q){let Z=[];for(let W=0,H=J.length;W!==H;++W){let $=J[W];if($.id in Q)Z.push($)}return Z}}function tH(J,Q,Z){let W=J.createShader(Q);return J.shaderSource(W,Z),J.compileShader(W),W}var y5=37297,h5=0;function b5(J,Q){let Z=J.split(`
`),W=[],H=Math.max(Q-6,0),$=Math.min(Q+6,Z.length);for(let K=H;K<$;K++){let X=K+1;W.push(`${X===Q?">":" "} ${X}: ${Z[K]}`)}return W.join(`
`)}var eH=new m0;function x5(J){t0._getMatrix(eH,t0.workingColorSpace,J);let Q=`mat3( ${eH.elements.map((Z)=>Z.toFixed(4))} )`;switch(t0.getTransfer(J)){case aQ:return[Q,"LinearTransferOETF"];case G6:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function J$(J,Q,Z){let W=J.getShaderParameter(Q,J.COMPILE_STATUS),$=(J.getShaderInfoLog(Q)||"").trim();if(W&&$==="")return"";let K=/ERROR: 0:(\d+)/.exec($);if(K){let X=parseInt(K[1]);return Z.toUpperCase()+`

`+$+`

`+b5(J.getShaderSource(Q),X)}else return $}function g5(J,Q){let Z=x5(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${Z[1]}( vec4( value.rgb * ${Z[0]}, value.a ) );`,"}"].join(`
`)}function p5(J,Q){let Z;switch(Q){case QH:Z="Linear";break;case ZH:Z="Reinhard";break;case WH:Z="Cineon";break;case HH:Z="ACESFilmic";break;case KH:Z="AgX";break;case XH:Z="Neutral";break;case $H:Z="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),Z="Linear"}return"vec3 "+J+"( vec3 color ) { return "+Z+"ToneMapping( color ); }"}var DJ=new b;function l5(){t0.getLuminanceCoefficients(DJ);let J=DJ.x.toFixed(4),Q=DJ.y.toFixed(4),Z=DJ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${Z} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function d5(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(t8).join(`
`)}function u5(J){let Q=[];for(let Z in J){let W=J[Z];if(W===!1)continue;Q.push("#define "+Z+" "+W)}return Q.join(`
`)}function m5(J,Q){let Z={},W=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let H=0;H<W;H++){let $=J.getActiveAttrib(Q,H),K=$.name,X=1;if($.type===J.FLOAT_MAT2)X=2;if($.type===J.FLOAT_MAT3)X=3;if($.type===J.FLOAT_MAT4)X=4;Z[K]={type:$.type,location:J.getAttribLocation(Q,K),locationSize:X}}return Z}function t8(J){return J!==""}function Q$(J,Q){let Z=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Z).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function Z$(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var c5=/^[ \t]*#include +<([\w\d./]+)>/gm;function xZ(J){return J.replace(c5,s5)}var n5=new Map;function s5(J,Q){let Z=c0[Q];if(Z===void 0){let W=n5.get(Q);if(W!==void 0)Z=c0[W],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,W);else throw Error("Can not resolve #include <"+Q+">")}return xZ(Z)}var o5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function W$(J){return J.replace(o5,i5)}function i5(J,Q,Z,W){let H="";for(let $=parseInt(Q);$<parseInt(Z);$++)H+=W.replace(/\[\s*i\s*\]/g,"[ "+$+" ]").replace(/UNROLLED_LOOP_INDEX/g,$);return H}function H$(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}function a5(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===NQ)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===SW)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===R7)Q="SHADOWMAP_TYPE_VSM";return Q}function r5(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case H8:case N9:Q="ENVMAP_TYPE_CUBE";break;case x8:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function t5(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case N9:Q="ENVMAP_MODE_REFRACTION";break}return Q}function e5(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case tW:Q="ENVMAP_BLENDING_MULTIPLY";break;case eW:Q="ENVMAP_BLENDING_MIX";break;case JH:Q="ENVMAP_BLENDING_ADD";break}return Q}function JG(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let Z=Math.log2(Q)-2,W=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,Z),112)),texelHeight:W,maxMip:Z}}function QG(J,Q,Z,W){let H=J.getContext(),$=Z.defines,K=Z.vertexShader,X=Z.fragmentShader,U=a5(Z),Y=r5(Z),N=t5(Z),G=e5(Z),E=JG(Z),q=d5(Z),V=u5($),L=H.createProgram(),D,F,_=Z.glslVersion?"#version "+Z.glslVersion+`
`:"";if(Z.isRawShaderMaterial){if(D=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,V].filter(t8).join(`
`),D.length>0)D+=`
`;if(F=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,V].filter(t8).join(`
`),F.length>0)F+=`
`}else D=[H$(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,V,Z.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Z.batching?"#define USE_BATCHING":"",Z.batchingColor?"#define USE_BATCHING_COLOR":"",Z.instancing?"#define USE_INSTANCING":"",Z.instancingColor?"#define USE_INSTANCING_COLOR":"",Z.instancingMorph?"#define USE_INSTANCING_MORPH":"",Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.map?"#define USE_MAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+N:"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.displacementMap?"#define USE_DISPLACEMENTMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.mapUv?"#define MAP_UV "+Z.mapUv:"",Z.alphaMapUv?"#define ALPHAMAP_UV "+Z.alphaMapUv:"",Z.lightMapUv?"#define LIGHTMAP_UV "+Z.lightMapUv:"",Z.aoMapUv?"#define AOMAP_UV "+Z.aoMapUv:"",Z.emissiveMapUv?"#define EMISSIVEMAP_UV "+Z.emissiveMapUv:"",Z.bumpMapUv?"#define BUMPMAP_UV "+Z.bumpMapUv:"",Z.normalMapUv?"#define NORMALMAP_UV "+Z.normalMapUv:"",Z.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Z.displacementMapUv:"",Z.metalnessMapUv?"#define METALNESSMAP_UV "+Z.metalnessMapUv:"",Z.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Z.roughnessMapUv:"",Z.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Z.anisotropyMapUv:"",Z.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Z.clearcoatMapUv:"",Z.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Z.clearcoatNormalMapUv:"",Z.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Z.clearcoatRoughnessMapUv:"",Z.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Z.iridescenceMapUv:"",Z.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Z.iridescenceThicknessMapUv:"",Z.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Z.sheenColorMapUv:"",Z.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Z.sheenRoughnessMapUv:"",Z.specularMapUv?"#define SPECULARMAP_UV "+Z.specularMapUv:"",Z.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Z.specularColorMapUv:"",Z.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Z.specularIntensityMapUv:"",Z.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Z.transmissionMapUv:"",Z.thicknessMapUv?"#define THICKNESSMAP_UV "+Z.thicknessMapUv:"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.flatShading?"#define FLAT_SHADED":"",Z.skinning?"#define USE_SKINNING":"",Z.morphTargets?"#define USE_MORPHTARGETS":"",Z.morphNormals&&Z.flatShading===!1?"#define USE_MORPHNORMALS":"",Z.morphColors?"#define USE_MORPHCOLORS":"",Z.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Z.morphTextureStride:"",Z.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Z.morphTargetsCount:"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+U:"",Z.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(t8).join(`
`),F=[H$(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,V,Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Z.map?"#define USE_MAP":"",Z.matcap?"#define USE_MATCAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+Y:"",Z.envMap?"#define "+N:"",Z.envMap?"#define "+G:"",E?"#define CUBEUV_TEXEL_WIDTH "+E.texelWidth:"",E?"#define CUBEUV_TEXEL_HEIGHT "+E.texelHeight:"",E?"#define CUBEUV_MAX_MIP "+E.maxMip+".0":"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoat?"#define USE_CLEARCOAT":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.dispersion?"#define USE_DISPERSION":"",Z.iridescence?"#define USE_IRIDESCENCE":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaTest?"#define USE_ALPHATEST":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.sheen?"#define USE_SHEEN":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors||Z.instancingColor||Z.batchingColor?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.gradientMap?"#define USE_GRADIENTMAP":"",Z.flatShading?"#define FLAT_SHADED":"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+U:"",Z.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Z.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Z.toneMapping!==v7?"#define TONE_MAPPING":"",Z.toneMapping!==v7?c0.tonemapping_pars_fragment:"",Z.toneMapping!==v7?p5("toneMapping",Z.toneMapping):"",Z.dithering?"#define DITHERING":"",Z.opaque?"#define OPAQUE":"",c0.colorspace_pars_fragment,g5("linearToOutputTexel",Z.outputColorSpace),l5(),Z.useDepthPacking?"#define DEPTH_PACKING "+Z.depthPacking:"",`
`].filter(t8).join(`
`);if(K=xZ(K),K=Q$(K,Z),K=Z$(K,Z),X=xZ(X),X=Q$(X,Z),X=Z$(X,Z),K=W$(K),X=W$(X),Z.isRawShaderMaterial!==!0)_=`#version 300 es
`,D=[q,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,F=["#define varying in",Z.glslVersion===tQ?"":"layout(location = 0) out highp vec4 pc_fragColor;",Z.glslVersion===tQ?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+F;let B=_+D+K,z=_+F+X,A=tH(H,H.VERTEX_SHADER,B),T=tH(H,H.FRAGMENT_SHADER,z);if(H.attachShader(L,A),H.attachShader(L,T),Z.index0AttributeName!==void 0)H.bindAttribLocation(L,0,Z.index0AttributeName);else if(Z.morphTargets===!0)H.bindAttribLocation(L,0,"position");H.linkProgram(L);function I(P){if(J.debug.checkShaderErrors){let f=H.getProgramInfoLog(L)||"",g=H.getShaderInfoLog(A)||"",h=H.getShaderInfoLog(T)||"",m=f.trim(),s=g.trim(),J0=h.trim(),o=!0,U0=!0;if(H.getProgramParameter(L,H.LINK_STATUS)===!1)if(o=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(H,L,A,T);else{let F0=J$(H,A,"vertex"),i=J$(H,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+H.getError()+" - VALIDATE_STATUS "+H.getProgramParameter(L,H.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+m+`
`+F0+`
`+i)}else if(m!=="")console.warn("THREE.WebGLProgram: Program Info Log:",m);else if(s===""||J0==="")U0=!1;if(U0)P.diagnostics={runnable:o,programLog:m,vertexShader:{log:s,prefix:D},fragmentShader:{log:J0,prefix:F}}}H.deleteShader(A),H.deleteShader(T),x=new e8(H,L),C=m5(H,L)}let x;this.getUniforms=function(){if(x===void 0)I(this);return x};let C;this.getAttributes=function(){if(C===void 0)I(this);return C};let M=Z.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(M===!1)M=H.getProgramParameter(L,y5);return M},this.destroy=function(){W.releaseStatesOfProgram(this),H.deleteProgram(L),this.program=void 0},this.type=Z.shaderType,this.name=Z.shaderName,this.id=h5++,this.cacheKey=Q,this.usedTimes=1,this.program=L,this.vertexShader=A,this.fragmentShader=T,this}var ZG=0;class F${constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:Z}=J,W=this._getShaderStage(Q),H=this._getShaderStage(Z),$=this._getShaderCacheForMaterial(J);if($.has(W)===!1)$.add(W),W.usedTimes++;if($.has(H)===!1)$.add(H),H.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let Z of Q)if(Z.usedTimes--,Z.usedTimes===0)this.shaderCache.delete(Z.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,Z=Q.get(J);if(Z===void 0)Z=new Set,Q.set(J,Z);return Z}_getShaderStage(J){let Q=this.shaderCache,Z=Q.get(J);if(Z===void 0)Z=new R$(J),Q.set(J,Z);return Z}}class R${constructor(J){this.id=ZG++,this.code=J,this.usedTimes=0}}function WG(J,Q,Z,W,H,$,K){let X=new a1,U=new F$,Y=new Set,N=[],G=H.logarithmicDepthBuffer,E=H.vertexTextures,q=H.precision,V={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function L(C){if(Y.add(C),C===0)return"uv";return`uv${C}`}function D(C,M,P,f,g){let h=f.fog,m=g.geometry,s=C.isMeshStandardMaterial?f.environment:null,J0=(C.isMeshStandardMaterial?Z:Q).get(C.envMap||s),o=!!J0&&J0.mapping===x8?J0.image.height:null,U0=V[C.type];if(C.precision!==null){if(q=H.getMaxPrecision(C.precision),q!==C.precision)console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",q,"instead.")}let F0=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,i=F0!==void 0?F0.length:0,Q0=0;if(m.morphAttributes.position!==void 0)Q0=1;if(m.morphAttributes.normal!==void 0)Q0=2;if(m.morphAttributes.color!==void 0)Q0=3;let N0,K0,u,r;if(U0){let H6=V7[U0];N0=H6.vertexShader,K0=H6.fragmentShader}else N0=C.vertexShader,K0=C.fragmentShader,U.update(C),u=U.getVertexShaderID(C),r=U.getFragmentShaderID(C);let t=J.getRenderTarget(),q0=J.state.buffers.depth.getReversed(),C0=g.isInstancedMesh===!0,l0=g.isBatchedMesh===!0,B6=!!C.map,w=!!C.matcap,s0=!!J0,h0=!!C.aoMap,b0=!!C.lightMap,P0=!!C.bumpMap,Q6=!!C.normalMap,T0=!!C.displacementMap,j0=!!C.emissiveMap,L6=!!C.metalnessMap,V6=!!C.roughnessMap,S=C.anisotropy>0,R=C.clearcoat>0,O=C.dispersion>0,v=C.iridescence>0,d=C.sheen>0,a=C.transmission>0,y=S&&!!C.anisotropyMap,X0=R&&!!C.clearcoatMap,Z0=R&&!!C.clearcoatNormalMap,k0=R&&!!C.clearcoatRoughnessMap,v0=v&&!!C.iridescenceMap,W0=v&&!!C.iridescenceThicknessMap,D0=d&&!!C.sheenColorMap,A0=d&&!!C.sheenRoughnessMap,S0=!!C.specularMap,L0=!!C.specularColorMap,n0=!!C.specularIntensityMap,j=a&&!!C.transmissionMap,R0=a&&!!C.thicknessMap,G0=!!C.gradientMap,_0=!!C.alphaMap,H0=C.alphaTest>0,e=!!C.alphaHash,w0=!!C.extensions,u0=v7;if(C.toneMapped){if(t===null||t.isXRRenderTarget===!0)u0=J.toneMapping}let Y6={shaderID:U0,shaderType:C.type,shaderName:C.name,vertexShader:N0,fragmentShader:K0,defines:C.defines,customVertexShaderID:u,customFragmentShaderID:r,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:q,batching:l0,batchingColor:l0&&g._colorsTexture!==null,instancing:C0,instancingColor:C0&&g.instanceColor!==null,instancingMorph:C0&&g.morphTexture!==null,supportsVertexTextures:E,outputColorSpace:t===null?J.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:u8,alphaToCoverage:!!C.alphaToCoverage,map:B6,matcap:w,envMap:s0,envMapMode:s0&&J0.mapping,envMapCubeUVHeight:o,aoMap:h0,lightMap:b0,bumpMap:P0,normalMap:Q6,displacementMap:E&&T0,emissiveMap:j0,normalMapObjectSpace:Q6&&C.normalMapType===BH,normalMapTangentSpace:Q6&&C.normalMapType===kH,metalnessMap:L6,roughnessMap:V6,anisotropy:S,anisotropyMap:y,clearcoat:R,clearcoatMap:X0,clearcoatNormalMap:Z0,clearcoatRoughnessMap:k0,dispersion:O,iridescence:v,iridescenceMap:v0,iridescenceThicknessMap:W0,sheen:d,sheenColorMap:D0,sheenRoughnessMap:A0,specularMap:S0,specularColorMap:L0,specularIntensityMap:n0,transmission:a,transmissionMap:j,thicknessMap:R0,gradientMap:G0,opaque:C.transparent===!1&&C.blending===h8&&C.alphaToCoverage===!1,alphaMap:_0,alphaTest:H0,alphaHash:e,combine:C.combine,mapUv:B6&&L(C.map.channel),aoMapUv:h0&&L(C.aoMap.channel),lightMapUv:b0&&L(C.lightMap.channel),bumpMapUv:P0&&L(C.bumpMap.channel),normalMapUv:Q6&&L(C.normalMap.channel),displacementMapUv:T0&&L(C.displacementMap.channel),emissiveMapUv:j0&&L(C.emissiveMap.channel),metalnessMapUv:L6&&L(C.metalnessMap.channel),roughnessMapUv:V6&&L(C.roughnessMap.channel),anisotropyMapUv:y&&L(C.anisotropyMap.channel),clearcoatMapUv:X0&&L(C.clearcoatMap.channel),clearcoatNormalMapUv:Z0&&L(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k0&&L(C.clearcoatRoughnessMap.channel),iridescenceMapUv:v0&&L(C.iridescenceMap.channel),iridescenceThicknessMapUv:W0&&L(C.iridescenceThicknessMap.channel),sheenColorMapUv:D0&&L(C.sheenColorMap.channel),sheenRoughnessMapUv:A0&&L(C.sheenRoughnessMap.channel),specularMapUv:S0&&L(C.specularMap.channel),specularColorMapUv:L0&&L(C.specularColorMap.channel),specularIntensityMapUv:n0&&L(C.specularIntensityMap.channel),transmissionMapUv:j&&L(C.transmissionMap.channel),thicknessMapUv:R0&&L(C.thicknessMap.channel),alphaMapUv:_0&&L(C.alphaMap.channel),vertexTangents:!!m.attributes.tangent&&(Q6||S),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!m.attributes.color&&m.attributes.color.itemSize===4,pointsUvs:g.isPoints===!0&&!!m.attributes.uv&&(B6||_0),fog:!!h,useFog:C.fog===!0,fogExp2:!!h&&h.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:G,reversedDepthBuffer:q0,skinning:g.isSkinnedMesh===!0,morphTargets:m.morphAttributes.position!==void 0,morphNormals:m.morphAttributes.normal!==void 0,morphColors:m.morphAttributes.color!==void 0,morphTargetsCount:i,morphTextureStride:Q0,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:C.dithering,shadowMapEnabled:J.shadowMap.enabled&&P.length>0,shadowMapType:J.shadowMap.type,toneMapping:u0,decodeVideoTexture:B6&&C.map.isVideoTexture===!0&&t0.getTransfer(C.map.colorSpace)===G6,decodeVideoTextureEmissive:j0&&C.emissiveMap.isVideoTexture===!0&&t0.getTransfer(C.emissiveMap.colorSpace)===G6,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===M7,flipSided:C.side===x6,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:w0&&C.extensions.clipCullDistance===!0&&W.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(w0&&C.extensions.multiDraw===!0||l0)&&W.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:W.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return Y6.vertexUv1s=Y.has(1),Y6.vertexUv2s=Y.has(2),Y6.vertexUv3s=Y.has(3),Y.clear(),Y6}function F(C){let M=[];if(C.shaderID)M.push(C.shaderID);else M.push(C.customVertexShaderID),M.push(C.customFragmentShaderID);if(C.defines!==void 0)for(let P in C.defines)M.push(P),M.push(C.defines[P]);if(C.isRawShaderMaterial===!1)_(M,C),B(M,C),M.push(J.outputColorSpace);return M.push(C.customProgramCacheKey),M.join()}function _(C,M){C.push(M.precision),C.push(M.outputColorSpace),C.push(M.envMapMode),C.push(M.envMapCubeUVHeight),C.push(M.mapUv),C.push(M.alphaMapUv),C.push(M.lightMapUv),C.push(M.aoMapUv),C.push(M.bumpMapUv),C.push(M.normalMapUv),C.push(M.displacementMapUv),C.push(M.emissiveMapUv),C.push(M.metalnessMapUv),C.push(M.roughnessMapUv),C.push(M.anisotropyMapUv),C.push(M.clearcoatMapUv),C.push(M.clearcoatNormalMapUv),C.push(M.clearcoatRoughnessMapUv),C.push(M.iridescenceMapUv),C.push(M.iridescenceThicknessMapUv),C.push(M.sheenColorMapUv),C.push(M.sheenRoughnessMapUv),C.push(M.specularMapUv),C.push(M.specularColorMapUv),C.push(M.specularIntensityMapUv),C.push(M.transmissionMapUv),C.push(M.thicknessMapUv),C.push(M.combine),C.push(M.fogExp2),C.push(M.sizeAttenuation),C.push(M.morphTargetsCount),C.push(M.morphAttributeCount),C.push(M.numDirLights),C.push(M.numPointLights),C.push(M.numSpotLights),C.push(M.numSpotLightMaps),C.push(M.numHemiLights),C.push(M.numRectAreaLights),C.push(M.numDirLightShadows),C.push(M.numPointLightShadows),C.push(M.numSpotLightShadows),C.push(M.numSpotLightShadowsWithMaps),C.push(M.numLightProbes),C.push(M.shadowMapType),C.push(M.toneMapping),C.push(M.numClippingPlanes),C.push(M.numClipIntersection),C.push(M.depthPacking)}function B(C,M){if(X.disableAll(),M.supportsVertexTextures)X.enable(0);if(M.instancing)X.enable(1);if(M.instancingColor)X.enable(2);if(M.instancingMorph)X.enable(3);if(M.matcap)X.enable(4);if(M.envMap)X.enable(5);if(M.normalMapObjectSpace)X.enable(6);if(M.normalMapTangentSpace)X.enable(7);if(M.clearcoat)X.enable(8);if(M.iridescence)X.enable(9);if(M.alphaTest)X.enable(10);if(M.vertexColors)X.enable(11);if(M.vertexAlphas)X.enable(12);if(M.vertexUv1s)X.enable(13);if(M.vertexUv2s)X.enable(14);if(M.vertexUv3s)X.enable(15);if(M.vertexTangents)X.enable(16);if(M.anisotropy)X.enable(17);if(M.alphaHash)X.enable(18);if(M.batching)X.enable(19);if(M.dispersion)X.enable(20);if(M.batchingColor)X.enable(21);if(M.gradientMap)X.enable(22);if(C.push(X.mask),X.disableAll(),M.fog)X.enable(0);if(M.useFog)X.enable(1);if(M.flatShading)X.enable(2);if(M.logarithmicDepthBuffer)X.enable(3);if(M.reversedDepthBuffer)X.enable(4);if(M.skinning)X.enable(5);if(M.morphTargets)X.enable(6);if(M.morphNormals)X.enable(7);if(M.morphColors)X.enable(8);if(M.premultipliedAlpha)X.enable(9);if(M.shadowMapEnabled)X.enable(10);if(M.doubleSided)X.enable(11);if(M.flipSided)X.enable(12);if(M.useDepthPacking)X.enable(13);if(M.dithering)X.enable(14);if(M.transmission)X.enable(15);if(M.sheen)X.enable(16);if(M.opaque)X.enable(17);if(M.pointsUvs)X.enable(18);if(M.decodeVideoTexture)X.enable(19);if(M.decodeVideoTextureEmissive)X.enable(20);if(M.alphaToCoverage)X.enable(21);C.push(X.mask)}function z(C){let M=V[C.type],P;if(M){let f=V7[M];P=fH.clone(f.uniforms)}else P=C.uniforms;return P}function A(C,M){let P;for(let f=0,g=N.length;f<g;f++){let h=N[f];if(h.cacheKey===M){P=h,++P.usedTimes;break}}if(P===void 0)P=new QG(J,M,C,$),N.push(P);return P}function T(C){if(--C.usedTimes===0){let M=N.indexOf(C);N[M]=N[N.length-1],N.pop(),C.destroy()}}function I(C){U.remove(C)}function x(){U.dispose()}return{getParameters:D,getProgramCacheKey:F,getUniforms:z,acquireProgram:A,releaseProgram:T,releaseShaderCache:I,programs:N,dispose:x}}function HG(){let J=new WeakMap;function Q(K){return J.has(K)}function Z(K){let X=J.get(K);if(X===void 0)X={},J.set(K,X);return X}function W(K){J.delete(K)}function H(K,X,U){J.get(K)[X]=U}function $(){J=new WeakMap}return{has:Q,get:Z,remove:W,update:H,dispose:$}}function $G(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function $$(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function K$(){let J=[],Q=0,Z=[],W=[],H=[];function $(){Q=0,Z.length=0,W.length=0,H.length=0}function K(G,E,q,V,L,D){let F=J[Q];if(F===void 0)F={id:G.id,object:G,geometry:E,material:q,groupOrder:V,renderOrder:G.renderOrder,z:L,group:D},J[Q]=F;else F.id=G.id,F.object=G,F.geometry=E,F.material=q,F.groupOrder=V,F.renderOrder=G.renderOrder,F.z=L,F.group=D;return Q++,F}function X(G,E,q,V,L,D){let F=K(G,E,q,V,L,D);if(q.transmission>0)W.push(F);else if(q.transparent===!0)H.push(F);else Z.push(F)}function U(G,E,q,V,L,D){let F=K(G,E,q,V,L,D);if(q.transmission>0)W.unshift(F);else if(q.transparent===!0)H.unshift(F);else Z.unshift(F)}function Y(G,E){if(Z.length>1)Z.sort(G||$G);if(W.length>1)W.sort(E||$$);if(H.length>1)H.sort(E||$$)}function N(){for(let G=Q,E=J.length;G<E;G++){let q=J[G];if(q.id===null)break;q.id=null,q.object=null,q.geometry=null,q.material=null,q.group=null}}return{opaque:Z,transmissive:W,transparent:H,init:$,push:X,unshift:U,finish:N,sort:Y}}function KG(){let J=new WeakMap;function Q(W,H){let $=J.get(W),K;if($===void 0)K=new K$,J.set(W,[K]);else if(H>=$.length)K=new K$,$.push(K);else K=$[H];return K}function Z(){J=new WeakMap}return{get:Q,dispose:Z}}function XG(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"DirectionalLight":Z={direction:new b,color:new o0};break;case"SpotLight":Z={position:new b,direction:new b,color:new o0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Z={position:new b,color:new o0,distance:0,decay:0};break;case"HemisphereLight":Z={direction:new b,skyColor:new o0,groundColor:new o0};break;case"RectAreaLight":Z={color:new o0,position:new b,halfWidth:new b,halfHeight:new b};break}return J[Q.id]=Z,Z}}}function YG(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"DirectionalLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new y0};break;case"SpotLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new y0};break;case"PointLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new y0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=Z,Z}}}var UG=0;function GG(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function EG(J){let Q=new XG,Z=YG(),W={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let Y=0;Y<9;Y++)W.probe.push(new b);let H=new b,$=new N6,K=new N6;function X(Y){let N=0,G=0,E=0;for(let C=0;C<9;C++)W.probe[C].set(0,0,0);let q=0,V=0,L=0,D=0,F=0,_=0,B=0,z=0,A=0,T=0,I=0;Y.sort(GG);for(let C=0,M=Y.length;C<M;C++){let P=Y[C],f=P.color,g=P.intensity,h=P.distance,m=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)N+=f.r*g,G+=f.g*g,E+=f.b*g;else if(P.isLightProbe){for(let s=0;s<9;s++)W.probe[s].addScaledVector(P.sh.coefficients[s],g);I++}else if(P.isDirectionalLight){let s=Q.get(P);if(s.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let J0=P.shadow,o=Z.get(P);o.shadowIntensity=J0.intensity,o.shadowBias=J0.bias,o.shadowNormalBias=J0.normalBias,o.shadowRadius=J0.radius,o.shadowMapSize=J0.mapSize,W.directionalShadow[q]=o,W.directionalShadowMap[q]=m,W.directionalShadowMatrix[q]=P.shadow.matrix,_++}W.directional[q]=s,q++}else if(P.isSpotLight){let s=Q.get(P);s.position.setFromMatrixPosition(P.matrixWorld),s.color.copy(f).multiplyScalar(g),s.distance=h,s.coneCos=Math.cos(P.angle),s.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),s.decay=P.decay,W.spot[L]=s;let J0=P.shadow;if(P.map){if(W.spotLightMap[A]=P.map,A++,J0.updateMatrices(P),P.castShadow)T++}if(W.spotLightMatrix[L]=J0.matrix,P.castShadow){let o=Z.get(P);o.shadowIntensity=J0.intensity,o.shadowBias=J0.bias,o.shadowNormalBias=J0.normalBias,o.shadowRadius=J0.radius,o.shadowMapSize=J0.mapSize,W.spotShadow[L]=o,W.spotShadowMap[L]=m,z++}L++}else if(P.isRectAreaLight){let s=Q.get(P);s.color.copy(f).multiplyScalar(g),s.halfWidth.set(P.width*0.5,0,0),s.halfHeight.set(0,P.height*0.5,0),W.rectArea[D]=s,D++}else if(P.isPointLight){let s=Q.get(P);if(s.color.copy(P.color).multiplyScalar(P.intensity),s.distance=P.distance,s.decay=P.decay,P.castShadow){let J0=P.shadow,o=Z.get(P);o.shadowIntensity=J0.intensity,o.shadowBias=J0.bias,o.shadowNormalBias=J0.normalBias,o.shadowRadius=J0.radius,o.shadowMapSize=J0.mapSize,o.shadowCameraNear=J0.camera.near,o.shadowCameraFar=J0.camera.far,W.pointShadow[V]=o,W.pointShadowMap[V]=m,W.pointShadowMatrix[V]=P.shadow.matrix,B++}W.point[V]=s,V++}else if(P.isHemisphereLight){let s=Q.get(P);s.skyColor.copy(P.color).multiplyScalar(g),s.groundColor.copy(P.groundColor).multiplyScalar(g),W.hemi[F]=s,F++}}if(D>0)if(J.has("OES_texture_float_linear")===!0)W.rectAreaLTC1=O0.LTC_FLOAT_1,W.rectAreaLTC2=O0.LTC_FLOAT_2;else W.rectAreaLTC1=O0.LTC_HALF_1,W.rectAreaLTC2=O0.LTC_HALF_2;W.ambient[0]=N,W.ambient[1]=G,W.ambient[2]=E;let x=W.hash;if(x.directionalLength!==q||x.pointLength!==V||x.spotLength!==L||x.rectAreaLength!==D||x.hemiLength!==F||x.numDirectionalShadows!==_||x.numPointShadows!==B||x.numSpotShadows!==z||x.numSpotMaps!==A||x.numLightProbes!==I)W.directional.length=q,W.spot.length=L,W.rectArea.length=D,W.point.length=V,W.hemi.length=F,W.directionalShadow.length=_,W.directionalShadowMap.length=_,W.pointShadow.length=B,W.pointShadowMap.length=B,W.spotShadow.length=z,W.spotShadowMap.length=z,W.directionalShadowMatrix.length=_,W.pointShadowMatrix.length=B,W.spotLightMatrix.length=z+A-T,W.spotLightMap.length=A,W.numSpotLightShadowsWithMaps=T,W.numLightProbes=I,x.directionalLength=q,x.pointLength=V,x.spotLength=L,x.rectAreaLength=D,x.hemiLength=F,x.numDirectionalShadows=_,x.numPointShadows=B,x.numSpotShadows=z,x.numSpotMaps=A,x.numLightProbes=I,W.version=UG++}function U(Y,N){let G=0,E=0,q=0,V=0,L=0,D=N.matrixWorldInverse;for(let F=0,_=Y.length;F<_;F++){let B=Y[F];if(B.isDirectionalLight){let z=W.directional[G];z.direction.setFromMatrixPosition(B.matrixWorld),H.setFromMatrixPosition(B.target.matrixWorld),z.direction.sub(H),z.direction.transformDirection(D),G++}else if(B.isSpotLight){let z=W.spot[q];z.position.setFromMatrixPosition(B.matrixWorld),z.position.applyMatrix4(D),z.direction.setFromMatrixPosition(B.matrixWorld),H.setFromMatrixPosition(B.target.matrixWorld),z.direction.sub(H),z.direction.transformDirection(D),q++}else if(B.isRectAreaLight){let z=W.rectArea[V];z.position.setFromMatrixPosition(B.matrixWorld),z.position.applyMatrix4(D),K.identity(),$.copy(B.matrixWorld),$.premultiply(D),K.extractRotation($),z.halfWidth.set(B.width*0.5,0,0),z.halfHeight.set(0,B.height*0.5,0),z.halfWidth.applyMatrix4(K),z.halfHeight.applyMatrix4(K),V++}else if(B.isPointLight){let z=W.point[E];z.position.setFromMatrixPosition(B.matrixWorld),z.position.applyMatrix4(D),E++}else if(B.isHemisphereLight){let z=W.hemi[L];z.direction.setFromMatrixPosition(B.matrixWorld),z.direction.transformDirection(D),L++}}}return{setup:X,setupView:U,state:W}}function X$(J){let Q=new EG(J),Z=[],W=[];function H(N){Y.camera=N,Z.length=0,W.length=0}function $(N){Z.push(N)}function K(N){W.push(N)}function X(){Q.setup(Z)}function U(N){Q.setupView(Z,N)}let Y={lightsArray:Z,shadowsArray:W,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:H,state:Y,setupLights:X,setupLightsView:U,pushLight:$,pushShadow:K}}function NG(J){let Q=new WeakMap;function Z(H,$=0){let K=Q.get(H),X;if(K===void 0)X=new X$(J),Q.set(H,[X]);else if($>=K.length)X=new X$(J),K.push(X);else X=K[$];return X}function W(){Q=new WeakMap}return{get:Z,dispose:W}}var qG=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DG=`uniform sampler2D shadow_pass;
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
}`;function OG(J,Q,Z){let W=new i8,H=new y0,$=new y0,K=new R6,X=new FZ({depthPacking:VH}),U=new RZ,Y={},N=Z.maxTextureSize,G={[Z8]:x6,[x6]:Z8,[M7]:M7},E=new H7({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new y0},radius:{value:4}},vertexShader:qG,fragmentShader:DG}),q=E.clone();q.defines.HORIZONTAL_PASS=1;let V=new r6;V.setAttribute("position",new d6(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let L=new u6(V,E),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=NQ;let F=this.type;this.render=function(T,I,x){if(D.enabled===!1)return;if(D.autoUpdate===!1&&D.needsUpdate===!1)return;if(T.length===0)return;let C=J.getRenderTarget(),M=J.getActiveCubeFace(),P=J.getActiveMipmapLevel(),f=J.state;if(f.setBlending(o7),f.buffers.depth.getReversed()===!0)f.buffers.color.setClear(0,0,0,0);else f.buffers.color.setClear(1,1,1,1);f.buffers.depth.setTest(!0),f.setScissorTest(!1);let g=F!==R7&&this.type===R7,h=F===R7&&this.type!==R7;for(let m=0,s=T.length;m<s;m++){let J0=T[m],o=J0.shadow;if(o===void 0){console.warn("THREE.WebGLShadowMap:",J0,"has no shadow.");continue}if(o.autoUpdate===!1&&o.needsUpdate===!1)continue;H.copy(o.mapSize);let U0=o.getFrameExtents();if(H.multiply(U0),$.copy(o.mapSize),H.x>N||H.y>N){if(H.x>N)$.x=Math.floor(N/U0.x),H.x=$.x*U0.x,o.mapSize.x=$.x;if(H.y>N)$.y=Math.floor(N/U0.y),H.y=$.y*U0.y,o.mapSize.y=$.y}if(o.map===null||g===!0||h===!0){let i=this.type!==R7?{minFilter:$8,magFilter:$8}:{};if(o.map!==null)o.map.dispose();o.map=new f7(H.x,H.y,i),o.map.texture.name=J0.name+".shadowMap",o.camera.updateProjectionMatrix()}J.setRenderTarget(o.map),J.clear();let F0=o.getViewportCount();for(let i=0;i<F0;i++){let Q0=o.getViewport(i);K.set($.x*Q0.x,$.y*Q0.y,$.x*Q0.z,$.y*Q0.w),f.viewport(K),o.updateMatrices(J0,i),W=o.getFrustum(),z(I,x,o.camera,J0,this.type)}if(o.isPointLightShadow!==!0&&this.type===R7)_(o,x);o.needsUpdate=!1}F=this.type,D.needsUpdate=!1,J.setRenderTarget(C,M,P)};function _(T,I){let x=Q.update(L);if(E.defines.VSM_SAMPLES!==T.blurSamples)E.defines.VSM_SAMPLES=T.blurSamples,q.defines.VSM_SAMPLES=T.blurSamples,E.needsUpdate=!0,q.needsUpdate=!0;if(T.mapPass===null)T.mapPass=new f7(H.x,H.y);E.uniforms.shadow_pass.value=T.map.texture,E.uniforms.resolution.value=T.mapSize,E.uniforms.radius.value=T.radius,J.setRenderTarget(T.mapPass),J.clear(),J.renderBufferDirect(I,null,x,E,L,null),q.uniforms.shadow_pass.value=T.mapPass.texture,q.uniforms.resolution.value=T.mapSize,q.uniforms.radius.value=T.radius,J.setRenderTarget(T.map),J.clear(),J.renderBufferDirect(I,null,x,q,L,null)}function B(T,I,x,C){let M=null,P=x.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)M=P;else if(M=x.isPointLight===!0?U:X,J.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let f=M.uuid,g=I.uuid,h=Y[f];if(h===void 0)h={},Y[f]=h;let m=h[g];if(m===void 0)m=M.clone(),h[g]=m,I.addEventListener("dispose",A);M=m}if(M.visible=I.visible,M.wireframe=I.wireframe,C===R7)M.side=I.shadowSide!==null?I.shadowSide:I.side;else M.side=I.shadowSide!==null?I.shadowSide:G[I.side];if(M.alphaMap=I.alphaMap,M.alphaTest=I.alphaToCoverage===!0?0.5:I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,x.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let f=J.properties.get(M);f.light=x}return M}function z(T,I,x,C,M){if(T.visible===!1)return;if(T.layers.test(I.layers)&&(T.isMesh||T.isLine||T.isPoints)){if((T.castShadow||T.receiveShadow&&M===R7)&&(!T.frustumCulled||W.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,T.matrixWorld);let g=Q.update(T),h=T.material;if(Array.isArray(h)){let m=g.groups;for(let s=0,J0=m.length;s<J0;s++){let o=m[s],U0=h[o.materialIndex];if(U0&&U0.visible){let F0=B(T,U0,C,M);T.onBeforeShadow(J,T,I,x,g,F0,o),J.renderBufferDirect(x,null,g,F0,T,o),T.onAfterShadow(J,T,I,x,g,F0,o)}}}else if(h.visible){let m=B(T,h,C,M);T.onBeforeShadow(J,T,I,x,g,m,null),J.renderBufferDirect(x,null,g,m,T,null),T.onAfterShadow(J,T,I,x,g,m,null)}}}let f=T.children;for(let g=0,h=f.length;g<h;g++)z(f[g],I,x,C,M)}function A(T){T.target.removeEventListener("dispose",A);for(let x in Y){let C=Y[x],M=T.target.uuid;if(M in C)C[M].dispose(),delete C[M]}}}var FG={[f1]:y1,[h1]:g1,[b1]:p1,[b8]:x1,[y1]:f1,[g1]:h1,[p1]:b1,[x1]:b8};function RG(J,Q){function Z(){let j=!1,R0=new R6,G0=null,_0=new R6(0,0,0,0);return{setMask:function(H0){if(G0!==H0&&!j)J.colorMask(H0,H0,H0,H0),G0=H0},setLocked:function(H0){j=H0},setClear:function(H0,e,w0,u0,Y6){if(Y6===!0)H0*=u0,e*=u0,w0*=u0;if(R0.set(H0,e,w0,u0),_0.equals(R0)===!1)J.clearColor(H0,e,w0,u0),_0.copy(R0)},reset:function(){j=!1,G0=null,_0.set(-1,0,0,0)}}}function W(){let j=!1,R0=!1,G0=null,_0=null,H0=null;return{setReversed:function(e){if(R0!==e){let w0=Q.get("EXT_clip_control");if(e)w0.clipControlEXT(w0.LOWER_LEFT_EXT,w0.ZERO_TO_ONE_EXT);else w0.clipControlEXT(w0.LOWER_LEFT_EXT,w0.NEGATIVE_ONE_TO_ONE_EXT);R0=e;let u0=H0;H0=null,this.setClear(u0)}},getReversed:function(){return R0},setTest:function(e){if(e)t(J.DEPTH_TEST);else q0(J.DEPTH_TEST)},setMask:function(e){if(G0!==e&&!j)J.depthMask(e),G0=e},setFunc:function(e){if(R0)e=FG[e];if(_0!==e){switch(e){case f1:J.depthFunc(J.NEVER);break;case y1:J.depthFunc(J.ALWAYS);break;case h1:J.depthFunc(J.LESS);break;case b8:J.depthFunc(J.LEQUAL);break;case b1:J.depthFunc(J.EQUAL);break;case x1:J.depthFunc(J.GEQUAL);break;case g1:J.depthFunc(J.GREATER);break;case p1:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}_0=e}},setLocked:function(e){j=e},setClear:function(e){if(H0!==e){if(R0)e=1-e;J.clearDepth(e),H0=e}},reset:function(){j=!1,G0=null,_0=null,H0=null,R0=!1}}}function H(){let j=!1,R0=null,G0=null,_0=null,H0=null,e=null,w0=null,u0=null,Y6=null;return{setTest:function(H6){if(!j)if(H6)t(J.STENCIL_TEST);else q0(J.STENCIL_TEST)},setMask:function(H6){if(R0!==H6&&!j)J.stencilMask(H6),R0=H6},setFunc:function(H6,O7,F7){if(G0!==H6||_0!==O7||H0!==F7)J.stencilFunc(H6,O7,F7),G0=H6,_0=O7,H0=F7},setOp:function(H6,O7,F7){if(e!==H6||w0!==O7||u0!==F7)J.stencilOp(H6,O7,F7),e=H6,w0=O7,u0=F7},setLocked:function(H6){j=H6},setClear:function(H6){if(Y6!==H6)J.clearStencil(H6),Y6=H6},reset:function(){j=!1,R0=null,G0=null,_0=null,H0=null,e=null,w0=null,u0=null,Y6=null}}}let $=new Z,K=new W,X=new H,U=new WeakMap,Y=new WeakMap,N={},G={},E=new WeakMap,q=[],V=null,L=!1,D=null,F=null,_=null,B=null,z=null,A=null,T=null,I=new o0(0,0,0),x=0,C=!1,M=null,P=null,f=null,g=null,h=null,m=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),s=!1,J0=0,o=J.getParameter(J.VERSION);if(o.indexOf("WebGL")!==-1)J0=parseFloat(/^WebGL (\d)/.exec(o)[1]),s=J0>=1;else if(o.indexOf("OpenGL ES")!==-1)J0=parseFloat(/^OpenGL ES (\d)/.exec(o)[1]),s=J0>=2;let U0=null,F0={},i=J.getParameter(J.SCISSOR_BOX),Q0=J.getParameter(J.VIEWPORT),N0=new R6().fromArray(i),K0=new R6().fromArray(Q0);function u(j,R0,G0,_0){let H0=new Uint8Array(4),e=J.createTexture();J.bindTexture(j,e),J.texParameteri(j,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(j,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let w0=0;w0<G0;w0++)if(j===J.TEXTURE_3D||j===J.TEXTURE_2D_ARRAY)J.texImage3D(R0,0,J.RGBA,1,1,_0,0,J.RGBA,J.UNSIGNED_BYTE,H0);else J.texImage2D(R0+w0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,H0);return e}let r={};r[J.TEXTURE_2D]=u(J.TEXTURE_2D,J.TEXTURE_2D,1),r[J.TEXTURE_CUBE_MAP]=u(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),r[J.TEXTURE_2D_ARRAY]=u(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),r[J.TEXTURE_3D]=u(J.TEXTURE_3D,J.TEXTURE_3D,1,1),$.setClear(0,0,0,1),K.setClear(1),X.setClear(0),t(J.DEPTH_TEST),K.setFunc(b8),P0(!1),Q6(EQ),t(J.CULL_FACE),h0(o7);function t(j){if(N[j]!==!0)J.enable(j),N[j]=!0}function q0(j){if(N[j]!==!1)J.disable(j),N[j]=!1}function C0(j,R0){if(G[j]!==R0){if(J.bindFramebuffer(j,R0),G[j]=R0,j===J.DRAW_FRAMEBUFFER)G[J.FRAMEBUFFER]=R0;if(j===J.FRAMEBUFFER)G[J.DRAW_FRAMEBUFFER]=R0;return!0}return!1}function l0(j,R0){let G0=q,_0=!1;if(j){if(G0=E.get(R0),G0===void 0)G0=[],E.set(R0,G0);let H0=j.textures;if(G0.length!==H0.length||G0[0]!==J.COLOR_ATTACHMENT0){for(let e=0,w0=H0.length;e<w0;e++)G0[e]=J.COLOR_ATTACHMENT0+e;G0.length=H0.length,_0=!0}}else if(G0[0]!==J.BACK)G0[0]=J.BACK,_0=!0;if(_0)J.drawBuffers(G0)}function B6(j){if(V!==j)return J.useProgram(j),V=j,!0;return!1}let w={[W8]:J.FUNC_ADD,[vW]:J.FUNC_SUBTRACT,[fW]:J.FUNC_REVERSE_SUBTRACT};w[yW]=J.MIN,w[hW]=J.MAX;let s0={[bW]:J.ZERO,[xW]:J.ONE,[gW]:J.SRC_COLOR,[lW]:J.SRC_ALPHA,[sW]:J.SRC_ALPHA_SATURATE,[cW]:J.DST_COLOR,[uW]:J.DST_ALPHA,[pW]:J.ONE_MINUS_SRC_COLOR,[dW]:J.ONE_MINUS_SRC_ALPHA,[nW]:J.ONE_MINUS_DST_COLOR,[mW]:J.ONE_MINUS_DST_ALPHA,[oW]:J.CONSTANT_COLOR,[iW]:J.ONE_MINUS_CONSTANT_COLOR,[aW]:J.CONSTANT_ALPHA,[rW]:J.ONE_MINUS_CONSTANT_ALPHA};function h0(j,R0,G0,_0,H0,e,w0,u0,Y6,H6){if(j===o7){if(L===!0)q0(J.BLEND),L=!1;return}if(L===!1)t(J.BLEND),L=!0;if(j!==jW){if(j!==D||H6!==C){if(F!==W8||z!==W8)J.blendEquation(J.FUNC_ADD),F=W8,z=W8;if(H6)switch(j){case h8:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case qQ:J.blendFunc(J.ONE,J.ONE);break;case DQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case OQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case h8:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case qQ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case DQ:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case OQ:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}_=null,B=null,A=null,T=null,I.set(0,0,0),x=0,D=j,C=H6}return}if(H0=H0||R0,e=e||G0,w0=w0||_0,R0!==F||H0!==z)J.blendEquationSeparate(w[R0],w[H0]),F=R0,z=H0;if(G0!==_||_0!==B||e!==A||w0!==T)J.blendFuncSeparate(s0[G0],s0[_0],s0[e],s0[w0]),_=G0,B=_0,A=e,T=w0;if(u0.equals(I)===!1||Y6!==x)J.blendColor(u0.r,u0.g,u0.b,Y6),I.copy(u0),x=Y6;D=j,C=!1}function b0(j,R0){j.side===M7?q0(J.CULL_FACE):t(J.CULL_FACE);let G0=j.side===x6;if(R0)G0=!G0;P0(G0),j.blending===h8&&j.transparent===!1?h0(o7):h0(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),K.setFunc(j.depthFunc),K.setTest(j.depthTest),K.setMask(j.depthWrite),$.setMask(j.colorWrite);let _0=j.stencilWrite;if(X.setTest(_0),_0)X.setMask(j.stencilWriteMask),X.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),X.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass);j0(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?t(J.SAMPLE_ALPHA_TO_COVERAGE):q0(J.SAMPLE_ALPHA_TO_COVERAGE)}function P0(j){if(M!==j){if(j)J.frontFace(J.CW);else J.frontFace(J.CCW);M=j}}function Q6(j){if(j!==TW){if(t(J.CULL_FACE),j!==P)if(j===EQ)J.cullFace(J.BACK);else if(j===AW)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else q0(J.CULL_FACE);P=j}function T0(j){if(j!==f){if(s)J.lineWidth(j);f=j}}function j0(j,R0,G0){if(j){if(t(J.POLYGON_OFFSET_FILL),g!==R0||h!==G0)J.polygonOffset(R0,G0),g=R0,h=G0}else q0(J.POLYGON_OFFSET_FILL)}function L6(j){if(j)t(J.SCISSOR_TEST);else q0(J.SCISSOR_TEST)}function V6(j){if(j===void 0)j=J.TEXTURE0+m-1;if(U0!==j)J.activeTexture(j),U0=j}function S(j,R0,G0){if(G0===void 0)if(U0===null)G0=J.TEXTURE0+m-1;else G0=U0;let _0=F0[G0];if(_0===void 0)_0={type:void 0,texture:void 0},F0[G0]=_0;if(_0.type!==j||_0.texture!==R0){if(U0!==G0)J.activeTexture(G0),U0=G0;J.bindTexture(j,R0||r[j]),_0.type=j,_0.texture=R0}}function R(){let j=F0[U0];if(j!==void 0&&j.type!==void 0)J.bindTexture(j.type,null),j.type=void 0,j.texture=void 0}function O(){try{J.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function v(){try{J.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function d(){try{J.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function a(){try{J.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function y(){try{J.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function X0(){try{J.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Z0(){try{J.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function k0(){try{J.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function v0(){try{J.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function W0(){try{J.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function D0(j){if(N0.equals(j)===!1)J.scissor(j.x,j.y,j.z,j.w),N0.copy(j)}function A0(j){if(K0.equals(j)===!1)J.viewport(j.x,j.y,j.z,j.w),K0.copy(j)}function S0(j,R0){let G0=Y.get(R0);if(G0===void 0)G0=new WeakMap,Y.set(R0,G0);let _0=G0.get(j);if(_0===void 0)_0=J.getUniformBlockIndex(R0,j.name),G0.set(j,_0)}function L0(j,R0){let _0=Y.get(R0).get(j);if(U.get(R0)!==_0)J.uniformBlockBinding(R0,_0,j.__bindingPointIndex),U.set(R0,_0)}function n0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),K.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),N={},U0=null,F0={},G={},E=new WeakMap,q=[],V=null,L=!1,D=null,F=null,_=null,B=null,z=null,A=null,T=null,I=new o0(0,0,0),x=0,C=!1,M=null,P=null,f=null,g=null,h=null,N0.set(0,0,J.canvas.width,J.canvas.height),K0.set(0,0,J.canvas.width,J.canvas.height),$.reset(),K.reset(),X.reset()}return{buffers:{color:$,depth:K,stencil:X},enable:t,disable:q0,bindFramebuffer:C0,drawBuffers:l0,useProgram:B6,setBlending:h0,setMaterial:b0,setFlipSided:P0,setCullFace:Q6,setLineWidth:T0,setPolygonOffset:j0,setScissorTest:L6,activeTexture:V6,bindTexture:S,unbindTexture:R,compressedTexImage2D:O,compressedTexImage3D:v,texImage2D:v0,texImage3D:W0,updateUBOMapping:S0,uniformBlockBinding:L0,texStorage2D:Z0,texStorage3D:k0,texSubImage2D:d,texSubImage3D:a,compressedTexSubImage2D:y,compressedTexSubImage3D:X0,scissor:D0,viewport:A0,reset:n0}}function MG(J,Q,Z,W,H,$,K){let X=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,U=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),Y=new y0,N=new WeakMap,G,E=new WeakMap,q=!1;try{q=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function V(R,O){return q?new OffscreenCanvas(R,O):y8("canvas")}function L(R,O,v){let d=1,a=S(R);if(a.width>v||a.height>v)d=v/Math.max(a.width,a.height);if(d<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let y=Math.floor(d*a.width),X0=Math.floor(d*a.height);if(G===void 0)G=V(y,X0);let Z0=O?V(y,X0):G;return Z0.width=y,Z0.height=X0,Z0.getContext("2d").drawImage(R,0,0,y,X0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+a.width+"x"+a.height+") to ("+y+"x"+X0+")."),Z0}else{if("data"in R)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+a.width+"x"+a.height+").");return R}return R}function D(R){return R.generateMipmaps}function F(R){J.generateMipmap(R)}function _(R){if(R.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(R.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function B(R,O,v,d,a=!1){if(R!==null){if(J[R]!==void 0)return J[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let y=O;if(O===J.RED){if(v===J.FLOAT)y=J.R32F;if(v===J.HALF_FLOAT)y=J.R16F;if(v===J.UNSIGNED_BYTE)y=J.R8}if(O===J.RED_INTEGER){if(v===J.UNSIGNED_BYTE)y=J.R8UI;if(v===J.UNSIGNED_SHORT)y=J.R16UI;if(v===J.UNSIGNED_INT)y=J.R32UI;if(v===J.BYTE)y=J.R8I;if(v===J.SHORT)y=J.R16I;if(v===J.INT)y=J.R32I}if(O===J.RG){if(v===J.FLOAT)y=J.RG32F;if(v===J.HALF_FLOAT)y=J.RG16F;if(v===J.UNSIGNED_BYTE)y=J.RG8}if(O===J.RG_INTEGER){if(v===J.UNSIGNED_BYTE)y=J.RG8UI;if(v===J.UNSIGNED_SHORT)y=J.RG16UI;if(v===J.UNSIGNED_INT)y=J.RG32UI;if(v===J.BYTE)y=J.RG8I;if(v===J.SHORT)y=J.RG16I;if(v===J.INT)y=J.RG32I}if(O===J.RGB_INTEGER){if(v===J.UNSIGNED_BYTE)y=J.RGB8UI;if(v===J.UNSIGNED_SHORT)y=J.RGB16UI;if(v===J.UNSIGNED_INT)y=J.RGB32UI;if(v===J.BYTE)y=J.RGB8I;if(v===J.SHORT)y=J.RGB16I;if(v===J.INT)y=J.RGB32I}if(O===J.RGBA_INTEGER){if(v===J.UNSIGNED_BYTE)y=J.RGBA8UI;if(v===J.UNSIGNED_SHORT)y=J.RGBA16UI;if(v===J.UNSIGNED_INT)y=J.RGBA32UI;if(v===J.BYTE)y=J.RGBA8I;if(v===J.SHORT)y=J.RGBA16I;if(v===J.INT)y=J.RGBA32I}if(O===J.RGB){if(v===J.UNSIGNED_INT_5_9_9_9_REV)y=J.RGB9_E5;if(v===J.UNSIGNED_INT_10F_11F_11F_REV)y=J.R11F_G11F_B10F}if(O===J.RGBA){let X0=a?aQ:t0.getTransfer(d);if(v===J.FLOAT)y=J.RGBA32F;if(v===J.HALF_FLOAT)y=J.RGBA16F;if(v===J.UNSIGNED_BYTE)y=X0===G6?J.SRGB8_ALPHA8:J.RGBA8;if(v===J.UNSIGNED_SHORT_4_4_4_4)y=J.RGBA4;if(v===J.UNSIGNED_SHORT_5_5_5_1)y=J.RGB5_A1}if(y===J.R16F||y===J.R32F||y===J.RG16F||y===J.RG32F||y===J.RGBA16F||y===J.RGBA32F)Q.get("EXT_color_buffer_float");return y}function z(R,O){let v;if(R){if(O===null||O===X8||O===Y8)v=J.DEPTH24_STENCIL8;else if(O===a7)v=J.DEPTH32F_STENCIL8;else if(O===p8)v=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(O===null||O===X8||O===Y8)v=J.DEPTH_COMPONENT24;else if(O===a7)v=J.DEPTH_COMPONENT32F;else if(O===p8)v=J.DEPTH_COMPONENT16;return v}function A(R,O){if(D(R)===!0||R.isFramebufferTexture&&R.minFilter!==$8&&R.minFilter!==q9)return Math.log2(Math.max(O.width,O.height))+1;else if(R.mipmaps!==void 0&&R.mipmaps.length>0)return R.mipmaps.length;else if(R.isCompressedTexture&&Array.isArray(R.image))return O.mipmaps.length;else return 1}function T(R){let O=R.target;if(O.removeEventListener("dispose",T),x(O),O.isVideoTexture)N.delete(O)}function I(R){let O=R.target;O.removeEventListener("dispose",I),M(O)}function x(R){let O=W.get(R);if(O.__webglInit===void 0)return;let v=R.source,d=E.get(v);if(d){let a=d[O.__cacheKey];if(a.usedTimes--,a.usedTimes===0)C(R);if(Object.keys(d).length===0)E.delete(v)}W.remove(R)}function C(R){let O=W.get(R);J.deleteTexture(O.__webglTexture);let v=R.source,d=E.get(v);delete d[O.__cacheKey],K.memory.textures--}function M(R){let O=W.get(R);if(R.depthTexture)R.depthTexture.dispose(),W.remove(R.depthTexture);if(R.isWebGLCubeRenderTarget)for(let d=0;d<6;d++){if(Array.isArray(O.__webglFramebuffer[d]))for(let a=0;a<O.__webglFramebuffer[d].length;a++)J.deleteFramebuffer(O.__webglFramebuffer[d][a]);else J.deleteFramebuffer(O.__webglFramebuffer[d]);if(O.__webglDepthbuffer)J.deleteRenderbuffer(O.__webglDepthbuffer[d])}else{if(Array.isArray(O.__webglFramebuffer))for(let d=0;d<O.__webglFramebuffer.length;d++)J.deleteFramebuffer(O.__webglFramebuffer[d]);else J.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer)J.deleteRenderbuffer(O.__webglDepthbuffer);if(O.__webglMultisampledFramebuffer)J.deleteFramebuffer(O.__webglMultisampledFramebuffer);if(O.__webglColorRenderbuffer){for(let d=0;d<O.__webglColorRenderbuffer.length;d++)if(O.__webglColorRenderbuffer[d])J.deleteRenderbuffer(O.__webglColorRenderbuffer[d])}if(O.__webglDepthRenderbuffer)J.deleteRenderbuffer(O.__webglDepthRenderbuffer)}let v=R.textures;for(let d=0,a=v.length;d<a;d++){let y=W.get(v[d]);if(y.__webglTexture)J.deleteTexture(y.__webglTexture),K.memory.textures--;W.remove(v[d])}W.remove(R)}let P=0;function f(){P=0}function g(){let R=P;if(R>=H.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+H.maxTextures);return P+=1,R}function h(R){let O=[];return O.push(R.wrapS),O.push(R.wrapT),O.push(R.wrapR||0),O.push(R.magFilter),O.push(R.minFilter),O.push(R.anisotropy),O.push(R.internalFormat),O.push(R.format),O.push(R.type),O.push(R.generateMipmaps),O.push(R.premultiplyAlpha),O.push(R.flipY),O.push(R.unpackAlignment),O.push(R.colorSpace),O.join()}function m(R,O){let v=W.get(R);if(R.isVideoTexture)L6(R);if(R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&v.__version!==R.version){let d=R.image;if(d===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(d.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{r(v,R,O);return}}else if(R.isExternalTexture)v.__webglTexture=R.sourceTexture?R.sourceTexture:null;Z.bindTexture(J.TEXTURE_2D,v.__webglTexture,J.TEXTURE0+O)}function s(R,O){let v=W.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&v.__version!==R.version){r(v,R,O);return}Z.bindTexture(J.TEXTURE_2D_ARRAY,v.__webglTexture,J.TEXTURE0+O)}function J0(R,O){let v=W.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&v.__version!==R.version){r(v,R,O);return}Z.bindTexture(J.TEXTURE_3D,v.__webglTexture,J.TEXTURE0+O)}function o(R,O){let v=W.get(R);if(R.version>0&&v.__version!==R.version){t(v,R,O);return}Z.bindTexture(J.TEXTURE_CUBE_MAP,v.__webglTexture,J.TEXTURE0+O)}let U0={[YH]:J.REPEAT,[UH]:J.CLAMP_TO_EDGE,[GH]:J.MIRRORED_REPEAT},F0={[$8]:J.NEAREST,[EH]:J.NEAREST_MIPMAP_NEAREST,[g8]:J.NEAREST_MIPMAP_LINEAR,[q9]:J.LINEAR,[u1]:J.LINEAR_MIPMAP_NEAREST,[K8]:J.LINEAR_MIPMAP_LINEAR},i={[_H]:J.NEVER,[AH]:J.ALWAYS,[zH]:J.LESS,[rQ]:J.LEQUAL,[PH]:J.EQUAL,[TH]:J.GEQUAL,[IH]:J.GREATER,[wH]:J.NOTEQUAL};function Q0(R,O){if(O.type===a7&&Q.has("OES_texture_float_linear")===!1&&(O.magFilter===q9||O.magFilter===u1||O.magFilter===g8||O.magFilter===K8||O.minFilter===q9||O.minFilter===u1||O.minFilter===g8||O.minFilter===K8))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(R,J.TEXTURE_WRAP_S,U0[O.wrapS]),J.texParameteri(R,J.TEXTURE_WRAP_T,U0[O.wrapT]),R===J.TEXTURE_3D||R===J.TEXTURE_2D_ARRAY)J.texParameteri(R,J.TEXTURE_WRAP_R,U0[O.wrapR]);if(J.texParameteri(R,J.TEXTURE_MAG_FILTER,F0[O.magFilter]),J.texParameteri(R,J.TEXTURE_MIN_FILTER,F0[O.minFilter]),O.compareFunction)J.texParameteri(R,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(R,J.TEXTURE_COMPARE_FUNC,i[O.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(O.magFilter===$8)return;if(O.minFilter!==g8&&O.minFilter!==K8)return;if(O.type===a7&&Q.has("OES_texture_float_linear")===!1)return;if(O.anisotropy>1||W.get(O).__currentAnisotropy){let v=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(R,v.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(O.anisotropy,H.getMaxAnisotropy())),W.get(O).__currentAnisotropy=O.anisotropy}}}function N0(R,O){let v=!1;if(R.__webglInit===void 0)R.__webglInit=!0,O.addEventListener("dispose",T);let d=O.source,a=E.get(d);if(a===void 0)a={},E.set(d,a);let y=h(O);if(y!==R.__cacheKey){if(a[y]===void 0)a[y]={texture:J.createTexture(),usedTimes:0},K.memory.textures++,v=!0;a[y].usedTimes++;let X0=a[R.__cacheKey];if(X0!==void 0){if(a[R.__cacheKey].usedTimes--,X0.usedTimes===0)C(O)}R.__cacheKey=y,R.__webglTexture=a[y].texture}return v}function K0(R,O,v){return Math.floor(Math.floor(R/v)/O)}function u(R,O,v,d){let y=R.updateRanges;if(y.length===0)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,O.width,O.height,v,d,O.data);else{y.sort((W0,D0)=>W0.start-D0.start);let X0=0;for(let W0=1;W0<y.length;W0++){let D0=y[X0],A0=y[W0],S0=D0.start+D0.count,L0=K0(A0.start,O.width,4),n0=K0(D0.start,O.width,4);if(A0.start<=S0+1&&L0===n0&&K0(A0.start+A0.count-1,O.width,4)===L0)D0.count=Math.max(D0.count,A0.start+A0.count-D0.start);else++X0,y[X0]=A0}y.length=X0+1;let Z0=J.getParameter(J.UNPACK_ROW_LENGTH),k0=J.getParameter(J.UNPACK_SKIP_PIXELS),v0=J.getParameter(J.UNPACK_SKIP_ROWS);J.pixelStorei(J.UNPACK_ROW_LENGTH,O.width);for(let W0=0,D0=y.length;W0<D0;W0++){let A0=y[W0],S0=Math.floor(A0.start/4),L0=Math.ceil(A0.count/4),n0=S0%O.width,j=Math.floor(S0/O.width),R0=L0,G0=1;J.pixelStorei(J.UNPACK_SKIP_PIXELS,n0),J.pixelStorei(J.UNPACK_SKIP_ROWS,j),Z.texSubImage2D(J.TEXTURE_2D,0,n0,j,R0,1,v,d,O.data)}R.clearUpdateRanges(),J.pixelStorei(J.UNPACK_ROW_LENGTH,Z0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,k0),J.pixelStorei(J.UNPACK_SKIP_ROWS,v0)}}function r(R,O,v){let d=J.TEXTURE_2D;if(O.isDataArrayTexture||O.isCompressedArrayTexture)d=J.TEXTURE_2D_ARRAY;if(O.isData3DTexture)d=J.TEXTURE_3D;let a=N0(R,O),y=O.source;Z.bindTexture(d,R.__webglTexture,J.TEXTURE0+v);let X0=W.get(y);if(y.version!==X0.__version||a===!0){Z.activeTexture(J.TEXTURE0+v);let Z0=t0.getPrimaries(t0.workingColorSpace),k0=O.colorSpace===D9?null:t0.getPrimaries(O.colorSpace),v0=O.colorSpace===D9||Z0===k0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,O.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,O.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,v0);let W0=L(O.image,!1,H.maxTextureSize);W0=V6(O,W0);let D0=$.convert(O.format,O.colorSpace),A0=$.convert(O.type),S0=B(O.internalFormat,D0,A0,O.colorSpace,O.isVideoTexture);Q0(d,O);let L0,n0=O.mipmaps,j=O.isVideoTexture!==!0,R0=X0.__version===void 0||a===!0,G0=y.dataReady,_0=A(O,W0);if(O.isDepthTexture){if(S0=z(O.format===d8,O.type),R0)if(j)Z.texStorage2D(J.TEXTURE_2D,1,S0,W0.width,W0.height);else Z.texImage2D(J.TEXTURE_2D,0,S0,W0.width,W0.height,0,D0,A0,null)}else if(O.isDataTexture)if(n0.length>0){if(j&&R0)Z.texStorage2D(J.TEXTURE_2D,_0,S0,n0[0].width,n0[0].height);for(let H0=0,e=n0.length;H0<e;H0++)if(L0=n0[H0],j){if(G0)Z.texSubImage2D(J.TEXTURE_2D,H0,0,0,L0.width,L0.height,D0,A0,L0.data)}else Z.texImage2D(J.TEXTURE_2D,H0,S0,L0.width,L0.height,0,D0,A0,L0.data);O.generateMipmaps=!1}else if(j){if(R0)Z.texStorage2D(J.TEXTURE_2D,_0,S0,W0.width,W0.height);if(G0)u(O,W0,D0,A0)}else Z.texImage2D(J.TEXTURE_2D,0,S0,W0.width,W0.height,0,D0,A0,W0.data);else if(O.isCompressedTexture)if(O.isCompressedArrayTexture){if(j&&R0)Z.texStorage3D(J.TEXTURE_2D_ARRAY,_0,S0,n0[0].width,n0[0].height,W0.depth);for(let H0=0,e=n0.length;H0<e;H0++)if(L0=n0[H0],O.format!==L7)if(D0!==null)if(j){if(G0)if(O.layerUpdates.size>0){let w0=AZ(L0.width,L0.height,O.format,O.type);for(let u0 of O.layerUpdates){let Y6=L0.data.subarray(u0*w0/L0.data.BYTES_PER_ELEMENT,(u0+1)*w0/L0.data.BYTES_PER_ELEMENT);Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,H0,0,0,u0,L0.width,L0.height,1,D0,Y6)}O.clearLayerUpdates()}else Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,H0,0,0,0,L0.width,L0.height,W0.depth,D0,L0.data)}else Z.compressedTexImage3D(J.TEXTURE_2D_ARRAY,H0,S0,L0.width,L0.height,W0.depth,0,L0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(j){if(G0)Z.texSubImage3D(J.TEXTURE_2D_ARRAY,H0,0,0,0,L0.width,L0.height,W0.depth,D0,A0,L0.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,H0,S0,L0.width,L0.height,W0.depth,0,D0,A0,L0.data)}else{if(j&&R0)Z.texStorage2D(J.TEXTURE_2D,_0,S0,n0[0].width,n0[0].height);for(let H0=0,e=n0.length;H0<e;H0++)if(L0=n0[H0],O.format!==L7)if(D0!==null)if(j){if(G0)Z.compressedTexSubImage2D(J.TEXTURE_2D,H0,0,0,L0.width,L0.height,D0,L0.data)}else Z.compressedTexImage2D(J.TEXTURE_2D,H0,S0,L0.width,L0.height,0,L0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(j){if(G0)Z.texSubImage2D(J.TEXTURE_2D,H0,0,0,L0.width,L0.height,D0,A0,L0.data)}else Z.texImage2D(J.TEXTURE_2D,H0,S0,L0.width,L0.height,0,D0,A0,L0.data)}else if(O.isDataArrayTexture)if(j){if(R0)Z.texStorage3D(J.TEXTURE_2D_ARRAY,_0,S0,W0.width,W0.height,W0.depth);if(G0)if(O.layerUpdates.size>0){let H0=AZ(W0.width,W0.height,O.format,O.type);for(let e of O.layerUpdates){let w0=W0.data.subarray(e*H0/W0.data.BYTES_PER_ELEMENT,(e+1)*H0/W0.data.BYTES_PER_ELEMENT);Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,e,W0.width,W0.height,1,D0,A0,w0)}O.clearLayerUpdates()}else Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,W0.width,W0.height,W0.depth,D0,A0,W0.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,0,S0,W0.width,W0.height,W0.depth,0,D0,A0,W0.data);else if(O.isData3DTexture)if(j){if(R0)Z.texStorage3D(J.TEXTURE_3D,_0,S0,W0.width,W0.height,W0.depth);if(G0)Z.texSubImage3D(J.TEXTURE_3D,0,0,0,0,W0.width,W0.height,W0.depth,D0,A0,W0.data)}else Z.texImage3D(J.TEXTURE_3D,0,S0,W0.width,W0.height,W0.depth,0,D0,A0,W0.data);else if(O.isFramebufferTexture){if(R0)if(j)Z.texStorage2D(J.TEXTURE_2D,_0,S0,W0.width,W0.height);else{let{width:H0,height:e}=W0;for(let w0=0;w0<_0;w0++)Z.texImage2D(J.TEXTURE_2D,w0,S0,H0,e,0,D0,A0,null),H0>>=1,e>>=1}}else if(n0.length>0){if(j&&R0){let H0=S(n0[0]);Z.texStorage2D(J.TEXTURE_2D,_0,S0,H0.width,H0.height)}for(let H0=0,e=n0.length;H0<e;H0++)if(L0=n0[H0],j){if(G0)Z.texSubImage2D(J.TEXTURE_2D,H0,0,0,D0,A0,L0)}else Z.texImage2D(J.TEXTURE_2D,H0,S0,D0,A0,L0);O.generateMipmaps=!1}else if(j){if(R0){let H0=S(W0);Z.texStorage2D(J.TEXTURE_2D,_0,S0,H0.width,H0.height)}if(G0)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,D0,A0,W0)}else Z.texImage2D(J.TEXTURE_2D,0,S0,D0,A0,W0);if(D(O))F(d);if(X0.__version=y.version,O.onUpdate)O.onUpdate(O)}R.__version=O.version}function t(R,O,v){if(O.image.length!==6)return;let d=N0(R,O),a=O.source;Z.bindTexture(J.TEXTURE_CUBE_MAP,R.__webglTexture,J.TEXTURE0+v);let y=W.get(a);if(a.version!==y.__version||d===!0){Z.activeTexture(J.TEXTURE0+v);let X0=t0.getPrimaries(t0.workingColorSpace),Z0=O.colorSpace===D9?null:t0.getPrimaries(O.colorSpace),k0=O.colorSpace===D9||X0===Z0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,O.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,O.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,k0);let v0=O.isCompressedTexture||O.image[0].isCompressedTexture,W0=O.image[0]&&O.image[0].isDataTexture,D0=[];for(let e=0;e<6;e++){if(!v0&&!W0)D0[e]=L(O.image[e],!0,H.maxCubemapSize);else D0[e]=W0?O.image[e].image:O.image[e];D0[e]=V6(O,D0[e])}let A0=D0[0],S0=$.convert(O.format,O.colorSpace),L0=$.convert(O.type),n0=B(O.internalFormat,S0,L0,O.colorSpace),j=O.isVideoTexture!==!0,R0=y.__version===void 0||d===!0,G0=a.dataReady,_0=A(O,A0);Q0(J.TEXTURE_CUBE_MAP,O);let H0;if(v0){if(j&&R0)Z.texStorage2D(J.TEXTURE_CUBE_MAP,_0,n0,A0.width,A0.height);for(let e=0;e<6;e++){H0=D0[e].mipmaps;for(let w0=0;w0<H0.length;w0++){let u0=H0[w0];if(O.format!==L7)if(S0!==null)if(j){if(G0)Z.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,w0,0,0,u0.width,u0.height,S0,u0.data)}else Z.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,w0,n0,u0.width,u0.height,0,u0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(j){if(G0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,w0,0,0,u0.width,u0.height,S0,L0,u0.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,w0,n0,u0.width,u0.height,0,S0,L0,u0.data)}}}else{if(H0=O.mipmaps,j&&R0){if(H0.length>0)_0++;let e=S(D0[0]);Z.texStorage2D(J.TEXTURE_CUBE_MAP,_0,n0,e.width,e.height)}for(let e=0;e<6;e++)if(W0){if(j){if(G0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,D0[e].width,D0[e].height,S0,L0,D0[e].data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,n0,D0[e].width,D0[e].height,0,S0,L0,D0[e].data);for(let w0=0;w0<H0.length;w0++){let Y6=H0[w0].image[e].image;if(j){if(G0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,w0+1,0,0,Y6.width,Y6.height,S0,L0,Y6.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,w0+1,n0,Y6.width,Y6.height,0,S0,L0,Y6.data)}}else{if(j){if(G0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,S0,L0,D0[e])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,n0,S0,L0,D0[e]);for(let w0=0;w0<H0.length;w0++){let u0=H0[w0];if(j){if(G0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,w0+1,0,0,S0,L0,u0.image[e])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+e,w0+1,n0,S0,L0,u0.image[e])}}}if(D(O))F(J.TEXTURE_CUBE_MAP);if(y.__version=a.version,O.onUpdate)O.onUpdate(O)}R.__version=O.version}function q0(R,O,v,d,a,y){let X0=$.convert(v.format,v.colorSpace),Z0=$.convert(v.type),k0=B(v.internalFormat,X0,Z0,v.colorSpace),v0=W.get(O),W0=W.get(v);if(W0.__renderTarget=O,!v0.__hasExternalTextures){let D0=Math.max(1,O.width>>y),A0=Math.max(1,O.height>>y);if(a===J.TEXTURE_3D||a===J.TEXTURE_2D_ARRAY)Z.texImage3D(a,y,k0,D0,A0,O.depth,0,X0,Z0,null);else Z.texImage2D(a,y,k0,D0,A0,0,X0,Z0,null)}if(Z.bindFramebuffer(J.FRAMEBUFFER,R),j0(O))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,d,a,W0.__webglTexture,0,T0(O));else if(a===J.TEXTURE_2D||a>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,d,a,W0.__webglTexture,y);Z.bindFramebuffer(J.FRAMEBUFFER,null)}function C0(R,O,v){if(J.bindRenderbuffer(J.RENDERBUFFER,R),O.depthBuffer){let d=O.depthTexture,a=d&&d.isDepthTexture?d.type:null,y=z(O.stencilBuffer,a),X0=O.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Z0=T0(O);if(j0(O))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,Z0,y,O.width,O.height);else if(v)J.renderbufferStorageMultisample(J.RENDERBUFFER,Z0,y,O.width,O.height);else J.renderbufferStorage(J.RENDERBUFFER,y,O.width,O.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,X0,J.RENDERBUFFER,R)}else{let d=O.textures;for(let a=0;a<d.length;a++){let y=d[a],X0=$.convert(y.format,y.colorSpace),Z0=$.convert(y.type),k0=B(y.internalFormat,X0,Z0,y.colorSpace),v0=T0(O);if(v&&j0(O)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,v0,k0,O.width,O.height);else if(j0(O))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,v0,k0,O.width,O.height);else J.renderbufferStorage(J.RENDERBUFFER,k0,O.width,O.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function l0(R,O){if(O&&O.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(Z.bindFramebuffer(J.FRAMEBUFFER,R),!(O.depthTexture&&O.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let d=W.get(O.depthTexture);if(d.__renderTarget=O,!d.__webglTexture||O.depthTexture.image.width!==O.width||O.depthTexture.image.height!==O.height)O.depthTexture.image.width=O.width,O.depthTexture.image.height=O.height,O.depthTexture.needsUpdate=!0;m(O.depthTexture,0);let a=d.__webglTexture,y=T0(O);if(O.depthTexture.format===m1)if(j0(O))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,a,0,y);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,a,0);else if(O.depthTexture.format===d8)if(j0(O))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,a,0,y);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,a,0);else throw Error("Unknown depthTexture format")}function B6(R){let O=W.get(R),v=R.isWebGLCubeRenderTarget===!0;if(O.__boundDepthTexture!==R.depthTexture){let d=R.depthTexture;if(O.__depthDisposeCallback)O.__depthDisposeCallback();if(d){let a=()=>{delete O.__boundDepthTexture,delete O.__depthDisposeCallback,d.removeEventListener("dispose",a)};d.addEventListener("dispose",a),O.__depthDisposeCallback=a}O.__boundDepthTexture=d}if(R.depthTexture&&!O.__autoAllocateDepthBuffer){if(v)throw Error("target.depthTexture not supported in Cube render targets");let d=R.texture.mipmaps;if(d&&d.length>0)l0(O.__webglFramebuffer[0],R);else l0(O.__webglFramebuffer,R)}else if(v){O.__webglDepthbuffer=[];for(let d=0;d<6;d++)if(Z.bindFramebuffer(J.FRAMEBUFFER,O.__webglFramebuffer[d]),O.__webglDepthbuffer[d]===void 0)O.__webglDepthbuffer[d]=J.createRenderbuffer(),C0(O.__webglDepthbuffer[d],R,!1);else{let a=R.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,y=O.__webglDepthbuffer[d];J.bindRenderbuffer(J.RENDERBUFFER,y),J.framebufferRenderbuffer(J.FRAMEBUFFER,a,J.RENDERBUFFER,y)}}else{let d=R.texture.mipmaps;if(d&&d.length>0)Z.bindFramebuffer(J.FRAMEBUFFER,O.__webglFramebuffer[0]);else Z.bindFramebuffer(J.FRAMEBUFFER,O.__webglFramebuffer);if(O.__webglDepthbuffer===void 0)O.__webglDepthbuffer=J.createRenderbuffer(),C0(O.__webglDepthbuffer,R,!1);else{let a=R.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,y=O.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,y),J.framebufferRenderbuffer(J.FRAMEBUFFER,a,J.RENDERBUFFER,y)}}Z.bindFramebuffer(J.FRAMEBUFFER,null)}function w(R,O,v){let d=W.get(R);if(O!==void 0)q0(d.__webglFramebuffer,R,R.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(v!==void 0)B6(R)}function s0(R){let O=R.texture,v=W.get(R),d=W.get(O);R.addEventListener("dispose",I);let a=R.textures,y=R.isWebGLCubeRenderTarget===!0,X0=a.length>1;if(!X0){if(d.__webglTexture===void 0)d.__webglTexture=J.createTexture();d.__version=O.version,K.memory.textures++}if(y){v.__webglFramebuffer=[];for(let Z0=0;Z0<6;Z0++)if(O.mipmaps&&O.mipmaps.length>0){v.__webglFramebuffer[Z0]=[];for(let k0=0;k0<O.mipmaps.length;k0++)v.__webglFramebuffer[Z0][k0]=J.createFramebuffer()}else v.__webglFramebuffer[Z0]=J.createFramebuffer()}else{if(O.mipmaps&&O.mipmaps.length>0){v.__webglFramebuffer=[];for(let Z0=0;Z0<O.mipmaps.length;Z0++)v.__webglFramebuffer[Z0]=J.createFramebuffer()}else v.__webglFramebuffer=J.createFramebuffer();if(X0)for(let Z0=0,k0=a.length;Z0<k0;Z0++){let v0=W.get(a[Z0]);if(v0.__webglTexture===void 0)v0.__webglTexture=J.createTexture(),K.memory.textures++}if(R.samples>0&&j0(R)===!1){v.__webglMultisampledFramebuffer=J.createFramebuffer(),v.__webglColorRenderbuffer=[],Z.bindFramebuffer(J.FRAMEBUFFER,v.__webglMultisampledFramebuffer);for(let Z0=0;Z0<a.length;Z0++){let k0=a[Z0];v.__webglColorRenderbuffer[Z0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,v.__webglColorRenderbuffer[Z0]);let v0=$.convert(k0.format,k0.colorSpace),W0=$.convert(k0.type),D0=B(k0.internalFormat,v0,W0,k0.colorSpace,R.isXRRenderTarget===!0),A0=T0(R);J.renderbufferStorageMultisample(J.RENDERBUFFER,A0,D0,R.width,R.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Z0,J.RENDERBUFFER,v.__webglColorRenderbuffer[Z0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),R.depthBuffer)v.__webglDepthRenderbuffer=J.createRenderbuffer(),C0(v.__webglDepthRenderbuffer,R,!0);Z.bindFramebuffer(J.FRAMEBUFFER,null)}}if(y){Z.bindTexture(J.TEXTURE_CUBE_MAP,d.__webglTexture),Q0(J.TEXTURE_CUBE_MAP,O);for(let Z0=0;Z0<6;Z0++)if(O.mipmaps&&O.mipmaps.length>0)for(let k0=0;k0<O.mipmaps.length;k0++)q0(v.__webglFramebuffer[Z0][k0],R,O,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,k0);else q0(v.__webglFramebuffer[Z0],R,O,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+Z0,0);if(D(O))F(J.TEXTURE_CUBE_MAP);Z.unbindTexture()}else if(X0){for(let Z0=0,k0=a.length;Z0<k0;Z0++){let v0=a[Z0],W0=W.get(v0),D0=J.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)D0=R.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(D0,W0.__webglTexture),Q0(D0,v0),q0(v.__webglFramebuffer,R,v0,J.COLOR_ATTACHMENT0+Z0,D0,0),D(v0))F(D0)}Z.unbindTexture()}else{let Z0=J.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)Z0=R.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(Z0,d.__webglTexture),Q0(Z0,O),O.mipmaps&&O.mipmaps.length>0)for(let k0=0;k0<O.mipmaps.length;k0++)q0(v.__webglFramebuffer[k0],R,O,J.COLOR_ATTACHMENT0,Z0,k0);else q0(v.__webglFramebuffer,R,O,J.COLOR_ATTACHMENT0,Z0,0);if(D(O))F(Z0);Z.unbindTexture()}if(R.depthBuffer)B6(R)}function h0(R){let O=R.textures;for(let v=0,d=O.length;v<d;v++){let a=O[v];if(D(a)){let y=_(R),X0=W.get(a).__webglTexture;Z.bindTexture(y,X0),F(y),Z.unbindTexture()}}}let b0=[],P0=[];function Q6(R){if(R.samples>0){if(j0(R)===!1){let{textures:O,width:v,height:d}=R,a=J.COLOR_BUFFER_BIT,y=R.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,X0=W.get(R),Z0=O.length>1;if(Z0)for(let v0=0;v0<O.length;v0++)Z.bindFramebuffer(J.FRAMEBUFFER,X0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+v0,J.RENDERBUFFER,null),Z.bindFramebuffer(J.FRAMEBUFFER,X0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+v0,J.TEXTURE_2D,null,0);Z.bindFramebuffer(J.READ_FRAMEBUFFER,X0.__webglMultisampledFramebuffer);let k0=R.texture.mipmaps;if(k0&&k0.length>0)Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,X0.__webglFramebuffer[0]);else Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,X0.__webglFramebuffer);for(let v0=0;v0<O.length;v0++){if(R.resolveDepthBuffer){if(R.depthBuffer)a|=J.DEPTH_BUFFER_BIT;if(R.stencilBuffer&&R.resolveStencilBuffer)a|=J.STENCIL_BUFFER_BIT}if(Z0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,X0.__webglColorRenderbuffer[v0]);let W0=W.get(O[v0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,W0,0)}if(J.blitFramebuffer(0,0,v,d,0,0,v,d,a,J.NEAREST),U===!0){if(b0.length=0,P0.length=0,b0.push(J.COLOR_ATTACHMENT0+v0),R.depthBuffer&&R.resolveDepthBuffer===!1)b0.push(y),P0.push(y),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,P0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,b0)}}if(Z.bindFramebuffer(J.READ_FRAMEBUFFER,null),Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),Z0)for(let v0=0;v0<O.length;v0++){Z.bindFramebuffer(J.FRAMEBUFFER,X0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+v0,J.RENDERBUFFER,X0.__webglColorRenderbuffer[v0]);let W0=W.get(O[v0]).__webglTexture;Z.bindFramebuffer(J.FRAMEBUFFER,X0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+v0,J.TEXTURE_2D,W0,0)}Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,X0.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&U){let O=R.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[O])}}}function T0(R){return Math.min(H.maxSamples,R.samples)}function j0(R){let O=W.get(R);return R.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&O.__useRenderToTexture!==!1}function L6(R){let O=K.render.frame;if(N.get(R)!==O)N.set(R,O),R.update()}function V6(R,O){let{colorSpace:v,format:d,type:a}=R;if(R.isCompressedTexture===!0||R.isVideoTexture===!0)return O;if(v!==u8&&v!==D9)if(t0.getTransfer(v)===G6){if(d!==L7||a!==i7)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",v);return O}function S(R){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement)Y.width=R.naturalWidth||R.width,Y.height=R.naturalHeight||R.height;else if(typeof VideoFrame<"u"&&R instanceof VideoFrame)Y.width=R.displayWidth,Y.height=R.displayHeight;else Y.width=R.width,Y.height=R.height;return Y}this.allocateTextureUnit=g,this.resetTextureUnits=f,this.setTexture2D=m,this.setTexture2DArray=s,this.setTexture3D=J0,this.setTextureCube=o,this.rebindTextures=w,this.setupRenderTarget=s0,this.updateRenderTargetMipmap=h0,this.updateMultisampleRenderTarget=Q6,this.setupDepthRenderbuffer=B6,this.setupFrameBufferTexture=q0,this.useMultisampledRTT=j0}function LG(J,Q){function Z(W,H=D9){let $,K=t0.getTransfer(H);if(W===i7)return J.UNSIGNED_BYTE;if(W===RQ)return J.UNSIGNED_SHORT_4_4_4_4;if(W===MQ)return J.UNSIGNED_SHORT_5_5_5_1;if(W===DH)return J.UNSIGNED_INT_5_9_9_9_REV;if(W===OH)return J.UNSIGNED_INT_10F_11F_11F_REV;if(W===NH)return J.BYTE;if(W===qH)return J.SHORT;if(W===p8)return J.UNSIGNED_SHORT;if(W===FQ)return J.INT;if(W===X8)return J.UNSIGNED_INT;if(W===a7)return J.FLOAT;if(W===l8)return J.HALF_FLOAT;if(W===FH)return J.ALPHA;if(W===RH)return J.RGB;if(W===L7)return J.RGBA;if(W===m1)return J.DEPTH_COMPONENT;if(W===d8)return J.DEPTH_STENCIL;if(W===MH)return J.RED;if(W===LQ)return J.RED_INTEGER;if(W===LH)return J.RG;if(W===VQ)return J.RG_INTEGER;if(W===kQ)return J.RGBA_INTEGER;if(W===c1||W===n1||W===s1||W===o1)if(K===G6)if($=Q.get("WEBGL_compressed_texture_s3tc_srgb"),$!==null){if(W===c1)return $.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(W===n1)return $.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(W===s1)return $.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(W===o1)return $.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if($=Q.get("WEBGL_compressed_texture_s3tc"),$!==null){if(W===c1)return $.COMPRESSED_RGB_S3TC_DXT1_EXT;if(W===n1)return $.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(W===s1)return $.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(W===o1)return $.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(W===BQ||W===CQ||W===_Q||W===zQ)if($=Q.get("WEBGL_compressed_texture_pvrtc"),$!==null){if(W===BQ)return $.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(W===CQ)return $.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(W===_Q)return $.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(W===zQ)return $.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(W===PQ||W===IQ||W===wQ)if($=Q.get("WEBGL_compressed_texture_etc"),$!==null){if(W===PQ||W===IQ)return K===G6?$.COMPRESSED_SRGB8_ETC2:$.COMPRESSED_RGB8_ETC2;if(W===wQ)return K===G6?$.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:$.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(W===TQ||W===AQ||W===SQ||W===jQ||W===vQ||W===fQ||W===yQ||W===hQ||W===bQ||W===xQ||W===gQ||W===pQ||W===lQ||W===dQ)if($=Q.get("WEBGL_compressed_texture_astc"),$!==null){if(W===TQ)return K===G6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:$.COMPRESSED_RGBA_ASTC_4x4_KHR;if(W===AQ)return K===G6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:$.COMPRESSED_RGBA_ASTC_5x4_KHR;if(W===SQ)return K===G6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:$.COMPRESSED_RGBA_ASTC_5x5_KHR;if(W===jQ)return K===G6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:$.COMPRESSED_RGBA_ASTC_6x5_KHR;if(W===vQ)return K===G6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:$.COMPRESSED_RGBA_ASTC_6x6_KHR;if(W===fQ)return K===G6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:$.COMPRESSED_RGBA_ASTC_8x5_KHR;if(W===yQ)return K===G6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:$.COMPRESSED_RGBA_ASTC_8x6_KHR;if(W===hQ)return K===G6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:$.COMPRESSED_RGBA_ASTC_8x8_KHR;if(W===bQ)return K===G6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:$.COMPRESSED_RGBA_ASTC_10x5_KHR;if(W===xQ)return K===G6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:$.COMPRESSED_RGBA_ASTC_10x6_KHR;if(W===gQ)return K===G6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:$.COMPRESSED_RGBA_ASTC_10x8_KHR;if(W===pQ)return K===G6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:$.COMPRESSED_RGBA_ASTC_10x10_KHR;if(W===lQ)return K===G6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:$.COMPRESSED_RGBA_ASTC_12x10_KHR;if(W===dQ)return K===G6?$.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:$.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(W===uQ||W===mQ||W===cQ)if($=Q.get("EXT_texture_compression_bptc"),$!==null){if(W===uQ)return K===G6?$.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:$.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(W===mQ)return $.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(W===cQ)return $.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(W===nQ||W===sQ||W===oQ||W===iQ)if($=Q.get("EXT_texture_compression_rgtc"),$!==null){if(W===nQ)return $.COMPRESSED_RED_RGTC1_EXT;if(W===sQ)return $.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(W===oQ)return $.COMPRESSED_RED_GREEN_RGTC2_EXT;if(W===iQ)return $.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(W===Y8)return J.UNSIGNED_INT_24_8;return J[W]!==void 0?J[W]:null}return{convert:Z}}var VG=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kG=`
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

}`;class M${constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let Z=new HJ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=Z}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,Z=new H7({vertexShader:VG,fragmentShader:kG,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new u6(new a8(20,20),Z)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class L$ extends r7{constructor(J,Q){super();let Z=this,W=null,H=1,$=null,K="local-floor",X=1,U=null,Y=null,N=null,G=null,E=null,q=null,V=typeof XRWebGLBinding<"u",L=new M$,D={},F=Q.getContextAttributes(),_=null,B=null,z=[],A=[],T=new y0,I=null,x=new h6;x.viewport=new R6;let C=new h6;C.viewport=new R6;let M=[x,C],P=new IZ,f=null,g=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(u){let r=z[u];if(r===void 0)r=new s8,z[u]=r;return r.getTargetRaySpace()},this.getControllerGrip=function(u){let r=z[u];if(r===void 0)r=new s8,z[u]=r;return r.getGripSpace()},this.getHand=function(u){let r=z[u];if(r===void 0)r=new s8,z[u]=r;return r.getHandSpace()};function h(u){let r=A.indexOf(u.inputSource);if(r===-1)return;let t=z[r];if(t!==void 0)t.update(u.inputSource,u.frame,U||$),t.dispatchEvent({type:u.type,data:u.inputSource})}function m(){W.removeEventListener("select",h),W.removeEventListener("selectstart",h),W.removeEventListener("selectend",h),W.removeEventListener("squeeze",h),W.removeEventListener("squeezestart",h),W.removeEventListener("squeezeend",h),W.removeEventListener("end",m),W.removeEventListener("inputsourceschange",s);for(let u=0;u<z.length;u++){let r=A[u];if(r===null)continue;A[u]=null,z[u].disconnect(r)}f=null,g=null,L.reset();for(let u in D)delete D[u];J.setRenderTarget(_),E=null,G=null,N=null,W=null,B=null,K0.stop(),Z.isPresenting=!1,J.setPixelRatio(I),J.setSize(T.width,T.height,!1),Z.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(u){if(H=u,Z.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(u){if(K=u,Z.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return U||$},this.setReferenceSpace=function(u){U=u},this.getBaseLayer=function(){return G!==null?G:E},this.getBinding=function(){if(N===null&&V)N=new XRWebGLBinding(W,Q);return N},this.getFrame=function(){return q},this.getSession=function(){return W},this.setSession=async function(u){if(W=u,W!==null){if(_=J.getRenderTarget(),W.addEventListener("select",h),W.addEventListener("selectstart",h),W.addEventListener("selectend",h),W.addEventListener("squeeze",h),W.addEventListener("squeezestart",h),W.addEventListener("squeezeend",h),W.addEventListener("end",m),W.addEventListener("inputsourceschange",s),F.xrCompatible!==!0)await Q.makeXRCompatible();if(I=J.getPixelRatio(),J.getSize(T),!(V&&("createProjectionLayer"in XRWebGLBinding.prototype))){let t={antialias:F.antialias,alpha:!0,depth:F.depth,stencil:F.stencil,framebufferScaleFactor:H};E=new XRWebGLLayer(W,Q,t),W.updateRenderState({baseLayer:E}),J.setPixelRatio(1),J.setSize(E.framebufferWidth,E.framebufferHeight,!1),B=new f7(E.framebufferWidth,E.framebufferHeight,{format:L7,type:i7,colorSpace:J.outputColorSpace,stencilBuffer:F.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1})}else{let t=null,q0=null,C0=null;if(F.depth)C0=F.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,t=F.stencil?d8:m1,q0=F.stencil?Y8:X8;let l0={colorFormat:Q.RGBA8,depthFormat:C0,scaleFactor:H};N=this.getBinding(),G=N.createProjectionLayer(l0),W.updateRenderState({layers:[G]}),J.setPixelRatio(1),J.setSize(G.textureWidth,G.textureHeight,!1),B=new f7(G.textureWidth,G.textureHeight,{format:L7,type:i7,depthTexture:new WJ(G.textureWidth,G.textureHeight,q0,void 0,void 0,void 0,void 0,void 0,void 0,t),stencilBuffer:F.stencil,colorSpace:J.outputColorSpace,samples:F.antialias?4:0,resolveDepthBuffer:G.ignoreDepthValues===!1,resolveStencilBuffer:G.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(X),U=null,$=await W.requestReferenceSpace(K),K0.setContext(W),K0.start(),Z.isPresenting=!0,Z.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(W!==null)return W.environmentBlendMode},this.getDepthTexture=function(){return L.getDepthTexture()};function s(u){for(let r=0;r<u.removed.length;r++){let t=u.removed[r],q0=A.indexOf(t);if(q0>=0)A[q0]=null,z[q0].disconnect(t)}for(let r=0;r<u.added.length;r++){let t=u.added[r],q0=A.indexOf(t);if(q0===-1){for(let l0=0;l0<z.length;l0++)if(l0>=A.length){A.push(t),q0=l0;break}else if(A[l0]===null){A[l0]=t,q0=l0;break}if(q0===-1)break}let C0=z[q0];if(C0)C0.connect(t)}}let J0=new b,o=new b;function U0(u,r,t){J0.setFromMatrixPosition(r.matrixWorld),o.setFromMatrixPosition(t.matrixWorld);let q0=J0.distanceTo(o),C0=r.projectionMatrix.elements,l0=t.projectionMatrix.elements,B6=C0[14]/(C0[10]-1),w=C0[14]/(C0[10]+1),s0=(C0[9]+1)/C0[5],h0=(C0[9]-1)/C0[5],b0=(C0[8]-1)/C0[0],P0=(l0[8]+1)/l0[0],Q6=B6*b0,T0=B6*P0,j0=q0/(-b0+P0),L6=j0*-b0;if(r.matrixWorld.decompose(u.position,u.quaternion,u.scale),u.translateX(L6),u.translateZ(j0),u.matrixWorld.compose(u.position,u.quaternion,u.scale),u.matrixWorldInverse.copy(u.matrixWorld).invert(),C0[10]===-1)u.projectionMatrix.copy(r.projectionMatrix),u.projectionMatrixInverse.copy(r.projectionMatrixInverse);else{let V6=B6+j0,S=w+j0,R=Q6-L6,O=T0+(q0-L6),v=s0*w/S*V6,d=h0*w/S*V6;u.projectionMatrix.makePerspective(R,O,v,d,V6,S),u.projectionMatrixInverse.copy(u.projectionMatrix).invert()}}function F0(u,r){if(r===null)u.matrixWorld.copy(u.matrix);else u.matrixWorld.multiplyMatrices(r.matrixWorld,u.matrix);u.matrixWorldInverse.copy(u.matrixWorld).invert()}this.updateCamera=function(u){if(W===null)return;let{near:r,far:t}=u;if(L.texture!==null){if(L.depthNear>0)r=L.depthNear;if(L.depthFar>0)t=L.depthFar}if(P.near=C.near=x.near=r,P.far=C.far=x.far=t,f!==P.near||g!==P.far)W.updateRenderState({depthNear:P.near,depthFar:P.far}),f=P.near,g=P.far;P.layers.mask=u.layers.mask|6,x.layers.mask=P.layers.mask&3,C.layers.mask=P.layers.mask&5;let q0=u.parent,C0=P.cameras;F0(P,q0);for(let l0=0;l0<C0.length;l0++)F0(C0[l0],q0);if(C0.length===2)U0(P,x,C);else P.projectionMatrix.copy(x.projectionMatrix);i(u,P,q0)};function i(u,r,t){if(t===null)u.matrix.copy(r.matrixWorld);else u.matrix.copy(t.matrixWorld),u.matrix.invert(),u.matrix.multiply(r.matrixWorld);if(u.matrix.decompose(u.position,u.quaternion,u.scale),u.updateMatrixWorld(!0),u.projectionMatrix.copy(r.projectionMatrix),u.projectionMatrixInverse.copy(r.projectionMatrixInverse),u.isPerspectiveCamera)u.fov=v1*2*Math.atan(1/u.projectionMatrix.elements[5]),u.zoom=1}this.getCamera=function(){return P},this.getFoveation=function(){if(G===null&&E===null)return;return X},this.setFoveation=function(u){if(X=u,G!==null)G.fixedFoveation=u;if(E!==null&&E.fixedFoveation!==void 0)E.fixedFoveation=u},this.hasDepthSensing=function(){return L.texture!==null},this.getDepthSensingMesh=function(){return L.getMesh(P)},this.getCameraTexture=function(u){return D[u]};let Q0=null;function N0(u,r){if(Y=r.getViewerPose(U||$),q=r,Y!==null){let t=Y.views;if(E!==null)J.setRenderTargetFramebuffer(B,E.framebuffer),J.setRenderTarget(B);let q0=!1;if(t.length!==P.cameras.length)P.cameras.length=0,q0=!0;for(let w=0;w<t.length;w++){let s0=t[w],h0=null;if(E!==null)h0=E.getViewport(s0);else{let P0=N.getViewSubImage(G,s0);if(h0=P0.viewport,w===0)J.setRenderTargetTextures(B,P0.colorTexture,P0.depthStencilTexture),J.setRenderTarget(B)}let b0=M[w];if(b0===void 0)b0=new h6,b0.layers.enable(w),b0.viewport=new R6,M[w]=b0;if(b0.matrix.fromArray(s0.transform.matrix),b0.matrix.decompose(b0.position,b0.quaternion,b0.scale),b0.projectionMatrix.fromArray(s0.projectionMatrix),b0.projectionMatrixInverse.copy(b0.projectionMatrix).invert(),b0.viewport.set(h0.x,h0.y,h0.width,h0.height),w===0)P.matrix.copy(b0.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale);if(q0===!0)P.cameras.push(b0)}let C0=W.enabledFeatures;if(C0&&C0.includes("depth-sensing")&&W.depthUsage=="gpu-optimized"&&V){N=Z.getBinding();let w=N.getDepthInformation(t[0]);if(w&&w.isValid&&w.texture)L.init(w,W.renderState)}if(C0&&C0.includes("camera-access")&&V){J.state.unbindTexture(),N=Z.getBinding();for(let w=0;w<t.length;w++){let s0=t[w].camera;if(s0){let h0=D[s0];if(!h0)h0=new HJ,D[s0]=h0;let b0=N.getCameraImage(s0);h0.sourceTexture=b0}}}}for(let t=0;t<z.length;t++){let q0=A[t],C0=z[t];if(q0!==null&&C0!==void 0)C0.update(q0,r,U||$)}if(Q0)Q0(u,r);if(r.detectedPlanes)Z.dispatchEvent({type:"planesdetected",data:r});q=null}let K0=new Y$;K0.setAnimationLoop(N0),this.setAnimationLoop=function(u){Q0=u},this.dispose=function(){}}}var B9=new G7,BG=new N6;function CG(J,Q){function Z(D,F){if(D.matrixAutoUpdate===!0)D.updateMatrix();F.value.copy(D.matrix)}function W(D,F){if(F.color.getRGB(D.fogColor.value,$Z(J)),F.isFog)D.fogNear.value=F.near,D.fogFar.value=F.far;else if(F.isFogExp2)D.fogDensity.value=F.density}function H(D,F,_,B,z){if(F.isMeshBasicMaterial)$(D,F);else if(F.isMeshLambertMaterial)$(D,F);else if(F.isMeshToonMaterial)$(D,F),G(D,F);else if(F.isMeshPhongMaterial)$(D,F),N(D,F);else if(F.isMeshStandardMaterial){if($(D,F),E(D,F),F.isMeshPhysicalMaterial)q(D,F,z)}else if(F.isMeshMatcapMaterial)$(D,F),V(D,F);else if(F.isMeshDepthMaterial)$(D,F);else if(F.isMeshDistanceMaterial)$(D,F),L(D,F);else if(F.isMeshNormalMaterial)$(D,F);else if(F.isLineBasicMaterial){if(K(D,F),F.isLineDashedMaterial)X(D,F)}else if(F.isPointsMaterial)U(D,F,_,B);else if(F.isSpriteMaterial)Y(D,F);else if(F.isShadowMaterial)D.color.value.copy(F.color),D.opacity.value=F.opacity;else if(F.isShaderMaterial)F.uniformsNeedUpdate=!1}function $(D,F){if(D.opacity.value=F.opacity,F.color)D.diffuse.value.copy(F.color);if(F.emissive)D.emissive.value.copy(F.emissive).multiplyScalar(F.emissiveIntensity);if(F.map)D.map.value=F.map,Z(F.map,D.mapTransform);if(F.alphaMap)D.alphaMap.value=F.alphaMap,Z(F.alphaMap,D.alphaMapTransform);if(F.bumpMap){if(D.bumpMap.value=F.bumpMap,Z(F.bumpMap,D.bumpMapTransform),D.bumpScale.value=F.bumpScale,F.side===x6)D.bumpScale.value*=-1}if(F.normalMap){if(D.normalMap.value=F.normalMap,Z(F.normalMap,D.normalMapTransform),D.normalScale.value.copy(F.normalScale),F.side===x6)D.normalScale.value.negate()}if(F.displacementMap)D.displacementMap.value=F.displacementMap,Z(F.displacementMap,D.displacementMapTransform),D.displacementScale.value=F.displacementScale,D.displacementBias.value=F.displacementBias;if(F.emissiveMap)D.emissiveMap.value=F.emissiveMap,Z(F.emissiveMap,D.emissiveMapTransform);if(F.specularMap)D.specularMap.value=F.specularMap,Z(F.specularMap,D.specularMapTransform);if(F.alphaTest>0)D.alphaTest.value=F.alphaTest;let _=Q.get(F),B=_.envMap,z=_.envMapRotation;if(B){if(D.envMap.value=B,B9.copy(z),B9.x*=-1,B9.y*=-1,B9.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1)B9.y*=-1,B9.z*=-1;D.envMapRotation.value.setFromMatrix4(BG.makeRotationFromEuler(B9)),D.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,D.reflectivity.value=F.reflectivity,D.ior.value=F.ior,D.refractionRatio.value=F.refractionRatio}if(F.lightMap)D.lightMap.value=F.lightMap,D.lightMapIntensity.value=F.lightMapIntensity,Z(F.lightMap,D.lightMapTransform);if(F.aoMap)D.aoMap.value=F.aoMap,D.aoMapIntensity.value=F.aoMapIntensity,Z(F.aoMap,D.aoMapTransform)}function K(D,F){if(D.diffuse.value.copy(F.color),D.opacity.value=F.opacity,F.map)D.map.value=F.map,Z(F.map,D.mapTransform)}function X(D,F){D.dashSize.value=F.dashSize,D.totalSize.value=F.dashSize+F.gapSize,D.scale.value=F.scale}function U(D,F,_,B){if(D.diffuse.value.copy(F.color),D.opacity.value=F.opacity,D.size.value=F.size*_,D.scale.value=B*0.5,F.map)D.map.value=F.map,Z(F.map,D.uvTransform);if(F.alphaMap)D.alphaMap.value=F.alphaMap,Z(F.alphaMap,D.alphaMapTransform);if(F.alphaTest>0)D.alphaTest.value=F.alphaTest}function Y(D,F){if(D.diffuse.value.copy(F.color),D.opacity.value=F.opacity,D.rotation.value=F.rotation,F.map)D.map.value=F.map,Z(F.map,D.mapTransform);if(F.alphaMap)D.alphaMap.value=F.alphaMap,Z(F.alphaMap,D.alphaMapTransform);if(F.alphaTest>0)D.alphaTest.value=F.alphaTest}function N(D,F){D.specular.value.copy(F.specular),D.shininess.value=Math.max(F.shininess,0.0001)}function G(D,F){if(F.gradientMap)D.gradientMap.value=F.gradientMap}function E(D,F){if(D.metalness.value=F.metalness,F.metalnessMap)D.metalnessMap.value=F.metalnessMap,Z(F.metalnessMap,D.metalnessMapTransform);if(D.roughness.value=F.roughness,F.roughnessMap)D.roughnessMap.value=F.roughnessMap,Z(F.roughnessMap,D.roughnessMapTransform);if(F.envMap)D.envMapIntensity.value=F.envMapIntensity}function q(D,F,_){if(D.ior.value=F.ior,F.sheen>0){if(D.sheenColor.value.copy(F.sheenColor).multiplyScalar(F.sheen),D.sheenRoughness.value=F.sheenRoughness,F.sheenColorMap)D.sheenColorMap.value=F.sheenColorMap,Z(F.sheenColorMap,D.sheenColorMapTransform);if(F.sheenRoughnessMap)D.sheenRoughnessMap.value=F.sheenRoughnessMap,Z(F.sheenRoughnessMap,D.sheenRoughnessMapTransform)}if(F.clearcoat>0){if(D.clearcoat.value=F.clearcoat,D.clearcoatRoughness.value=F.clearcoatRoughness,F.clearcoatMap)D.clearcoatMap.value=F.clearcoatMap,Z(F.clearcoatMap,D.clearcoatMapTransform);if(F.clearcoatRoughnessMap)D.clearcoatRoughnessMap.value=F.clearcoatRoughnessMap,Z(F.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform);if(F.clearcoatNormalMap){if(D.clearcoatNormalMap.value=F.clearcoatNormalMap,Z(F.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(F.clearcoatNormalScale),F.side===x6)D.clearcoatNormalScale.value.negate()}}if(F.dispersion>0)D.dispersion.value=F.dispersion;if(F.iridescence>0){if(D.iridescence.value=F.iridescence,D.iridescenceIOR.value=F.iridescenceIOR,D.iridescenceThicknessMinimum.value=F.iridescenceThicknessRange[0],D.iridescenceThicknessMaximum.value=F.iridescenceThicknessRange[1],F.iridescenceMap)D.iridescenceMap.value=F.iridescenceMap,Z(F.iridescenceMap,D.iridescenceMapTransform);if(F.iridescenceThicknessMap)D.iridescenceThicknessMap.value=F.iridescenceThicknessMap,Z(F.iridescenceThicknessMap,D.iridescenceThicknessMapTransform)}if(F.transmission>0){if(D.transmission.value=F.transmission,D.transmissionSamplerMap.value=_.texture,D.transmissionSamplerSize.value.set(_.width,_.height),F.transmissionMap)D.transmissionMap.value=F.transmissionMap,Z(F.transmissionMap,D.transmissionMapTransform);if(D.thickness.value=F.thickness,F.thicknessMap)D.thicknessMap.value=F.thicknessMap,Z(F.thicknessMap,D.thicknessMapTransform);D.attenuationDistance.value=F.attenuationDistance,D.attenuationColor.value.copy(F.attenuationColor)}if(F.anisotropy>0){if(D.anisotropyVector.value.set(F.anisotropy*Math.cos(F.anisotropyRotation),F.anisotropy*Math.sin(F.anisotropyRotation)),F.anisotropyMap)D.anisotropyMap.value=F.anisotropyMap,Z(F.anisotropyMap,D.anisotropyMapTransform)}if(D.specularIntensity.value=F.specularIntensity,D.specularColor.value.copy(F.specularColor),F.specularColorMap)D.specularColorMap.value=F.specularColorMap,Z(F.specularColorMap,D.specularColorMapTransform);if(F.specularIntensityMap)D.specularIntensityMap.value=F.specularIntensityMap,Z(F.specularIntensityMap,D.specularIntensityMapTransform)}function V(D,F){if(F.matcap)D.matcap.value=F.matcap}function L(D,F){let _=Q.get(F).light;D.referencePosition.value.setFromMatrixPosition(_.matrixWorld),D.nearDistance.value=_.shadow.camera.near,D.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:W,refreshMaterialUniforms:H}}function _G(J,Q,Z,W){let H={},$={},K=[],X=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function U(_,B){let z=B.program;W.uniformBlockBinding(_,z)}function Y(_,B){let z=H[_.id];if(z===void 0)V(_),z=N(_),H[_.id]=z,_.addEventListener("dispose",D);let A=B.program;W.updateUBOMapping(_,A);let T=Q.render.frame;if($[_.id]!==T)E(_),$[_.id]=T}function N(_){let B=G();_.__bindingPointIndex=B;let z=J.createBuffer(),A=_.__size,T=_.usage;return J.bindBuffer(J.UNIFORM_BUFFER,z),J.bufferData(J.UNIFORM_BUFFER,A,T),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,B,z),z}function G(){for(let _=0;_<X;_++)if(K.indexOf(_)===-1)return K.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function E(_){let B=H[_.id],z=_.uniforms,A=_.__cache;J.bindBuffer(J.UNIFORM_BUFFER,B);for(let T=0,I=z.length;T<I;T++){let x=Array.isArray(z[T])?z[T]:[z[T]];for(let C=0,M=x.length;C<M;C++){let P=x[C];if(q(P,T,C,A)===!0){let f=P.__offset,g=Array.isArray(P.value)?P.value:[P.value],h=0;for(let m=0;m<g.length;m++){let s=g[m],J0=L(s);if(typeof s==="number"||typeof s==="boolean")P.__data[0]=s,J.bufferSubData(J.UNIFORM_BUFFER,f+h,P.__data);else if(s.isMatrix3)P.__data[0]=s.elements[0],P.__data[1]=s.elements[1],P.__data[2]=s.elements[2],P.__data[3]=0,P.__data[4]=s.elements[3],P.__data[5]=s.elements[4],P.__data[6]=s.elements[5],P.__data[7]=0,P.__data[8]=s.elements[6],P.__data[9]=s.elements[7],P.__data[10]=s.elements[8],P.__data[11]=0;else s.toArray(P.__data,h),h+=J0.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,f,P.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function q(_,B,z,A){let T=_.value,I=B+"_"+z;if(A[I]===void 0){if(typeof T==="number"||typeof T==="boolean")A[I]=T;else A[I]=T.clone();return!0}else{let x=A[I];if(typeof T==="number"||typeof T==="boolean"){if(x!==T)return A[I]=T,!0}else if(x.equals(T)===!1)return x.copy(T),!0}return!1}function V(_){let B=_.uniforms,z=0,A=16;for(let I=0,x=B.length;I<x;I++){let C=Array.isArray(B[I])?B[I]:[B[I]];for(let M=0,P=C.length;M<P;M++){let f=C[M],g=Array.isArray(f.value)?f.value:[f.value];for(let h=0,m=g.length;h<m;h++){let s=g[h],J0=L(s),o=z%A,U0=o%J0.boundary,F0=o+U0;if(z+=U0,F0!==0&&A-F0<J0.storage)z+=A-F0;f.__data=new Float32Array(J0.storage/Float32Array.BYTES_PER_ELEMENT),f.__offset=z,z+=J0.storage}}}let T=z%A;if(T>0)z+=A-T;return _.__size=z,_.__cache={},this}function L(_){let B={boundary:0,storage:0};if(typeof _==="number"||typeof _==="boolean")B.boundary=4,B.storage=4;else if(_.isVector2)B.boundary=8,B.storage=8;else if(_.isVector3||_.isColor)B.boundary=16,B.storage=12;else if(_.isVector4)B.boundary=16,B.storage=16;else if(_.isMatrix3)B.boundary=48,B.storage=48;else if(_.isMatrix4)B.boundary=64,B.storage=64;else if(_.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_);return B}function D(_){let B=_.target;B.removeEventListener("dispose",D);let z=K.indexOf(B.__bindingPointIndex);K.splice(z,1),J.deleteBuffer(H[B.id]),delete H[B.id],delete $[B.id]}function F(){for(let _ in H)J.deleteBuffer(H[_]);K=[],H={},$={}}return{bind:U,update:Y,dispose:F}}class pZ{constructor(J={}){let{canvas:Q=SH(),context:Z=null,depth:W=!0,stencil:H=!1,alpha:$=!1,antialias:K=!1,premultipliedAlpha:X=!0,preserveDrawingBuffer:U=!1,powerPreference:Y="default",failIfMajorPerformanceCaveat:N=!1,reversedDepthBuffer:G=!1}=J;this.isWebGLRenderer=!0;let E;if(Z!==null){if(typeof WebGLRenderingContext<"u"&&Z instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=Z.getContextAttributes().alpha}else E=$;let q=new Uint32Array(4),V=new Int32Array(4),L=null,D=null,F=[],_=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=v7,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,z=!1;this._outputColorSpace=CH;let A=0,T=0,I=null,x=-1,C=null,M=new R6,P=new R6,f=null,g=new o0(0),h=0,m=Q.width,s=Q.height,J0=1,o=null,U0=null,F0=new R6(0,0,m,s),i=new R6(0,0,m,s),Q0=!1,N0=new i8,K0=!1,u=!1,r=new N6,t=new b,q0=new R6,C0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},l0=!1;function B6(){return I===null?J0:1}let w=Z;function s0(k,p){return Q.getContext(k,p)}try{let k={alpha:!0,depth:W,stencil:H,antialias:K,premultipliedAlpha:X,preserveDrawingBuffer:U,powerPreference:Y,failIfMajorPerformanceCaveat:N};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${wW}`);if(Q.addEventListener("webglcontextlost",R0,!1),Q.addEventListener("webglcontextrestored",G0,!1),Q.addEventListener("webglcontextcreationerror",_0,!1),w===null){if(w=s0("webgl2",k),w===null)if(s0("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let h0,b0,P0,Q6,T0,j0,L6,V6,S,R,O,v,d,a,y,X0,Z0,k0,v0,W0,D0,A0,S0,L0;function n0(){if(h0=new dU(w),h0.init(),A0=new LG(w,h0),b0=new yU(w,h0,J,A0),P0=new RG(w,h0),b0.reversedDepthBuffer&&G)P0.buffers.depth.setReversed(!0);Q6=new cU(w),T0=new HG,j0=new MG(w,h0,P0,T0,b0,A0,Q6),L6=new bU(B),V6=new lU(B),S=new rK(w),S0=new vU(w,S),R=new uU(w,S,Q6,S0),O=new sU(w,R,S,Q6),v0=new nU(w,b0,j0),X0=new hU(T0),v=new WG(B,L6,V6,h0,b0,S0,X0),d=new CG(B,T0),a=new KG,y=new NG(h0),k0=new jU(B,L6,V6,P0,O,E,X),Z0=new OG(B,O,b0),L0=new _G(w,Q6,b0,P0),W0=new fU(w,h0,Q6),D0=new mU(w,h0,Q6),Q6.programs=v.programs,B.capabilities=b0,B.extensions=h0,B.properties=T0,B.renderLists=a,B.shadowMap=Z0,B.state=P0,B.info=Q6}n0();let j=new L$(B,w);this.xr=j,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let k=h0.get("WEBGL_lose_context");if(k)k.loseContext()},this.forceContextRestore=function(){let k=h0.get("WEBGL_lose_context");if(k)k.restoreContext()},this.getPixelRatio=function(){return J0},this.setPixelRatio=function(k){if(k===void 0)return;J0=k,this.setSize(m,s,!1)},this.getSize=function(k){return k.set(m,s)},this.setSize=function(k,p,c=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(m=k,s=p,Q.width=Math.floor(k*J0),Q.height=Math.floor(p*J0),c===!0)Q.style.width=k+"px",Q.style.height=p+"px";this.setViewport(0,0,k,p)},this.getDrawingBufferSize=function(k){return k.set(m*J0,s*J0).floor()},this.setDrawingBufferSize=function(k,p,c){m=k,s=p,J0=c,Q.width=Math.floor(k*c),Q.height=Math.floor(p*c),this.setViewport(0,0,k,p)},this.getCurrentViewport=function(k){return k.copy(M)},this.getViewport=function(k){return k.copy(F0)},this.setViewport=function(k,p,c,n){if(k.isVector4)F0.set(k.x,k.y,k.z,k.w);else F0.set(k,p,c,n);P0.viewport(M.copy(F0).multiplyScalar(J0).round())},this.getScissor=function(k){return k.copy(i)},this.setScissor=function(k,p,c,n){if(k.isVector4)i.set(k.x,k.y,k.z,k.w);else i.set(k,p,c,n);P0.scissor(P.copy(i).multiplyScalar(J0).round())},this.getScissorTest=function(){return Q0},this.setScissorTest=function(k){P0.setScissorTest(Q0=k)},this.setOpaqueSort=function(k){o=k},this.setTransparentSort=function(k){U0=k},this.getClearColor=function(k){return k.copy(k0.getClearColor())},this.setClearColor=function(){k0.setClearColor(...arguments)},this.getClearAlpha=function(){return k0.getClearAlpha()},this.setClearAlpha=function(){k0.setClearAlpha(...arguments)},this.clear=function(k=!0,p=!0,c=!0){let n=0;if(k){let l=!1;if(I!==null){let $0=I.texture.format;l=$0===kQ||$0===VQ||$0===LQ}if(l){let $0=I.texture.type,M0=$0===i7||$0===X8||$0===p8||$0===Y8||$0===RQ||$0===MQ,I0=k0.getClearColor(),B0=k0.getClearAlpha(),g0=I0.r,d0=I0.g,f0=I0.b;if(M0)q[0]=g0,q[1]=d0,q[2]=f0,q[3]=B0,w.clearBufferuiv(w.COLOR,0,q);else V[0]=g0,V[1]=d0,V[2]=f0,V[3]=B0,w.clearBufferiv(w.COLOR,0,V)}else n|=w.COLOR_BUFFER_BIT}if(p)n|=w.DEPTH_BUFFER_BIT;if(c)n|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);w.clear(n)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",R0,!1),Q.removeEventListener("webglcontextrestored",G0,!1),Q.removeEventListener("webglcontextcreationerror",_0,!1),k0.dispose(),a.dispose(),y.dispose(),T0.dispose(),L6.dispose(),V6.dispose(),O.dispose(),S0.dispose(),L0.dispose(),v.dispose(),j.dispose(),j.removeEventListener("sessionstart",O7),j.removeEventListener("sessionend",F7),K9.stop()};function R0(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function G0(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let k=Q6.autoReset,p=Z0.enabled,c=Z0.autoUpdate,n=Z0.needsUpdate,l=Z0.type;n0(),Q6.autoReset=k,Z0.enabled=p,Z0.autoUpdate=c,Z0.needsUpdate=n,Z0.type=l}function _0(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function H0(k){let p=k.target;p.removeEventListener("dispose",H0),e(p)}function e(k){w0(k),T0.remove(k)}function w0(k){let p=T0.get(k).programs;if(p!==void 0){if(p.forEach(function(c){v.releaseProgram(c)}),k.isShaderMaterial)v.releaseShaderCache(k)}}this.renderBufferDirect=function(k,p,c,n,l,$0){if(p===null)p=C0;let M0=l.isMesh&&l.matrixWorld.determinant()<0,I0=e$(k,p,c,n,l);P0.setMaterial(n,M0);let B0=c.index,g0=1;if(n.wireframe===!0){if(B0=R.getWireframeAttribute(c),B0===void 0)return;g0=2}let d0=c.drawRange,f0=c.attributes.position,r0=d0.start*g0,$6=(d0.start+d0.count)*g0;if($0!==null)r0=Math.max(r0,$0.start*g0),$6=Math.min($6,($0.start+$0.count)*g0);if(B0!==null)r0=Math.max(r0,0),$6=Math.min($6,B0.count);else if(f0!==void 0&&f0!==null)r0=Math.max(r0,0),$6=Math.min($6,f0.count);let M6=$6-r0;if(M6<0||M6===1/0)return;S0.setup(l,n,I0,c,B0);let E6,U6=W0;if(B0!==null)E6=S.get(B0),U6=D0,U6.setIndex(E6);if(l.isMesh)if(n.wireframe===!0)P0.setLineWidth(n.wireframeLinewidth*B6()),U6.setMode(w.LINES);else U6.setMode(w.TRIANGLES);else if(l.isLine){let x0=n.linewidth;if(x0===void 0)x0=1;if(P0.setLineWidth(x0*B6()),l.isLineSegments)U6.setMode(w.LINES);else if(l.isLineLoop)U6.setMode(w.LINE_LOOP);else U6.setMode(w.LINE_STRIP)}else if(l.isPoints)U6.setMode(w.POINTS);else if(l.isSprite)U6.setMode(w.TRIANGLES);if(l.isBatchedMesh)if(l._multiDrawInstances!==null)Q8("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),U6.renderMultiDrawInstances(l._multiDrawStarts,l._multiDrawCounts,l._multiDrawCount,l._multiDrawInstances);else if(!h0.get("WEBGL_multi_draw")){let{_multiDrawStarts:x0,_multiDrawCounts:O6,_multiDrawCount:e0}=l,s6=B0?S.get(B0).bytesPerElement:1,l9=T0.get(n).currentProgram.getUniforms();for(let o6=0;o6<e0;o6++)l9.setValue(w,"_gl_DrawID",o6),U6.render(x0[o6]/s6,O6[o6])}else U6.renderMultiDraw(l._multiDrawStarts,l._multiDrawCounts,l._multiDrawCount);else if(l.isInstancedMesh)U6.renderInstances(r0,M6,l.count);else if(c.isInstancedBufferGeometry){let x0=c._maxInstanceCount!==void 0?c._maxInstanceCount:1/0,O6=Math.min(c.instanceCount,x0);U6.renderInstances(r0,M6,O6)}else U6.render(r0,M6)};function u0(k,p,c){if(k.transparent===!0&&k.side===M7&&k.forceSinglePass===!1)k.side=x6,k.needsUpdate=!0,q1(k,p,c),k.side=Z8,k.needsUpdate=!0,q1(k,p,c),k.side=M7;else q1(k,p,c)}this.compile=function(k,p,c=null){if(c===null)c=k;if(D=y.get(c),D.init(p),_.push(D),c.traverseVisible(function(l){if(l.isLight&&l.layers.test(p.layers)){if(D.pushLight(l),l.castShadow)D.pushShadow(l)}}),k!==c)k.traverseVisible(function(l){if(l.isLight&&l.layers.test(p.layers)){if(D.pushLight(l),l.castShadow)D.pushShadow(l)}});D.setupLights();let n=new Set;return k.traverse(function(l){if(!(l.isMesh||l.isPoints||l.isLine||l.isSprite))return;let $0=l.material;if($0)if(Array.isArray($0))for(let M0=0;M0<$0.length;M0++){let I0=$0[M0];u0(I0,c,l),n.add(I0)}else u0($0,c,l),n.add($0)}),D=_.pop(),n},this.compileAsync=function(k,p,c=null){let n=this.compile(k,p,c);return new Promise((l)=>{function $0(){if(n.forEach(function(M0){if(T0.get(M0).currentProgram.isReady())n.delete(M0)}),n.size===0){l(k);return}setTimeout($0,10)}if(h0.get("KHR_parallel_shader_compile")!==null)$0();else setTimeout($0,10)})};let Y6=null;function H6(k){if(Y6)Y6(k)}function O7(){K9.stop()}function F7(){K9.start()}let K9=new Y$;if(K9.setAnimationLoop(H6),typeof self<"u")K9.setContext(self);this.setAnimationLoop=function(k){Y6=k,j.setAnimationLoop(k),k===null?K9.stop():K9.start()},j.addEventListener("sessionstart",O7),j.addEventListener("sessionend",F7),this.render=function(k,p){if(p!==void 0&&p.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(k.matrixWorldAutoUpdate===!0)k.updateMatrixWorld();if(p.parent===null&&p.matrixWorldAutoUpdate===!0)p.updateMatrixWorld();if(j.enabled===!0&&j.isPresenting===!0){if(j.cameraAutoUpdate===!0)j.updateCamera(p);p=j.getCamera()}if(k.isScene===!0)k.onBeforeRender(B,k,p,I);if(D=y.get(k,_.length),D.init(p),_.push(D),r.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),N0.setFromProjectionMatrix(r,eQ,p.reversedDepth),u=this.localClippingEnabled,K0=X0.init(this.clippingPlanes,u),L=a.get(k,F.length),L.init(),F.push(L),j.enabled===!0&&j.isPresenting===!0){let $0=B.xr.getDepthSensingMesh();if($0!==null)hJ($0,p,-1/0,B.sortObjects)}if(hJ(k,p,0,B.sortObjects),L.finish(),B.sortObjects===!0)L.sort(o,U0);if(l0=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,l0)k0.addToRenderList(L,k);if(this.info.render.frame++,K0===!0)X0.beginShadows();let c=D.state.shadowsArray;if(Z0.render(c,k,p),K0===!0)X0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:n,transmissive:l}=L;if(D.setupLights(),p.isArrayCamera){let $0=p.cameras;if(l.length>0)for(let M0=0,I0=$0.length;M0<I0;M0++){let B0=$0[M0];HW(n,l,k,B0)}if(l0)k0.render(k);for(let M0=0,I0=$0.length;M0<I0;M0++){let B0=$0[M0];WW(L,k,B0,B0.viewport)}}else{if(l.length>0)HW(n,l,k,p);if(l0)k0.render(k);WW(L,k,p)}if(I!==null&&T===0)j0.updateMultisampleRenderTarget(I),j0.updateRenderTargetMipmap(I);if(k.isScene===!0)k.onAfterRender(B,k,p);if(S0.resetDefaultState(),x=-1,C=null,_.pop(),_.length>0){if(D=_[_.length-1],K0===!0)X0.setGlobalState(B.clippingPlanes,D.state.camera)}else D=null;if(F.pop(),F.length>0)L=F[F.length-1];else L=null};function hJ(k,p,c,n){if(k.visible===!1)return;if(k.layers.test(p.layers)){if(k.isGroup)c=k.renderOrder;else if(k.isLOD){if(k.autoUpdate===!0)k.update(p)}else if(k.isLight){if(D.pushLight(k),k.castShadow)D.pushShadow(k)}else if(k.isSprite){if(!k.frustumCulled||N0.intersectsSprite(k)){if(n)q0.setFromMatrixPosition(k.matrixWorld).applyMatrix4(r);let M0=O.update(k),I0=k.material;if(I0.visible)L.push(k,M0,I0,c,q0.z,null)}}else if(k.isMesh||k.isLine||k.isPoints){if(!k.frustumCulled||N0.intersectsObject(k)){let M0=O.update(k),I0=k.material;if(n){if(k.boundingSphere!==void 0){if(k.boundingSphere===null)k.computeBoundingSphere();q0.copy(k.boundingSphere.center)}else{if(M0.boundingSphere===null)M0.computeBoundingSphere();q0.copy(M0.boundingSphere.center)}q0.applyMatrix4(k.matrixWorld).applyMatrix4(r)}if(Array.isArray(I0)){let B0=M0.groups;for(let g0=0,d0=B0.length;g0<d0;g0++){let f0=B0[g0],r0=I0[f0.materialIndex];if(r0&&r0.visible)L.push(k,M0,r0,c,q0.z,f0)}}else if(I0.visible)L.push(k,M0,I0,c,q0.z,null)}}}let $0=k.children;for(let M0=0,I0=$0.length;M0<I0;M0++)hJ($0[M0],p,c,n)}function WW(k,p,c,n){let{opaque:l,transmissive:$0,transparent:M0}=k;if(D.setupLightsView(c),K0===!0)X0.setGlobalState(B.clippingPlanes,c);if(n)P0.viewport(M.copy(n));if(l.length>0)N1(l,p,c);if($0.length>0)N1($0,p,c);if(M0.length>0)N1(M0,p,c);P0.buffers.depth.setTest(!0),P0.buffers.depth.setMask(!0),P0.buffers.color.setMask(!0),P0.setPolygonOffset(!1)}function HW(k,p,c,n){if((c.isScene===!0?c.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[n.id]===void 0)D.state.transmissionRenderTarget[n.id]=new f7(1,1,{generateMipmaps:!0,type:h0.has("EXT_color_buffer_half_float")||h0.has("EXT_color_buffer_float")?l8:i7,minFilter:K8,samples:4,stencilBuffer:H,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:t0.workingColorSpace});let $0=D.state.transmissionRenderTarget[n.id],M0=n.viewport||M;$0.setSize(M0.z*B.transmissionResolutionScale,M0.w*B.transmissionResolutionScale);let I0=B.getRenderTarget(),B0=B.getActiveCubeFace(),g0=B.getActiveMipmapLevel();if(B.setRenderTarget($0),B.getClearColor(g),h=B.getClearAlpha(),h<1)B.setClearColor(16777215,0.5);if(B.clear(),l0)k0.render(c);let d0=B.toneMapping;B.toneMapping=v7;let f0=n.viewport;if(n.viewport!==void 0)n.viewport=void 0;if(D.setupLightsView(n),K0===!0)X0.setGlobalState(B.clippingPlanes,n);if(N1(k,c,n),j0.updateMultisampleRenderTarget($0),j0.updateRenderTargetMipmap($0),h0.has("WEBGL_multisampled_render_to_texture")===!1){let r0=!1;for(let $6=0,M6=p.length;$6<M6;$6++){let E6=p[$6],U6=E6.object,x0=E6.geometry,O6=E6.material,e0=E6.group;if(O6.side===M7&&U6.layers.test(n.layers)){let s6=O6.side;O6.side=x6,O6.needsUpdate=!0,$W(U6,c,n,x0,O6,e0),O6.side=s6,O6.needsUpdate=!0,r0=!0}}if(r0===!0)j0.updateMultisampleRenderTarget($0),j0.updateRenderTargetMipmap($0)}if(B.setRenderTarget(I0,B0,g0),B.setClearColor(g,h),f0!==void 0)n.viewport=f0;B.toneMapping=d0}function N1(k,p,c){let n=p.isScene===!0?p.overrideMaterial:null;for(let l=0,$0=k.length;l<$0;l++){let M0=k[l],I0=M0.object,B0=M0.geometry,g0=M0.group,d0=M0.material;if(d0.allowOverride===!0&&n!==null)d0=n;if(I0.layers.test(c.layers))$W(I0,p,c,B0,d0,g0)}}function $W(k,p,c,n,l,$0){if(k.onBeforeRender(B,p,c,n,l,$0),k.modelViewMatrix.multiplyMatrices(c.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),l.onBeforeRender(B,p,c,n,k,$0),l.transparent===!0&&l.side===M7&&l.forceSinglePass===!1)l.side=x6,l.needsUpdate=!0,B.renderBufferDirect(c,p,n,l,k,$0),l.side=Z8,l.needsUpdate=!0,B.renderBufferDirect(c,p,n,l,k,$0),l.side=M7;else B.renderBufferDirect(c,p,n,l,k,$0);k.onAfterRender(B,p,c,n,l,$0)}function q1(k,p,c){if(p.isScene!==!0)p=C0;let n=T0.get(k),l=D.state.lights,$0=D.state.shadowsArray,M0=l.state.version,I0=v.getParameters(k,l.state,$0,p,c),B0=v.getProgramCacheKey(I0),g0=n.programs;if(n.environment=k.isMeshStandardMaterial?p.environment:null,n.fog=p.fog,n.envMap=(k.isMeshStandardMaterial?V6:L6).get(k.envMap||n.environment),n.envMapRotation=n.environment!==null&&k.envMap===null?p.environmentRotation:k.envMapRotation,g0===void 0)k.addEventListener("dispose",H0),g0=new Map,n.programs=g0;let d0=g0.get(B0);if(d0!==void 0){if(n.currentProgram===d0&&n.lightsStateVersion===M0)return XW(k,I0),d0}else I0.uniforms=v.getUniforms(k),k.onBeforeCompile(I0,B),d0=v.acquireProgram(I0,B0),g0.set(B0,d0),n.uniforms=I0.uniforms;let f0=n.uniforms;if(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)f0.clippingPlanes=X0.uniform;if(XW(k,I0),n.needsLights=QK(k),n.lightsStateVersion=M0,n.needsLights)f0.ambientLightColor.value=l.state.ambient,f0.lightProbe.value=l.state.probe,f0.directionalLights.value=l.state.directional,f0.directionalLightShadows.value=l.state.directionalShadow,f0.spotLights.value=l.state.spot,f0.spotLightShadows.value=l.state.spotShadow,f0.rectAreaLights.value=l.state.rectArea,f0.ltc_1.value=l.state.rectAreaLTC1,f0.ltc_2.value=l.state.rectAreaLTC2,f0.pointLights.value=l.state.point,f0.pointLightShadows.value=l.state.pointShadow,f0.hemisphereLights.value=l.state.hemi,f0.directionalShadowMap.value=l.state.directionalShadowMap,f0.directionalShadowMatrix.value=l.state.directionalShadowMatrix,f0.spotShadowMap.value=l.state.spotShadowMap,f0.spotLightMatrix.value=l.state.spotLightMatrix,f0.spotLightMap.value=l.state.spotLightMap,f0.pointShadowMap.value=l.state.pointShadowMap,f0.pointShadowMatrix.value=l.state.pointShadowMatrix;return n.currentProgram=d0,n.uniformsList=null,d0}function KW(k){if(k.uniformsList===null){let p=k.currentProgram.getUniforms();k.uniformsList=e8.seqWithValue(p.seq,k.uniforms)}return k.uniformsList}function XW(k,p){let c=T0.get(k);c.outputColorSpace=p.outputColorSpace,c.batching=p.batching,c.batchingColor=p.batchingColor,c.instancing=p.instancing,c.instancingColor=p.instancingColor,c.instancingMorph=p.instancingMorph,c.skinning=p.skinning,c.morphTargets=p.morphTargets,c.morphNormals=p.morphNormals,c.morphColors=p.morphColors,c.morphTargetsCount=p.morphTargetsCount,c.numClippingPlanes=p.numClippingPlanes,c.numIntersection=p.numClipIntersection,c.vertexAlphas=p.vertexAlphas,c.vertexTangents=p.vertexTangents,c.toneMapping=p.toneMapping}function e$(k,p,c,n,l){if(p.isScene!==!0)p=C0;j0.resetTextureUnits();let $0=p.fog,M0=n.isMeshStandardMaterial?p.environment:null,I0=I===null?B.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:u8,B0=(n.isMeshStandardMaterial?V6:L6).get(n.envMap||M0),g0=n.vertexColors===!0&&!!c.attributes.color&&c.attributes.color.itemSize===4,d0=!!c.attributes.tangent&&(!!n.normalMap||n.anisotropy>0),f0=!!c.morphAttributes.position,r0=!!c.morphAttributes.normal,$6=!!c.morphAttributes.color,M6=v7;if(n.toneMapped){if(I===null||I.isXRRenderTarget===!0)M6=B.toneMapping}let E6=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,U6=E6!==void 0?E6.length:0,x0=T0.get(n),O6=D.state.lights;if(K0===!0){if(u===!0||k!==C){let y6=k===C&&n.id===x;X0.setState(n,k,y6)}}let e0=!1;if(n.version===x0.__version){if(x0.needsLights&&x0.lightsStateVersion!==O6.state.version)e0=!0;else if(x0.outputColorSpace!==I0)e0=!0;else if(l.isBatchedMesh&&x0.batching===!1)e0=!0;else if(!l.isBatchedMesh&&x0.batching===!0)e0=!0;else if(l.isBatchedMesh&&x0.batchingColor===!0&&l.colorTexture===null)e0=!0;else if(l.isBatchedMesh&&x0.batchingColor===!1&&l.colorTexture!==null)e0=!0;else if(l.isInstancedMesh&&x0.instancing===!1)e0=!0;else if(!l.isInstancedMesh&&x0.instancing===!0)e0=!0;else if(l.isSkinnedMesh&&x0.skinning===!1)e0=!0;else if(!l.isSkinnedMesh&&x0.skinning===!0)e0=!0;else if(l.isInstancedMesh&&x0.instancingColor===!0&&l.instanceColor===null)e0=!0;else if(l.isInstancedMesh&&x0.instancingColor===!1&&l.instanceColor!==null)e0=!0;else if(l.isInstancedMesh&&x0.instancingMorph===!0&&l.morphTexture===null)e0=!0;else if(l.isInstancedMesh&&x0.instancingMorph===!1&&l.morphTexture!==null)e0=!0;else if(x0.envMap!==B0)e0=!0;else if(n.fog===!0&&x0.fog!==$0)e0=!0;else if(x0.numClippingPlanes!==void 0&&(x0.numClippingPlanes!==X0.numPlanes||x0.numIntersection!==X0.numIntersection))e0=!0;else if(x0.vertexAlphas!==g0)e0=!0;else if(x0.vertexTangents!==d0)e0=!0;else if(x0.morphTargets!==f0)e0=!0;else if(x0.morphNormals!==r0)e0=!0;else if(x0.morphColors!==$6)e0=!0;else if(x0.toneMapping!==M6)e0=!0;else if(x0.morphTargetsCount!==U6)e0=!0}else e0=!0,x0.__version=n.version;let s6=x0.currentProgram;if(e0===!0)s6=q1(n,p,l);let l9=!1,o6=!1,I8=!1,F6=s6.getUniforms(),J7=x0.uniforms;if(P0.useProgram(s6.program))l9=!0,o6=!0,I8=!0;if(n.id!==x)x=n.id,o6=!0;if(l9||C!==k){if(P0.buffers.depth.getReversed()&&k.reversedDepth!==!0)k._reversedDepth=!0,k.updateProjectionMatrix();F6.setValue(w,"projectionMatrix",k.projectionMatrix),F6.setValue(w,"viewMatrix",k.matrixWorldInverse);let p6=F6.map.cameraPosition;if(p6!==void 0)p6.setValue(w,t.setFromMatrixPosition(k.matrixWorld));if(b0.logarithmicDepthBuffer)F6.setValue(w,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2));if(n.isMeshPhongMaterial||n.isMeshToonMaterial||n.isMeshLambertMaterial||n.isMeshBasicMaterial||n.isMeshStandardMaterial||n.isShaderMaterial)F6.setValue(w,"isOrthographic",k.isOrthographicCamera===!0);if(C!==k)C=k,o6=!0,I8=!0}if(l.isSkinnedMesh){F6.setOptional(w,l,"bindMatrix"),F6.setOptional(w,l,"bindMatrixInverse");let y6=l.skeleton;if(y6){if(y6.boneTexture===null)y6.computeBoneTexture();F6.setValue(w,"boneTexture",y6.boneTexture,j0)}}if(l.isBatchedMesh){if(F6.setOptional(w,l,"batchingTexture"),F6.setValue(w,"batchingTexture",l._matricesTexture,j0),F6.setOptional(w,l,"batchingIdTexture"),F6.setValue(w,"batchingIdTexture",l._indirectTexture,j0),F6.setOptional(w,l,"batchingColorTexture"),l._colorsTexture!==null)F6.setValue(w,"batchingColorTexture",l._colorsTexture,j0)}let Q7=c.morphAttributes;if(Q7.position!==void 0||Q7.normal!==void 0||Q7.color!==void 0)v0.update(l,c,s6);if(o6||x0.receiveShadow!==l.receiveShadow)x0.receiveShadow=l.receiveShadow,F6.setValue(w,"receiveShadow",l.receiveShadow);if(n.isMeshGouraudMaterial&&n.envMap!==null)J7.envMap.value=B0,J7.flipEnvMap.value=B0.isCubeTexture&&B0.isRenderTargetTexture===!1?-1:1;if(n.isMeshStandardMaterial&&n.envMap===null&&p.environment!==null)J7.envMapIntensity.value=p.environmentIntensity;if(o6){if(F6.setValue(w,"toneMappingExposure",B.toneMappingExposure),x0.needsLights)JK(J7,I8);if($0&&n.fog===!0)d.refreshFogUniforms(J7,$0);d.refreshMaterialUniforms(J7,n,J0,s,D.state.transmissionRenderTarget[k.id]),e8.upload(w,KW(x0),J7,j0)}if(n.isShaderMaterial&&n.uniformsNeedUpdate===!0)e8.upload(w,KW(x0),J7,j0),n.uniformsNeedUpdate=!1;if(n.isSpriteMaterial)F6.setValue(w,"center",l.center);if(F6.setValue(w,"modelViewMatrix",l.modelViewMatrix),F6.setValue(w,"normalMatrix",l.normalMatrix),F6.setValue(w,"modelMatrix",l.matrixWorld),n.isShaderMaterial||n.isRawShaderMaterial){let y6=n.uniformsGroups;for(let p6=0,bJ=y6.length;p6<bJ;p6++){let X9=y6[p6];L0.update(X9,s6),L0.bind(X9,s6)}}return s6}function JK(k,p){k.ambientLightColor.needsUpdate=p,k.lightProbe.needsUpdate=p,k.directionalLights.needsUpdate=p,k.directionalLightShadows.needsUpdate=p,k.pointLights.needsUpdate=p,k.pointLightShadows.needsUpdate=p,k.spotLights.needsUpdate=p,k.spotLightShadows.needsUpdate=p,k.rectAreaLights.needsUpdate=p,k.hemisphereLights.needsUpdate=p}function QK(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(k,p,c){let n=T0.get(k);if(n.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,n.__autoAllocateDepthBuffer===!1)n.__useRenderToTexture=!1;T0.get(k.texture).__webglTexture=p,T0.get(k.depthTexture).__webglTexture=n.__autoAllocateDepthBuffer?void 0:c,n.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,p){let c=T0.get(k);c.__webglFramebuffer=p,c.__useDefaultFramebuffer=p===void 0};let ZK=w.createFramebuffer();this.setRenderTarget=function(k,p=0,c=0){I=k,A=p,T=c;let n=!0,l=null,$0=!1,M0=!1;if(k){let B0=T0.get(k);if(B0.__useDefaultFramebuffer!==void 0)P0.bindFramebuffer(w.FRAMEBUFFER,null),n=!1;else if(B0.__webglFramebuffer===void 0)j0.setupRenderTarget(k);else if(B0.__hasExternalTextures)j0.rebindTextures(k,T0.get(k.texture).__webglTexture,T0.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let f0=k.depthTexture;if(B0.__boundDepthTexture!==f0){if(f0!==null&&T0.has(f0)&&(k.width!==f0.image.width||k.height!==f0.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");j0.setupDepthRenderbuffer(k)}}let g0=k.texture;if(g0.isData3DTexture||g0.isDataArrayTexture||g0.isCompressedArrayTexture)M0=!0;let d0=T0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget){if(Array.isArray(d0[p]))l=d0[p][c];else l=d0[p];$0=!0}else if(k.samples>0&&j0.useMultisampledRTT(k)===!1)l=T0.get(k).__webglMultisampledFramebuffer;else if(Array.isArray(d0))l=d0[c];else l=d0;M.copy(k.viewport),P.copy(k.scissor),f=k.scissorTest}else M.copy(F0).multiplyScalar(J0).floor(),P.copy(i).multiplyScalar(J0).floor(),f=Q0;if(c!==0)l=ZK;if(P0.bindFramebuffer(w.FRAMEBUFFER,l)&&n)P0.drawBuffers(k,l);if(P0.viewport(M),P0.scissor(P),P0.setScissorTest(f),$0){let B0=T0.get(k.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+p,B0.__webglTexture,c)}else if(M0){let B0=p;for(let g0=0;g0<k.textures.length;g0++){let d0=T0.get(k.textures[g0]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+g0,d0.__webglTexture,c,B0)}}else if(k!==null&&c!==0){let B0=T0.get(k.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,B0.__webglTexture,c)}x=-1},this.readRenderTargetPixels=function(k,p,c,n,l,$0,M0,I0=0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let B0=T0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&M0!==void 0)B0=B0[M0];if(B0){P0.bindFramebuffer(w.FRAMEBUFFER,B0);try{let g0=k.textures[I0],d0=g0.format,f0=g0.type;if(!b0.textureFormatReadable(d0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!b0.textureTypeReadable(f0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(p>=0&&p<=k.width-n&&(c>=0&&c<=k.height-l)){if(k.textures.length>1)w.readBuffer(w.COLOR_ATTACHMENT0+I0);w.readPixels(p,c,n,l,A0.convert(d0),A0.convert(f0),$0)}}finally{let g0=I!==null?T0.get(I).__webglFramebuffer:null;P0.bindFramebuffer(w.FRAMEBUFFER,g0)}}},this.readRenderTargetPixelsAsync=async function(k,p,c,n,l,$0,M0,I0=0){if(!(k&&k.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let B0=T0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&M0!==void 0)B0=B0[M0];if(B0)if(p>=0&&p<=k.width-n&&(c>=0&&c<=k.height-l)){P0.bindFramebuffer(w.FRAMEBUFFER,B0);let g0=k.textures[I0],d0=g0.format,f0=g0.type;if(!b0.textureFormatReadable(d0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!b0.textureTypeReadable(f0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let r0=w.createBuffer();if(w.bindBuffer(w.PIXEL_PACK_BUFFER,r0),w.bufferData(w.PIXEL_PACK_BUFFER,$0.byteLength,w.STREAM_READ),k.textures.length>1)w.readBuffer(w.COLOR_ATTACHMENT0+I0);w.readPixels(p,c,n,l,A0.convert(d0),A0.convert(f0),0);let $6=I!==null?T0.get(I).__webglFramebuffer:null;P0.bindFramebuffer(w.FRAMEBUFFER,$6);let M6=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await jH(w,M6,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,r0),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,$0),w.deleteBuffer(r0),w.deleteSync(M6),$0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,p=null,c=0){let n=Math.pow(2,-c),l=Math.floor(k.image.width*n),$0=Math.floor(k.image.height*n),M0=p!==null?p.x:0,I0=p!==null?p.y:0;j0.setTexture2D(k,0),w.copyTexSubImage2D(w.TEXTURE_2D,c,0,0,M0,I0,l,$0),P0.unbindTexture()};let WK=w.createFramebuffer(),HK=w.createFramebuffer();if(this.copyTextureToTexture=function(k,p,c=null,n=null,l=0,$0=null){if($0===null)if(l!==0)Q8("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),$0=l,l=0;else $0=0;let M0,I0,B0,g0,d0,f0,r0,$6,M6,E6=k.isCompressedTexture?k.mipmaps[$0]:k.image;if(c!==null)M0=c.max.x-c.min.x,I0=c.max.y-c.min.y,B0=c.isBox3?c.max.z-c.min.z:1,g0=c.min.x,d0=c.min.y,f0=c.isBox3?c.min.z:0;else{let Q7=Math.pow(2,-l);if(M0=Math.floor(E6.width*Q7),I0=Math.floor(E6.height*Q7),k.isDataArrayTexture)B0=E6.depth;else if(k.isData3DTexture)B0=Math.floor(E6.depth*Q7);else B0=1;g0=0,d0=0,f0=0}if(n!==null)r0=n.x,$6=n.y,M6=n.z;else r0=0,$6=0,M6=0;let U6=A0.convert(p.format),x0=A0.convert(p.type),O6;if(p.isData3DTexture)j0.setTexture3D(p,0),O6=w.TEXTURE_3D;else if(p.isDataArrayTexture||p.isCompressedArrayTexture)j0.setTexture2DArray(p,0),O6=w.TEXTURE_2D_ARRAY;else j0.setTexture2D(p,0),O6=w.TEXTURE_2D;w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,p.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,p.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,p.unpackAlignment);let e0=w.getParameter(w.UNPACK_ROW_LENGTH),s6=w.getParameter(w.UNPACK_IMAGE_HEIGHT),l9=w.getParameter(w.UNPACK_SKIP_PIXELS),o6=w.getParameter(w.UNPACK_SKIP_ROWS),I8=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,E6.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,E6.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,g0),w.pixelStorei(w.UNPACK_SKIP_ROWS,d0),w.pixelStorei(w.UNPACK_SKIP_IMAGES,f0);let F6=k.isDataArrayTexture||k.isData3DTexture,J7=p.isDataArrayTexture||p.isData3DTexture;if(k.isDepthTexture){let Q7=T0.get(k),y6=T0.get(p),p6=T0.get(Q7.__renderTarget),bJ=T0.get(y6.__renderTarget);P0.bindFramebuffer(w.READ_FRAMEBUFFER,p6.__webglFramebuffer),P0.bindFramebuffer(w.DRAW_FRAMEBUFFER,bJ.__webglFramebuffer);for(let X9=0;X9<B0;X9++){if(F6)w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,T0.get(k).__webglTexture,l,f0+X9),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,T0.get(p).__webglTexture,$0,M6+X9);w.blitFramebuffer(g0,d0,M0,I0,r0,$6,M0,I0,w.DEPTH_BUFFER_BIT,w.NEAREST)}P0.bindFramebuffer(w.READ_FRAMEBUFFER,null),P0.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(l!==0||k.isRenderTargetTexture||T0.has(k)){let Q7=T0.get(k),y6=T0.get(p);P0.bindFramebuffer(w.READ_FRAMEBUFFER,WK),P0.bindFramebuffer(w.DRAW_FRAMEBUFFER,HK);for(let p6=0;p6<B0;p6++){if(F6)w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Q7.__webglTexture,l,f0+p6);else w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Q7.__webglTexture,l);if(J7)w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,y6.__webglTexture,$0,M6+p6);else w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,y6.__webglTexture,$0);if(l!==0)w.blitFramebuffer(g0,d0,M0,I0,r0,$6,M0,I0,w.COLOR_BUFFER_BIT,w.NEAREST);else if(J7)w.copyTexSubImage3D(O6,$0,r0,$6,M6+p6,g0,d0,M0,I0);else w.copyTexSubImage2D(O6,$0,r0,$6,g0,d0,M0,I0)}P0.bindFramebuffer(w.READ_FRAMEBUFFER,null),P0.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(J7)if(k.isDataTexture||k.isData3DTexture)w.texSubImage3D(O6,$0,r0,$6,M6,M0,I0,B0,U6,x0,E6.data);else if(p.isCompressedArrayTexture)w.compressedTexSubImage3D(O6,$0,r0,$6,M6,M0,I0,B0,U6,E6.data);else w.texSubImage3D(O6,$0,r0,$6,M6,M0,I0,B0,U6,x0,E6);else if(k.isDataTexture)w.texSubImage2D(w.TEXTURE_2D,$0,r0,$6,M0,I0,U6,x0,E6.data);else if(k.isCompressedTexture)w.compressedTexSubImage2D(w.TEXTURE_2D,$0,r0,$6,E6.width,E6.height,U6,E6.data);else w.texSubImage2D(w.TEXTURE_2D,$0,r0,$6,M0,I0,U6,x0,E6);if(w.pixelStorei(w.UNPACK_ROW_LENGTH,e0),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,s6),w.pixelStorei(w.UNPACK_SKIP_PIXELS,l9),w.pixelStorei(w.UNPACK_SKIP_ROWS,o6),w.pixelStorei(w.UNPACK_SKIP_IMAGES,I8),$0===0&&p.generateMipmaps)w.generateMipmap(O6);P0.unbindTexture()},this.initRenderTarget=function(k){if(T0.get(k).__webglFramebuffer===void 0)j0.setupRenderTarget(k)},this.initTexture=function(k){if(k.isCubeTexture)j0.setTextureCube(k,0);else if(k.isData3DTexture)j0.setTexture3D(k,0);else if(k.isDataArrayTexture||k.isCompressedArrayTexture)j0.setTexture2DArray(k,0);else j0.setTexture2D(k,0);P0.unbindTexture()},this.resetState=function(){A=0,T=0,I=null,P0.reset(),S0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return eQ}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=t0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=t0._getUnpackColorSpace()}}var K6=(J,Q=0,Z=1)=>Math.max(Q,Math.min(Z,J)),g6=(J,Q,Z)=>J+(Q-J)*Z,z9=2*Math.PI,P9=(J)=>J.map(([Q,Z])=>[Math.round(K6(Q)*1000)/1000,Math.round(K6(Z)*1000)/1000]);function PG(J){let Q=2166136261;for(let Z of J)Q^=Z.charCodeAt(0),Q=Math.imul(Q,16777619);return(Q>>>0).toString(36)}function RJ(J){let Q=J;return()=>(Q=Q*1664525+1013904223>>>0)/4294967296}function J9(J=Date.now()){return new Date(J+28800000).toISOString().slice(0,10)}var FJ=(J,Q,Z,W)=>Array.from({length:21},(H,$)=>{let K=z9*($/20-0.5);return[J-Z*Math.sin(K)+0.043*K/Math.PI,Q+W*Math.cos(K)]}),IG=[[0.01,0.12],[0.06,0.21],[0.2,0.97],[0.26,0.88],[0.4,0.14],...FJ(0.565,0.355,0.111,0.26),[0.735,0.19],[0.845,0.43],[0.975,0.145],[0.99,0.14]],wG=[[0.01,0.14],[0.1,0.42],[0.22,0.94],[0.278,0.97],[0.36,0.1],[0.445,0.14],[0.58,0.51],[0.65,0.48],[0.77,0.15],[0.815,0.085],[0.91,0.27],[0.99,0.19]],TG=[[0.01,0.13],[0.055,0.15],[0.175,0.83],[0.235,0.87],[0.35,0.38],[0.49,0.08],[0.585,0.15],[0.69,0.5],[0.75,0.38],[0.845,0.105],[0.99,0.225]],AG=[[0.015,0.24],[0.075,0.42],[0.18,0.91],[0.29,0.14],...FJ(0.429,0.348,0.085,0.207),[0.56,0.101],...FJ(0.706,0.26,0.083,0.17),[0.835,0.114],[0.93,0.27],[0.985,0.22]],SG=[[0.015,0.15],[0.17,0.67],[0.24,0.71],[0.39,0.16],[0.47,0.14],[0.58,0.405],[0.66,0.36],[0.76,0.155],[0.84,0.148],[0.92,0.272],[0.99,0.25]],jG=[[0.01,0.135],[0.135,0.9],[0.22,0.92],[0.285,0.19],[0.4,0.065],[0.53,0.49],[0.63,0.48],[0.695,0.1],[0.78,0.18],[0.84,0.36],[0.99,0.125]],vG=[[0.01,0.145],[0.088,0.28],[0.23,0.875],[0.31,0.85],[0.465,0.12],...FJ(0.65,0.31,0.13,0.22),[0.88,0.135],[0.99,0.26]],fG=[[0.015,0.21],[0.054,0.18],[0.2,0.83],[0.235,0.945],[0.28,0.935],[0.31,0.38],[0.43,0.14],[0.55,0.48],[0.6,0.62],[0.67,0.56],[0.755,0.05],[0.83,0.16],[0.965,0.33],[0.99,0.32]],lZ=[[0.01,0.156],[0.083,0.228],[0.199,0.941],[0.259,0.917],[0.382,0.187],[0.477,0.111]];for(let J=0;J<=31;J++){let Q=J/31*z9;lZ.push([0.544+0.078*Math.sin(Q),0.312-0.203*Math.cos(Q)])}lZ.push([0.66,0.166],[0.772,0.471],[0.899,0.19],[0.988,0.164]);var I9=[["island","海岛过山车","原版路线，坐上第一排，看看车厢怎样翻过回环。","island",lZ],["sky","云海大回环","翻过山峰，沿着湖面倒看一次天空。","alpine",IG],["amber","橘子海快线","落日前的最后一班车，记得看海。","sunset",wG],["star","星夜双环","两次翻转之后，整座山谷都亮了起来。","night",AG],["moss","薄荷森林","一段温柔的起伏，适合第一次坐车。","forest",SG],["blue","冰川来信","从积雪的山脊一路滑到冰湖边。","snow",TG],["sand","赤岩峡谷","钻进峡谷，再沿山脊冲上傍晚的云层。","desert",jG],["sea","海风邮局","单环航线。把一张车票寄给远方的朋友。","coast",vG],["plum","樱色山岚","冲过第二座山，赶在晚霞消失前到站。","bloom",fG]].map(([J,Q,Z,W,H],$)=>({id:J,name:Q,author:"Silent Star",official:!0,desc:Z,theme:W,points:P9(H),rides:0,stars:0,week:0,order:-$})),yG=new Set(I9.map((J)=>J.theme)),hG=(J)=>2.65+23*J;function bG(J){return Array.isArray(J)&&J.length>=5&&J.length<=144&&J.every((Q)=>Array.isArray(Q)&&Q.length===2&&Q.every((Z)=>Number.isFinite(Z)&&Z>=0&&Z<=1))}function xG(J){let Q=0,Z=null;for(let W=1;W<J.length;W++){let H=J[W][0]-J[W-1][0];if(H<0&&Z===null)Z=J[W-1][0];if(H>=0&&Z!==null){if(Z-J[W-1][0]>0.054)Q++;Z=null}}return Q}function MJ(J){if(!bG(J))throw Error("轨道点必须在画板内，数量为 5 至 144 个");let Q=P9(J),Z=Q.map(([M,P],f)=>new b((M-0.5)*68,hG(P),18*(f/(Q.length-1)-0.5)+4.86*Math.sin(M*z9))),W=new M9(Z,!1,"centripetal");W.arcLengthDivisions=1500;let H=W.getLength(),$=Math.min(1400,Math.ceil(H*5)),K=0,X=0,U=Array.from({length:$+1},(M,P)=>{let f=W.getPointAt(P/$),g=W.getTangentAt(P/$),h=new b(-g.y,g.x,0);if(h.lengthSq()<0.0001)h.set(0,1,0);h.normalize();let m=g.clone().cross(h).normalize();if(K=Math.max(K,f.y),!X&&P>=2&&P<$&&f.y>Z[0].y+1.5&&g.y<0)X=P/$*H;return{point:f,dir:g,up:h,side:m}});X=X||Math.min(H*0.175,9);let Y=(M)=>K6(M/H)*$,N=(M,P)=>{let f=Y(M),g=Math.floor(f);return U[g][P].clone().lerp(U[Math.min(g+1,$)][P],f-g)},G=(M)=>({point:N(M,"point"),dir:N(M,"dir").normalize(),up:N(M,"up").normalize(),side:N(M,"side").normalize()}),E=0.008333333333333333,q=[],V=0,L=5,D=0,F=-1,_="timeout",B=0;for(let M=0;M<5400;M++){let P=Y(V),f=Math.floor(P),g=U[f],h=U[Math.min(f+1,$)],m=g6(g.dir.y,h.dir.y,P-f),s=g6(g.point.y,h.point.y,P-f);if(D=Math.max(D,L),B=Math.max(B,V),q.push({s:V,v:L,h:s}),V>=H){_="finish";break}if(L<-0.16&&F<0)F=M;if(F>=0&&(V<=0||M-F>162)){_="rollback";break}if(V<X&&F<0)L=g6(L,8.43,0.190365);else L+=(-9.81*m-0.00196*L*Math.abs(L)-0.033*L)*E;V=K6(V+L*E,0,H)}let z=(q.length-1)*E,A=(M)=>{let P=K6(M/E,0,q.length-1),f=Math.floor(P),g=q[f],h=q[f+1]||g;return{s:g6(g.s,h.s,P-f),v:g6(g.v,h.v,P-f),h:g6(g.h,h.h,P-f)}},T=H>=25&&H<=260&&Q.at(-1)[0]-Q[0][0]>0.44&&U.every((M)=>M.point.y>1),I=_==="finish"&&T,x=I&&z>=6.5,C=[0.27,0.55,0.83].map((M)=>Math.round(M*z*1000)/1000);return{ok:I,valid:T,photo:x,targets:C,lift:X,path:U,at:G,frame:A,duration:z,outcome:_,top:K,length:H,peak:Math.round(D*3.6),turn:F*E,far:B,loops:xG(Q),points:Q}}function V$(J){return Math.round(1000*K6(1-Math.abs(Math.round(J*1000))/850))}var dZ=6,k7=245,LJ=70;function F8(J=k7,Q=J9()){let Z=Math.floor(Date.parse(Q+"T00:00:00Z")/86400000)%5,W=P9([[0.015,0.13],[0.085,0.26],[0.205,0.82+0.032*Z],[0.27,0.8+0.032*Z],[0.375,0.136],[0.49,0.115],[0.66,(J/10-2.65)/23],[0.84,0.145],[0.945,0.096],[0.985,0.102]]);return W[dZ][1]=(J/10-2.65)/23,{id:"repair-"+Q,name:"救救第二个坡",author:"今日修轨",theme:["alpine","sunset","forest","coast","bloom"][Z],points:W,repair:J,day:Q}}function k$(J){let Q=LJ,Z=k7;while(Z-Q>1){let W=Q+Z>>1;if(MJ(F8(W,J).points).ok)Q=W;else Z=W}return Q}function y7(J){let Q=[1,J.name,J.theme,J.points.map(([W,H])=>[Math.round(W*1000),Math.round(H*1000)]),J.parent||""],Z=new TextEncoder().encode(JSON.stringify(Q));return"RIDE1-"+btoa(String.fromCharCode(...Z)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=/g,"")}function VJ(J,{repair:Q=!1}={}){let Z=J.trim();if(!/^RIDE1-[a-zA-Z0-9_-]{12,3000}$/.test(Z))throw Error("请输入以 RIDE1- 开头的完整地图码");let W,H,$,K,X;try{let N=Uint8Array.from(atob(Z.slice(6).replace(/-/g,"+").replace(/_/g,"/")),(G)=>G.charCodeAt(0));[W,H,$,K,X]=JSON.parse(new TextDecoder("utf8",{fatal:!0}).decode(N))}catch{throw Error("地图码不完整，请重新复制")}if(W!==1||typeof H!=="string"||!H.trim()||[...H].length>20||typeof X!=="string"||X.length>40||!yG.has($)||!Array.isArray(K)||K.length>144||K.length<5||!K.every((N)=>Array.isArray(N)&&N.length===2&&N.every((G)=>Number.isInteger(G)&&G>=0&&G<=1000)))throw Error("这份地图的版本或数据有误");let U=K.map((N)=>N.map((G)=>G/1000)),Y=MJ(U);if(Q){if(!Y.valid||Y.ok)throw Error("这张求修图不需要维修或轨道不合法");return{name:H,theme:$,points:U,parent:X,id:"help",help:!0}}if(!Y.ok)throw Error("轨道没有通过试乘，请检查地图码");return{name:H,theme:$,points:U,parent:X,id:"import-"+PG(JSON.stringify([U,H,$])),author:"地图码导入",imported:!0,desc:"从分享的地图码还原。作者身份未验证。",rides:0,stars:0,week:0,order:0}}var kJ={island:["海岛","#93d9e6","#fff2d2","#ffbe48","#a0cccd","#78a39f","#59877c","#34a4a6","#87d1bc","#437d53","#19524c","#fcf4d7"],alpine:["云海","#8ad7e1","#fff1c1","#ffba44","#a6cacc","#6cabb1","#39828a","#3c989a","#80c5af","#436f61","#185054","#f8f5de"],sunset:["落日","#ff9471","#ffe0a2","#ffeca6","#ed9672","#cf7159","#a45553","#ea8862","#ffbd83","#80505b","#432f45","#ffd293"],night:["星空","#182758","#736da0","#fff3ba","#6763a0","#484e8d","#364879","#365386","#649eb1","#244366","#132644","#9aa4d2"],forest:["青山","#8edcc9","#fff5c1","#fff5c4","#9fc695","#68a580","#448d68","#86ba8b","#b3db93","#2b7a5b","#135747","#eff6c2"],snow:["冰川","#83b9dc","#f4efe1","#fff4c3","#bcd8e7","#83b2cb","#4f809f","#6ca4b7","#cae4ea","#44778d","#1d516b","#fdf9ef"],desert:["赤岩","#76cbd9","#ffd694","#fff1bd","#eca468","#ce6d46","#ab5234","#b2764b","#f7b657","#93442b","#582f2d","#ffce92"],coast:["海风","#6dbedb","#fff3d0","#ffcf64","#98c9cf","#69aab6","#498496","#2d94ae","#61c2c7","#42796e","#185568","#ffefc9"],bloom:["晚樱","#ebabbb","#ffdab5","#ffefb3","#db939d","#b97b8b","#8b627c","#a77989","#f2abb0","#704c6f","#413354","#f9d7ca"]};function R8(J){let[Q,Z,W,H,$,K,X,U,Y,N,G,E]=kJ[J];return{label:Q,sky:Z,haze:W,sun:H,far:$,mid:K,near:X,water:U,shore:Y,green:N,ink:G,snow:E}}function gG(J){let Q=[J[0]];for(let Z=0;Z<J.length-1;Z++){let W=J[Z-1]||J[Z],H=J[Z],$=J[Z+1],K=J[Z+2]||$,X=Math.ceil(Math.hypot($[0]-H[0],$[1]-H[1])/2)+2;for(let U=1;U<=X;U++){let Y=U/X,N=Y*Y,G=N*Y;Q.push([0,1].map((E)=>H[E]*(2*G-3*N+1)+$[E]*(-2*G+3*N)+0.435*(($[E]-W[E])*(G-2*N+Y)+(K[E]-H[E])*(G-N))))}}return Q}function pG(J,Q=1.75){let Z=[J[0]],W=0;for(let H=1;H<J.length;H++){let $=J[H-1],K=J[H],X=Math.hypot(K[0]-$[0],K[1]-$[1]);for(let U=Q-W;U<X;U+=Q)Z.push([g6($[0],K[0],U/X),g6($[1],K[1],U/X)]);W=(W+X)%Q}return Z}function J1(J,Q,Z="small",W=null){let H=J.clientWidth||J.width||900,$=J.clientHeight||J.height||420;if(H<10||$<10)return;let K=Math.max(1.25,Math.min(2.3,window.devicePixelRatio||1)),X=Z==="hero",U=X&&H/$<1.6;if(Z==="export")H=J.width,$=J.height,K=1;J.width=Math.round(H*K),J.height=Math.round($*K);let Y=J.getContext("2d"),N=380,G=N*H/$;Y.scale(J.width/G,J.height/N);let E=R8(Q.theme),q=Q.theme==="night",V=Q.theme==="coast",L=Q.theme==="desert",D=Q.theme==="forest",F=Q.theme==="snow",_=Q.theme==="sunset",B=Q.theme==="bloom",z=RJ(983+Object.keys(kJ).indexOf(Q.theme)*501),A=(S,R)=>g6(S,R,z()),T=q?"#d2e8f0":E.snow,I=(S,R,O,v,d)=>{Y.fillStyle=S,Y.fillRect(R,O,v,d)};function x(S,R,O,v,d=O){Y.fillStyle=v,Y.beginPath(),Y.ellipse(S,R,O,d,0,0,z9),Y.fill()}function C(S,R,O=1,v=!1){Y.beginPath(),Y.moveTo(...S[0]);for(let d=1;d<S.length;d++)Y.lineTo(...S[d]);if(v)Y.closePath(),Y.fillStyle=R,Y.fill();else Y.strokeStyle=R,Y.lineWidth=O,Y.stroke()}let M=(S,R)=>C(S,R,0,!0),P=(S,R,O,v,d)=>{let a=Y.createLinearGradient(S,R,O,v);return d.forEach(([y,X0])=>a.addColorStop(y,X0)),a},f=U?127:0,g=U?0.67:1,h=X&&!U?G*0.32:0,m=G-h;Y.save(),Y.translate(0,f),Y.scale(1,g),I(P(0,-5,0,245,[[0,E.sky],[1,E.haze]]),0,-220,G,700);let s=h+m*(X?0.685:q?0.68:_?0.55:V?0.275:D?0.71:0.6),J0=X?91:q?94:_?124:100,o=X?45:q?45:_?78:52;if(x(s,J0,o*1.6,E.sun+"16"),x(s,J0,o*1.25,E.sun+"1a"),x(s,J0,o,E.sun),q){for(let S=0;S<134;S++){let R=A(0,G),O=A(0,185);x(R,O,A(0.45,1.8),"#fff8dab5")}for(let S=0;S<4;S++){let R=A(0,G-80),O=A(5,110);C([[R,O+33],[R+98,O]],P(R,O+33,R+98,O,[[0,"#fff3cc"],[1,"#fff3cc00"]]),1.6)}for(let S=0;S<9;S++)x(s+A(-24,23),J0+A(-23,26),A(2,8),"#ebdba1aa")}function U0(S,R,O){Y.save(),Y.translate(S,R),Y.scale(O,O),Y.fillStyle=q?"#c6bdd534":"#fffce0e5",Y.beginPath(),Y.moveTo(-80,0),Y.quadraticCurveTo(-71,-6,-49,-6),Y.quadraticCurveTo(-42,-18,-26,-15),Y.bezierCurveTo(-13,-41,11,-44,23,-19),Y.quadraticCurveTo(36,-22,45,-9),Y.quadraticCurveTo(62,-10,73,-1),Y.closePath(),Y.fill(),I(q?"#d4b9d127":"#fff9e7cd",43,5,62,2),I(q?"#d4b9d127":"#fff9e7b0",-91,7,71,2),Y.restore()}for(let S=0;S<8;S++)U0(A(0,G),A(30,170),A(0.42,1.19));U0(h+0.42*m,71,X?0.98:0.79),U0(h+0.88*m,123,0.61);function F0(S,R,O,v,d,a=!1){let y=O*A(0.85,1.43),X0=275,Z0=[[S-y,X0],[S-y*0.64,R+O*0.65],[S-y*0.54,R+O*0.58],[S-y*0.27,R+O*0.225],[S-y*0.19,R+O*0.205],[S-y*0.055,R+O*0.028],[S,R]],k0=[[S+y*0.08,R+O*0.087],[S+y*0.12,R+O*0.089],[S+y*0.31,R+O*0.29],[S+y*0.38,R+O*0.31],[S+y*0.65,R+O*0.64],[S+y*1.05,X0]];if(L){M([[S-y,X0],[S-0.48*y,R+0.54*O],[S-0.405*y,R+O*0.48],[S-0.32*y,R+3],[S+0.055*y,R],[S+0.155*y,R+O*0.45],[S+0.23*y,R+O*0.52],[S+0.26*y,R+O*0.62],[S+y*0.83,X0]],v),M([[S,R],[S+0.055*y,R],[S+0.155*y,R+0.45*O],[S+0.24*y,R+0.57*O],[S+0.83*y,X0],[S+0.36*y,X0],[S-0.018*y,R+0.6*O]],d);for(let v0=0;v0<9;v0++)I(d+"66",S+A(-0.31,0.036)*y,R+A(0.04,0.3)*O,A(2,6),A(0.14,0.29)*O);return}if(D||V||_||B){Y.fillStyle=v,Y.beginPath(),Y.moveTo(S-y,X0),Y.bezierCurveTo(S-y*0.59,R+100,S-y*0.23,R-15,S+12,R+26),Y.bezierCurveTo(S+y*0.43,R+42,S+y*0.65,X0-14,S+y,X0),Y.fill();return}if(M([...Z0,...k0],v),M([[S,R],...k0,[S+0.17*y,X0],[S-0.045*y,R+O*0.43],[S+0.062*y,R+0.215*O]],d),M([[S-y*0.27,R+O*0.23],[S-y*0.24,R+O*0.44],[S-y*0.72,R+O*0.85]],d+"72"),a)M([...Z0.slice(3),...k0.slice(0,3),[S+y*0.14,R+O*0.196],[S+y*0.17,R+O*0.31],[S+y*0.041,R+O*0.157],[S-y*0.06,R+0.34*O],[S-y*0.045,R+0.175*O],[S-y*0.185,R+0.29*O],[S-y*0.15,R+0.19*O]],E.snow),M([[S,R],[S+0.08*y,R+0.087*O],[S+0.12*y,R+0.089*O],[S+0.31*y,R+0.29*O],[S+0.14*y,R+0.196*O],[S+0.17*y,R+0.31*O],[S+0.041*y,R+0.157*O]],q?"#c3bfd9":F?"#d4e9f1":"#d6e6de")}for(let S=-1;S<10;S++){let R=A(102,185);F0(G*S/8,R,277-R,E.far,E.mid,!0)}F0(h+m*0.432,X?80:121,196,E.mid,E.near,!0),F0(h+m*0.823,X?50:77,220,E.mid,E.near,!0);for(let S=-1;S<10;S++){let R=A(150,222);F0(G*S/8+32,R,271-R,E.near,E.green,!1)}let i=V||_?212:236;I(P(0,i,0,N,[[0,E.shore],[1,E.water]]),0,i,G,N);for(let S=0;S<G*0.27;S++){let R=A(0,G),O=A(i,N),v=Math.abs(R-s)<(O-i)*0.42+22;I(v?E.sun+"c0":E.snow+"92",R,O,A(3,31),A(0.6,2.4))}function Q0(S,R,O,v){if(Y.save(),Y.translate(S,R),Y.scale(O/80,O/80),I(v,-1.9,-32,3.8,33),L){I(v,-4,-77,8,77),x(0,-75,4,v);for(let d of[-1,1]){let a=d<0?-57:-46;C([[0,a+21],[14*d,a+17],[14*d,a]],v,7)}}else if(B)x(0,-38,20,v),x(17,-34,12,v),x(-14,-35,14,v),x(-9,-46,16,E.shore),x(7,-51,14,E.shore),x(12,-38,10,E.shore);else if(M([[-19,-10],[-11,-26],[-16,-24],[-7,-44],[-11,-42],[0,-80],[11,-42],[7,-44],[16,-24],[11,-26],[19,-10]],v),M([[0,-80],[11,-42],[7,-44],[16,-24],[11,-26],[19,-10],[1,-14]],"#122f391f"),F)M([[-11,-42],[0,-80],[11,-42],[3,-50],[0,-45],[-4,-53]],E.snow);Y.restore()}function N0(S,R,O,v,d,a,y){let X0=(R-S)/95,Z0=[];for(let k0=0;k0<=95;k0++){let v0=k0/95,W0=S+X0*k0,D0=Math.max(0,Math.sin(v0*Math.PI)),A0=O-v*(0.35+0.65*v0)*D0+Math.cos(v0*10)*D0*9+A(-2,2);if(Z0.push([W0,A0]),z()<a)Q0(W0,A0+3,A(7,31)*D0+0.7,y)}M([...Z0,[R,O+1],[S,O+1]],d),I(E.snow+"a6",S,O+2,R-S,1.75)}N0(-50,h+m*0.32,i+18,40,E.green,0.8,E.green),N0(h+m*0.687,G+124,i+35,46,E.green,0.85,E.green);function K0(S,R,O){Y.save(),Y.translate(S,R),Y.scale(O,O),M([[-15,0],[16,0],[10,5],[-10,5]],E.ink),C([[1,-30],[1,1]],E.ink,1.4),M([[0,-29],[-13,-3],[0,-3]],"#fff9e4"),M([[4,-22],[13,-3],[4,-3]],"#ffca77"),I("#fff9e499",-22,7,40,1.5),Y.restore()}if(!L)K0(h+m*0.66,i+36,0.64),K0(h+m*0.345,i+11,0.37);function u(S,R,O){Y.save(),Y.translate(S,R),Y.scale(O,O),Y.fillStyle=q?"#ffca68":"#ec5333",Y.beginPath(),Y.moveTo(-5,13),Y.bezierCurveTo(-31,-11,-21,-33,0,-33),Y.bezierCurveTo(21,-33,31,-11,5,13),Y.fill();for(let v of[-1,1])Y.save(),Y.scale(v,1),Y.fillStyle="#ffefbb",Y.beginPath(),Y.moveTo(2,12),Y.bezierCurveTo(9,0,11,-24,0,-33),Y.bezierCurveTo(16,-30,18,-5,4,12),Y.fill(),C([[5,12],[3,19]],E.ink,1.1),Y.restore();I(E.ink,-4,18,8,6),I("#ffb346",-4,18,8,2),Y.restore()}if(X||D||B||L)u(h+m*0.475,42,X?0.86:0.74);for(let S=0;S<6;S++){let R=h+m*0.58+A(-41,53),O=A(24,69);Y.strokeStyle=E.ink,Y.lineWidth=A(1.3,2.3),Y.beginPath(),Y.moveTo(R-7,O-3),Y.quadraticCurveTo(R-1,O-3,R,O+1),Y.quadraticCurveTo(R+1,O-3,R+7,O-4),Y.stroke()}if(V||_){let S=h+m*0.79,R=i+7;M([[S-10,R],[S-5,R-57],[S+5,R-57],[S+10,R]],"#fff5d7");for(let O=0;O<2;O++)I("#de4c30",S-8,R-19-O*22,16,9);I(E.ink,S-9,R-61,18,5),I("#ffe68f",S-6,R-74,12,13),M([[S-11,R-73],[S,R-84],[S+11,R-73]],E.ink)}let r=(S)=>332+13*Math.sin(S*0.018)+7*Math.cos(S*0.032),t=[];for(let S=0;S<=140;S++){let R=G*S/140;t.push([R,r(R)+A(-2,2)])}M([...t,[G,390],[0,390]],E.green);for(let S=0;S<G/7;S++){let R=A(0,G);Q0(R,r(R)+A(0,12),A(12,67),S%3?E.green:E.near)}for(let S=0;S<7;S++){let R=h+m*(0.802+S*0.018),O=r(R)-4-A(0,11);I(q?"#826e76":"#fff0b9",R,O,13,9),M([[R-3,O],[R+5,O-8],[R+16,O]],q?"#d48665":"#ae472f"),I(q?"#ffd67b":E.ink,R+4,O+2,4,5)}let q0=X&&!U?G*0.276:-G*0.035,C0=X&&!U?G*0.769:G*1.07,l0=X?284:Z==="live"?Math.min(260,G*0.68):260,B6=X?320:Z==="live"?190+l0*0.46:315,w=pG(gG(Q.points.map(([S,R])=>[q0+S*C0,B6-l0*R]))),s0=q?"#142442":L||_?"#60363b":"#164450";Y.lineCap="round",Y.lineJoin="round";let h0=null;for(let S=10;S<w.length-5;S+=3){let[R,O]=w[S],v=w[S+3][0]-w[S-3][0],d=w[S+3][1]-w[S-3][1];if(v<1.4||O>r(R)-16||h0&&R<h0[0]+32)continue;if(Math.abs(d)>4&&h0&&R<h0[0]+49)continue;let a=r(R)+9,y=(a-O)*0.07;if(h0&&R-h0[0]<69){let[X0,Z0]=h0;if(a-22>Math.max(O,Z0))C([[R,O],[X0,r(X0)+5]],s0+"c9",1.8),C([[X0,Z0],[R,a]],s0+"c9",1.8)}C([[R-y,a],[R,O+3],[R+y,a]],s0,3.5),C([[R,O+4],[R,a]],s0,2.15);for(let X0=O+35;X0<a;X0+=36){let Z0=(X0-O)*0.07;C([[R-Z0,X0],[R+Z0,X0]],s0,1.7)}I(s0,R-y-4,a-4,y*2+8,6),h0=[R,O]}function b0(S){let R=w[Math.max(S-2,0)],O=w[Math.min(S+2,w.length-1)];return Math.atan2(O[1]-R[1],O[0]-R[0])}let P0=(S,R)=>S.map(([O,v],d)=>[O-Math.sin(b0(d))*R,v+Math.cos(b0(d))*R]),Q6=P0(w,6),T0=P0(w,-5);C(Q6,s0,5.5),C(Q6,q?"#ff914c":"#cd3e20",3.2);for(let S=0;S<w.length;S+=5)C([Q6[S],T0[S]],q?"#ffe895":"#9c3923",2.6);if(C(w,q?"#fc6938":"#ee4b23",5.5),C(T0,s0,6),C(T0,"#ffb43f",3.9),C(T0,"#ffe18a",1.3),q)for(let S=0;S<w.length;S+=13)x(Q6[S][0],Q6[S][1],1.85,"#ffed9a");let j0=W===null?w.findIndex(([S,R],O)=>O>10&&S>q0+C0*(q?0.252:L?0.266:0.305)&&R>93&&b0(O)>0.3):Math.floor(W*(w.length-1));if(j0<0)j0=Math.floor(w.length*0.28);let L6=X?1.04:1.07;for(let S=3;S>=0;S--){let R=j0-Math.round(S*30*L6/1.75);if(!w[R])continue;let[O,v]=w[R];Y.save(),Y.translate(O,v),Y.rotate(b0(R)),Y.translate(0,-6),Y.scale(L6,L6);for(let d of[-1,1]){let a=d*6.1,y=["#178f8d","#fbd35c","#fff6df","#ee5834"][(S+d+1)%4];if(C([[a,-17],[a+d*6,-23],[a+d*(S%2?7:11),-30]],s0,2.5),x(a+d*(S%2?7:11),-30,2.1,"#ffca84"),x(a,-14,5.3,y,8),x(a,-24,5.4,s0,5.8),x(a+2,-23,4,"#ffbc76",4.2),x(a+3.5,-24,0.85,s0),(S+d+1)%3===0)I("#db3b20",a-5,-29,12,3)}for(let d of[-8,8])x(d,-2.4,4.15,s0),x(d,-2.4,1.7,"#fcdd95");M([[-15,-16],[16,-16],[13,-4],[-12,-4]],s0),M([[-13,-15],[14,-15],[11,-6],[-10,-6]],S%2?"#ffc141":"#ed4d20"),I("#fff0bd",-14,-16,28,2),x(2,-10.6,2.9,"#fff2af"),Y.restore()}for(let S=0;S<G/16;S++){let R=A(0,G);Q0(R,380+A(4,33),A(40,90),z()>0.75?E.green:E.ink)}for(let S=0;S<10;S++)Q0(G-S*14+A(-4,4),410,Math.max(50,184-12*S+A(-22,21)),E.ink);if(!X||U)for(let S=0;S<8;S++)Q0(S*15,410,Math.max(49,140-11*S+A(-15,20)),E.ink);let V6=[];for(let S=0;S<=90;S++)V6.push([S*G/90,363+Math.cos(S*0.17)*9+A(-4,4)]);if(M([...V6,[G,410],[0,410]],E.ink),Y.restore(),X&&!U)I(P(0,0,G*0.5,0,[[0,"#fff4d8"],[0.275,"#fff4d8fa"],[0.54,"#fff4d8e8"],[0.8,"#fff4d845"],[1,"#fff4d800"]]),0,0,G,N);if(U)I(P(0,0,0,180,[[0,"#fff4d8"],[0.61,"#fff4d8f9"],[1,"#fff4d800"]]),0,0,G,N);if(Z!=="live"){let S=J.ownerDocument.createElement("canvas");S.width=160,S.height=160;let R=S.getContext("2d"),O=R.createImageData(160,160);for(let v=0;v<O.data.length;v+=4){let d=z()>0.5?0:255;O.data[v]=O.data[v+1]=O.data[v+2]=d,O.data[v+3]=A(0,X?14:18)}R.putImageData(O,0,0),Y.resetTransform(),Y.fillStyle=Y.createPattern(S,"repeat"),Y.fillRect(0,0,J.width,J.height)}}var lG={logo:'<path d="M2 20C6 20 5 3 9 4s3.5 14 9 13c6.5-1.2 2-8-1.5-5.5C12 15 18 20 22 20M3 22h18M7 12v7M11 9v10M14 16v3"/>',grid:'<path d="m2 6 6-3 8 3 6-3v15l-6 3-8-3-6 3zM8 3v15M16 6v15"/>',compass:'<circle cx="12" cy="12" r="9.4"/><path d="m16 8-2.7 5.3L8 16l2.7-5.3z"/>',flag:'<path d="M5 21V4c4-4 9 3 15 0v10c-6 3-11-4-15 0"/>',cup:'<path d="M6 4h12v4c0 11-12 11-12 0zM6 6H2v1q0 5 5 5m11-6h4v1q0 5-5 5M12 16v4m-5 1h10"/>',ticket:'<path d="M4 5h16a2 2 0 0 1 2 2v2a3 3 0 0 0 0 6v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-2a3 3 0 0 0 0-6V7a2 2 0 0 1 2-2Zm11 0v2m0 4v2m0 4v2"/>',draw:'<path d="M3 21l1.1-5.5L16.7 3a2.2 2.2 0 0 1 3.2 0L21 4.1a2.2 2.2 0 0 1 0 3.2L8.5 19.9 3 21Zm11-15 4 4M4 16l4 4"/>',star:'<path d="m12 2 3.1 6.35L22 9.4l-5 4.9 1.17 6.9L12 18l-6.17 3.2L7 14.3 2 9.4l6.9-1.05z"/>',heart:'<path d="M20.7 5.75C18.4 3.3 14 3.5 12 6.7c-2-3.2-6.4-3.4-8.7-.95-3.7 4 .6 9.35 8.7 15 8.1-5.65 12.4-11 8.7-15Z"/>',play:'<path d="M6 4.9a1.45 1.45 0 0 1 2.2-1.25l12 7.1a1.45 1.45 0 0 1 0 2.5l-12 7.1A1.45 1.45 0 0 1 6 19.1Z" fill="currentColor" stroke="none"/>',pause:'<path d="M8 4v16m8-16v16" stroke-width="5"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',down:'<path d="m5 9 7 7 7-7"/>',back:'<path d="M20 12H4m7-7-7 7 7 7"/>',advance:'<path d="M4 12h16m-7-7 7 7-7 7"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',speed:'<path d="M4 19A10 10 0 1 1 20 19H4Zm8-5 5-6M4 12h1m14 0h1M12 6V5"/><circle cx="12" cy="14" r="1.5"/>',loop:'<path d="M1 19c7 0 18-2 18-9a7 7 0 1 0-14 0c0 7 11 9 18 9"/>',camera:'<path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/>',search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 10.5 6-4m-6 7 6 4"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',check:'<path d="m4 12 5 5L20 6"/>',repeat:'<path d="M3 5v6h6M3 11a9 9 0 1 1 .8 5"/>',save:'<path d="M12 3v11m-5-5 5 5 5-5M3 15v3a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-3"/>',add:'<path d="M12 4v16M4 12h16"/>',minus:'<path d="M4 12h16"/>',person:'<circle cx="12" cy="7.5" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',mountain:'<path d="M2 20 12 3l10 17zM8 10l2.5 2 2-2 3 1"/>',sparkle:'<path d="M10 4q.5 8 8 9-7.5 1-8 9-.5-8-8-9 7.5-1 8-9ZM19 2v6m-3-3h6"/>',eye:'<path d="M2 12S6 5 12 5s10 7 10 7-4 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',edit:'<path d="M3 6h6m5 0h7M3 18h12m4 0h2M3 12h3m4 0h11"/><circle cx="12" cy="6" r="2.25"/><circle cx="8" cy="12" r="2.25"/><circle cx="17" cy="18" r="2.25"/>',import:'<path d="M8 7V4h12v16H8v-3M2 12h13m-5-5 5 5-5 5"/>',redo:'<path d="M3 10h11c9 0 9 10 0 10h-2M9 4l-6 6 6 6"/>',trash:'<path d="M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-7 4v6m4-6v6"/>'},Y0=(J,Q=19,Z=!1)=>`<svg class="ic ic-${J}" width="${Q}" height="${Q}" aria-hidden="true" viewBox="0 0 24 24" fill="${Z?"currentColor":"none"}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${lG[J]||""}</svg>`,i0=(J)=>String(J??"").replace(/[&<>"']/g,(Q)=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;","'":"&#39;"})[Q]),w9=(J)=>J.toLocaleString("zh-CN");function Q1(J,Q=26){let Z=[...J].reduce(($,K)=>$+K.codePointAt(0),0),W=["#FDC95F","#91D0BE","#FFC0A4","#9CB6E2","#EC9B7E","#BED09B","#DEB1CF","#A6D3D7"],H=["#263f3f","#995037","#483637","#d17e49","#243d51"][Z%5];return`<svg width="${Q}" height="${Q}" viewBox="0 0 40 40" aria-hidden="true" class="avatar"><circle cx="20" cy="20" r="20" fill="${W[Z%8]}"/><path d="M6 40q4-13 14-13t14 13" fill="${H}"/><ellipse cx="20" cy="20" rx="12" ry="12.2" fill="#ffe3bb"/><path d="${Z%3===0?"M7 21Q4 6 18 6Q36 4 33 23L26 13Q17 21 7 21":Z%3===1?"M7 22Q3 7 14 7Q30 1 33 19L25 15 24 18 19 14 17 17 10 16Z":"M7 22Q7 5 21 6Q33 6 33 22L28 20 26 13Q20 18 11 17L10 22Z"}" fill="${H}"/><g fill="#283435"><circle cx="15" cy="21" r="1.45"/><circle cx="25" cy="21" r="1.45"/></g><path d="M18 25q2 2 4 0" fill="none" stroke="#784132" stroke-width="1.4" stroke-linecap="round"/>${Z%2?'<path d="M9 14q0-10 11-10t12 10Z" fill="#c04930"/><path d="M7 14h25" stroke="#fff7d6" stroke-width="3" stroke-linecap="round"/>':""}</svg>`}function C$(J,Q=!1){let Z=J[0].index!==null,W=new Set(Object.keys(J[0].attributes)),H=new Set(Object.keys(J[0].morphAttributes)),$={},K={},X=J[0].morphTargetsRelative,U=new r6,Y=0;for(let N=0;N<J.length;++N){let G=J[N],E=0;if(Z!==(G.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let q in G.attributes){if(!W.has(q))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+'. All geometries must have compatible attributes; make sure "'+q+'" attribute exists among all geometries, or in none of them.'),null;if($[q]===void 0)$[q]=[];$[q].push(G.attributes[q]),E++}if(E!==W.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". Make sure all geometries have the same number of attributes."),null;if(X!==G.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let q in G.morphAttributes){if(!H.has(q))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+".  .morphAttributes must be consistent throughout all geometries."),null;if(K[q]===void 0)K[q]=[];K[q].push(G.morphAttributes[q])}if(Q){let q;if(Z)q=G.index.count;else if(G.attributes.position!==void 0)q=G.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+N+". The geometry must have either an index or a position attribute"),null;U.addGroup(Y,q,N),Y+=q}}if(Z){let N=0,G=[];for(let E=0;E<J.length;++E){let q=J[E].index;for(let V=0;V<q.count;++V)G.push(q.getX(V)+N);N+=J[E].attributes.position.count}U.setIndex(G)}for(let N in $){let G=B$($[N]);if(!G)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+N+" attribute."),null;U.setAttribute(N,G)}for(let N in K){let G=K[N][0].length;if(G===0)break;U.morphAttributes=U.morphAttributes||{},U.morphAttributes[N]=[];for(let E=0;E<G;++E){let q=[];for(let L=0;L<K[N].length;++L)q.push(K[N][L][E]);let V=B$(q);if(!V)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+N+" morphAttribute."),null;U.morphAttributes[N].push(V)}}return U}function B$(J){let Q,Z,W,H=-1,$=0;for(let Y=0;Y<J.length;++Y){let N=J[Y];if(Q===void 0)Q=N.array.constructor;if(Q!==N.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(Z===void 0)Z=N.itemSize;if(Z!==N.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(W===void 0)W=N.normalized;if(W!==N.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(H===-1)H=N.gpuType;if(H!==N.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;$+=N.count*Z}let K=new Q($),X=new d6(K,Z,W),U=0;for(let Y=0;Y<J.length;++Y){let N=J[Y];if(N.isInterleavedBufferAttribute){let G=U/Z;for(let E=0,q=N.count;E<q;E++)for(let V=0;V<Z;V++){let L=N.getComponent(E,V);X.setComponent(E+G,V,L)}}else K.set(N.array,U);U+=N.count*Z}if(H!==void 0)X.gpuType=H;return X}var{sin:BJ,cos:W1,PI:_$}=Math,h7=(...J)=>new b(...J);var Z1=(J,Q=0,Z=0,W=0)=>{let H=new s7;return H.position.set(Q,Z,W),J.add(H),H};function dG(J){J.style.cursor="grab";let Q=new ZJ,Z=new h6(56,1,0.019,780),W=new pZ({canvas:J,antialias:!0,alpha:!0}),H=new UJ(16775918,11648221,1.64),$=new EJ(16773331,2.21);$.position.set(-8,14,6),Q.add(H,$);let K={el:J,scene:Q,cam:Z,gl:W,sun:$,hemi:H,render(){W.render(Q,Z)},pan:{az:0.601,el:0.484,z:1},zoom:1,yaw:0.601,pitch:0.484};function X(){let U=J.clientWidth||innerWidth,Y=J.clientHeight||innerHeight;W.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(2100000/(U*Y)))),W.setSize(U,Y,!1),Z.aspect=U/Y,Z.updateProjectionMatrix(),Object.assign(K,{w:U,h:Y})}return X(),K.resize=X,K.look=(U,Y,N,G=h7(),E=35)=>{let q=1-Math.exp(-U*10);K.yaw=g6(K.yaw,K.pan.az,q),K.pitch=g6(K.pitch,K.pan.el,q),K.zoom=g6(K.zoom,K.pan.z,q);let{w:V,h:L,yaw:D,pitch:F,zoom:_}=K;Z.position.set(BJ(D)*W1(F),BJ(F),W1(D)*W1(F)).multiplyScalar(E/_).add(G),Z.lookAt(G),Z.updateProjectionMatrix(),Z.updateMatrixWorld()},K.orbit=(U,Y=-0.235,N=1.493)=>{let G=new Map,E=null,q=0,V=(D)=>new y0(D.clientX,D.clientY),L=()=>[...G.values()][0].distanceTo([...G.values()][1]);J.onpointerdown=(D)=>{if(J.setPointerCapture(D.pointerId),G.set(D.pointerId,V(D)),E=G.size===1?V(D):null,G.size===2)q=L()},J.onpointermove=(D)=>{if(!G.has(D.pointerId))return;let F=V(D).sub(G.get(D.pointerId));if(G.set(D.pointerId,V(D)),G.size===2){let _=L();K.pan.z=K6(K.pan.z*_/Math.max(1,q),0.55,3.35),q=_}else K.pan.az-=F.x*0.008,K.pan.el=K6(K.pan.el+F.y*0.006,Y,N)},J.onpointerup=(D)=>{if(E&&E.distanceTo(V(D))<6&&U)U(D);G.delete(D.pointerId)},J.onpointercancel=(D)=>G.delete(D.pointerId),J.onwheel=(D)=>{D.preventDefault(),K.pan.z=K6(K.pan.z*Math.exp(-K6(D.deltaY,-160,160)*0.00181),0.55,3.35)}},K}var uG=new e7,mG=new G8(1,20,14);function CJ(J,Q,Z){if(!window.WebGL2RenderingContext||!J.getContext("webgl2",{antialias:!0,alpha:!0}))return cG(J,Q,Z);let W=new Map,H=(i)=>{if(i?.isMaterial)return i;if(!W.has(i))W.set(i,new E8({color:i,roughness:0.73,metalness:0.04}));return W.get(i)};function $(i,Q0,N0,K0=0,u=0,r=0){let t=new u6(Q0,H(N0));return t.position.set(K0,u,r),i.add(t),t.castShadow=t.receiveShadow=!0,t}function K(i,Q0,N0,K0,u,r,t,q0){let C0=$(i,uG,Q0,N0,K0,u);return C0.scale.set(r,t,q0),C0}function X(i,Q0,N0,K0,u,r,t=r,q0=r){let C0=$(i,mG,Q0,N0,K0,u);return C0.scale.set(r,t,q0),C0}function U(i,Q0,N0,K0,u,r,t,q0=r,C0=16){return $(i,new U8(q0,r,t,C0),Q0,N0,K0+t/2,u)}function Y(i,Q0,N0,K0,u,r=8){let t=K0.clone().sub(N0),q0=$(i,new U8(u,u,t.length(),r),Q0);return q0.position.copy(N0).lerp(K0,0.5),q0.quaternion.setFromUnitVectors(h7(0,1,0),t.normalize()),q0}function N(i){i.updateWorldMatrix(!0,!0);let Q0=i.matrixWorld.clone().invert(),N0=new Map;i.traverse((K0)=>{if(!K0.isMesh)return;let u=K0.geometry.index?K0.geometry.toNonIndexed():K0.geometry.clone();if(u.deleteAttribute("uv1"),u.applyMatrix4(new N6().multiplyMatrices(Q0,K0.matrixWorld)),!N0.has(K0.material))N0.set(K0.material,[]);N0.get(K0.material).push(u)}),i.clear();for(let[K0,u]of N0)$(i,C$(u),K0),u.forEach((r)=>r.dispose())}let G=dG(J),{scene:E,cam:q,el:V}=G,L=RJ(4202),D=(i,Q0)=>g6(i,Q0,L()),F=(i)=>i[Math.floor(D(0,i.length))],_=R8(Q.theme),B=Q.theme==="island",z=Q.theme==="desert",A=Q.theme==="snow",T=Q.theme==="night";G.pan.az=G.yaw=0.206,G.pitch=G.pan.el=0.31,G.orbit(null,0.04,1.32);let I=new u6(new G8(443,24,18),new H7({side:x6,depthWrite:!1,uniforms:{n:{value:0},upper:{value:new o0(_.sky)},lower:{value:new o0(_.haze)}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 v;uniform float n;uniform vec3 upper;uniform vec3 lower;void main(){float x=clamp(normalize(v).y*1.66+.11,0.,1.);gl_FragColor=vec4(mix(mix(lower,upper,x),mix(vec3(.33,.26,.48),vec3(.02,.04,.14),x),n),1.);}"}));if(B)I.material.uniforms.upper.value.setRGB(0.27,0.72,0.93),I.material.uniforms.lower.value.setRGB(1,0.94,0.77);E.add(I),E.fog=new o8(16115913,0.00821);let x=Z1(E);K(x,B?2662054:_.water,0,-2.33,0,530,4,530);for(let i=0;i<98;i++){let Q0=D(0,z9),N0=D(93,152);U(x,B?F([5866363,4026729,6721152]):F([_.mid,_.near,_.far]),N0*BJ(Q0),-3,N0*W1(Q0),D(12,34),D(11,39),D(0,6),8)}for(let i=0;i<490;i++){let Q0=D(-130,130),N0=D(-110,110);K(x,11859676,Q0,-0.278,N0,D(0.23,3.2),0.028,0.101)}for(let i=-3;i<=3;i++)for(let Q0=-1;Q0<=1;Q0++){let N0=i*10,K0=Q0*9;U(x,11635302,N0,-1.41,K0,8.8,1.408,8.5,9),U(x,B?F([8828226,10470472,9419848]):A?_.snow:z?_.far:_.shore,N0,-0.148,K0,8.55,0.448,8.3,9)}for(let i=0;i<200;i++){let Q0=D(-34,34),N0=D(-14,14),K0=D(1.11,3.11);U(x,9852981,Q0,0,N0,0.145,K0*0.63,0.114,6),U(x,B?F([3178064,4230731,2319965]):F([_.green,_.near,_.ink]),Q0,K0*0.245,N0,K0*0.317,K0*0.827,0,7)}for(let i=0;i<22;i++){let Q0=Z1(x,D(-84,84),D(27,53),D(-95,-24));for(let N0=-2;N0<=2;N0++)X(Q0,16776692,N0*2.53,0,0,3.76,D(1.42,3.38),2.87)}if(!B)for(let[i,Q0,N0]of[[39,26,15],[-22,31,-29]]){let K0=Z1(x,i,Q0,N0);X(K0,15354157,0,0,0,3.5,4.6,3.5);for(let u=0;u<8;u++){let r=u*_$/4,t=X(K0,u%2?16774607:16604208,1.21*W1(r),0,1.21*BJ(r),2.5,4.45,1.7);t.rotation.y=-r}K(K0,9130547,0,-6.2,0,1.65,1.2,1.65);for(let u of[-1,1])for(let r of[-1,1])Y(K0,6501674,h7(u,-3.8,r),h7(0.74*u,-5.83,0.74*r),0.045)}N(x);let C=new E8({color:16759875,emissive:15238421,emissiveIntensity:0.22}),M=new E8({color:14958100,emissive:14432528,emissiveIntensity:0.135}),P=Array.from({length:3},(i,Q0)=>{let N0=Z1(E);K(N0,Q0?16761905:15284249,0,0.373,0,1.114,0.512,1.329),K(N0,2504519,0,0.705,0.38,0.931,0.744,0.221);for(let K0 of[-1,1]){K(N0,16073754,0.558*K0,0.61,0,0.118,0.253,1.314);for(let u of[-0.433,0.436])X(N0,1649720,K0*0.474,0.082,u,0.122,0.16,0.16)}return Y(N0,15979897,h7(-0.524,0.825,-0.451),h7(0.524,0.825,-0.451),0.056),N(N0),N0}),f=Z1(E),g=Z.path.map(({point:i,dir:Q0,side:N0,up:K0})=>({p:i,u:Q0,side:N0,up:K0})),h=g.length-1;for(let i of[-1,0,1]){let Q0=g.map(({p:N0,up:K0,side:u})=>N0.clone().addScaledVector(u,0.458*i).addScaledVector(K0,i?0:-0.35));$(f,new r8(new M9(Q0),h,i?0.073:0.119,7,!1),i?C:M)}for(let i=0;i<h;i+=4){let{p:Q0,up:N0,side:K0}=g[i],u=Q0.clone().addScaledVector(K0,-0.611),r=Q0.clone().addScaledVector(K0,0.611),t=Q0.clone().addScaledVector(N0,-0.35);if(Y(f,M,u,t,0.066),Y(f,M,t,r,0.066),Y(f,M,u,r,0.04),i%28===0&&N0.y>0.58&&Q0.y>2){let q0=h7(Q0.x,0,Q0.z);Y(f,4286328,t,q0,0.143),Y(f,4286328,t,q0.clone().add(h7(0,0,-2)),0.077),K(f,15655626,Q0.x,0.279,Q0.z,0.78,0.568,0.793)}}N(f);function m(i){let{point:Q0,dir:N0,up:K0}=Z.at(i);return{p:Q0,u:N0,up:K0}}function s(i){T=i,I.material.uniforms.n.value=+T,G.hemi.intensity=T?0.45:1.64,G.sun.intensity=T?0.413:2.21,E.fog.color.set(T?3748945:B?16115913:_.haze),C.emissiveIntensity=T?2.14:0.22,M.emissiveIntensity=T?0.911:0.135}s(T);function J0(i,Q0,N0=0.045){let K0=[1,2,0][Q0],u=i.s;q.up.set(0,1,0);let r=m(u);if(E.fog.density=K0?0.00651:Math.min(0.00635,0.0044*G.w/G.h),P.forEach((t,q0)=>{let C0=m(u-q0*1.43);t.visible=(q0===0||u>q0*1.43)&&!(q0===0&&K0===1),t.position.copy(C0.p).addScaledVector(C0.up,0.119),t.up.copy(C0.up),t.lookAt(C0.p.clone().add(C0.u).addScaledVector(C0.up,0.119)),t.rotateY(_$)}),K0)q.position.copy(r.p).addScaledVector(r.up,K0===1?1.156:3.344).addScaledVector(r.u,K0===1?0.174:-7.61),q.up.copy(r.up),q.lookAt(r.p.clone().addScaledVector(r.u,2.8).addScaledVector(r.up,K0===1?0.842:1.14)),q.updateProjectionMatrix();else G.look(N0,1,1,h7(0,9,0),Math.max(53.6,78*G.h/G.w));G.render()}function o(){let i=new Set;E.traverse((Q0)=>{if(Q0.isMesh)i.add(Q0.geometry),i.add(Q0.material)}),i.forEach((Q0)=>Q0.dispose()),E.clear(),W.clear(),G.gl.dispose(),G.gl.forceContextLoss()}function U0(){G.gl.setPixelRatio(1);let i=G.w/G.h;G.gl.setSize(Math.min(432,Math.round(560*i)),Math.min(560,Math.round(432/i)),!1)}function F0(){G.pan.az=G.yaw=0.206,G.pitch=G.pan.el=0.31,G.pan.z=G.zoom=1}return{draw:J0,close:o,resize:G.resize,three:!0,photoSize:U0,setNight:s,reset:F0}}function cG(J,Q,Z){let W=-1;return{three:!1,draw(H){if(Math.abs(H.s-W)>0.4||W<0)J1(J,Q,"live",H.s/Z.length),W=H.s},resize(){W=-1},setNight(){},reset(){},close(){}}}var _J=null,uZ=null,zJ=()=>_J?.name||"";function mZ(J){_J=J}async function cZ(J,Q="GET",Z){if(location.protocol==="file:")throw Error("离线文件不连接社区");let W=new AbortController,H=setTimeout(()=>W.abort(),7000);try{let $=await fetch("/api/ride/"+J,{method:Q,signal:W.signal,credentials:"same-origin",cache:"no-store",...Z!==void 0?{body:JSON.stringify(Z),headers:{"Content-Type":"application/json"}}:{}}),K=await $.json().catch(()=>null);if(!$.ok||!K)throw Object.assign(Error(K?.error||"地图社区没有响应"),{status:$.status});return K}catch($){if(!$.status)throw Error("网络暂时不可用，仍可本机游玩");throw $}finally{clearTimeout(H)}}async function nG(){if(_J)return;uZ??=cZ("session","POST",{}).then((J)=>mZ(J.player)).finally(()=>uZ=null),await uZ}var H1=(J)=>cZ(J);async function T9(J,Q={},Z="POST"){await nG();try{return await cZ(J,Z,Z==="POST"?Q:void 0)}catch(W){if(W.status===401)_J=null;throw W}}var A9;function S9(J=520,Q=0.152,Z=0.045,W="sine"){if(!window.AudioContext)return;if(A9??=new AudioContext,A9.state==="suspended")A9.resume().catch(()=>{});let H=A9.createOscillator(),$=A9.createGain(),K=A9.currentTime;H.type=W,H.frequency.value=J,$.gain.value=Z,$.gain.exponentialRampToValueAtTime(0.0001,K+Q),H.connect($).connect(A9.destination),H.start(),H.stop(K+Q+0.006)}var W6={sound:!1,slow:!1,night:!1};function z$({runFor:J,onRide:Q,onDraft:Z,onEditor:W,getDraft:H,notify:$}){let K=(f)=>document.getElementById(f),X=K("sketch"),U=X.getContext("2d"),Y=I9[0],N=2,G=!1,E=null,q=null,V=0,L=0,D=0,F=0,_=[...K("readout").querySelectorAll("b")];function B(f,g,h){let m=[Math.round(Math.abs(f)*3.6),g.toFixed(1),Math.floor(h*100)+"%"];_.forEach((s,J0)=>{s.textContent=m[J0]})}function z(){U.clearRect(0,0,1040,426),U.lineWidth=2,U.strokeStyle="#17655d20",U.beginPath();for(let h=1;h<21;h++)U.moveTo(h*52,0),U.lineTo(h*52,426);for(let h=1;h<9;h++)U.moveTo(0,h*52),U.lineTo(1040,h*52);U.stroke();let f=(E?.points||Y.points).map(([h,m])=>[21+h*998,402-m*373]);U.beginPath(),U.strokeStyle="#ea4621",U.lineJoin=U.lineCap="round",U.lineWidth=G?6:9,f.forEach(([h,m],s)=>s?U.lineTo(h,m):U.moveTo(h,m)),U.stroke();function g(h,m){U.beginPath(),U.fillStyle=m,U.arc(...h,13,0,Math.PI*2),U.fill()}if(f.length)g(f[0],"#154f56"),g(f.at(-1),"#ec4a27")}function A(){K("classic").classList.toggle("editing",G),K("classic").classList.toggle("night",W6.night),K("islandSketch").textContent=G?"完成绘制":"画轨道",K("islandView").textContent=["第一人称","追随","全景"][N],K("islandSlow").setAttribute("aria-pressed",W6.slow),K("islandNight").setAttribute("aria-pressed",W6.night),K("islandSound").setAttribute("aria-pressed",W6.sound),K("islandMore").textContent=Y.id==="draft"?"精调轨道":"地图详情",K("islandRestore").hidden=!H()||Y.id==="draft"||G,K("hint").textContent=G?"在方格内一笔画出轨道 · 可画回环，绿点为起点":Y.id==="draft"?"试乘到站就能发布 · 拖动场景环视":"拖动背景环视 · 也可以去地图广场坐别人的车",z()}function T(f){if(V=0,!q||K("classic").hidden||document.body.classList.contains("inride"))return;if(q.draw(J(Y).frame(D),N,L?K6((f-L)/1000,0.01,0.12):0.08),L=f,f<F)V=requestAnimationFrame(T)}function I(){if(F=performance.now()+470,!V)V=requestAnimationFrame(T)}function x(){if(cancelAnimationFrame(V),V=0,q)q.close(),q=null}function C(){if(!q){let h=document.createElement("canvas");h.className="islandScene",K("studio").querySelector(".islandScene")?.remove(),K("studio").prepend(h);try{q=CJ(h,Y,J(Y));for(let m of["pointerdown","pointermove","wheel","pointerup"])h.addEventListener(m,(s)=>{if(m!=="pointermove"||s.buttons||s.pointerType==="touch")I()})}catch(m){console.error("Island render unavailable",m.name),h.remove(),$("3D 暂不可用，可前往地图广场")}}if(q)q.setNight(W6.night),K("islandView").hidden=K("islandNight").hidden=!q.three,q.resize(),I();let f=J(Y),g=f.frame(D);B(0,g.h,g.s/f.length),A()}function M(f){x(),Y=f,D=0,N=2,C()}function P(f){let g=X.getBoundingClientRect();return[K6(((f.clientX-g.left)/g.width*1040-21)/998),K6((402-(f.clientY-g.top)/g.height*426)/373)]}return X.onpointerdown=(f)=>{if(f.button!==0||E)return;if(!G){G=!0,A();return}X.setPointerCapture(f.pointerId),E={id:f.pointerId,points:[P(f)]},z()},X.onpointermove=(f)=>{if(!E||E.id!==f.pointerId)return;let g=P(f),h=E.points.at(-1);if(Math.hypot(g[0]-h[0],g[1]-h[1])>0.012&&E.points.length<1400)E.points.push(g),z()},X.onpointercancel=()=>{E=null,z()},X.onpointerup=(f)=>{if(!E||f.pointerId!==E.id)return;let g=E.points;if(E=null,g.length<5){$("线条太短，已保留上一张图"),z();return}let m={id:"draft",theme:"island",name:"",author:"你",points:P9(g.length<=144?g:Array.from({length:144},(J0,o)=>g[Math.round(o/143*(g.length-1))]))};if(J(m).length>260){$("轨道超过 260 米，请减少几处弯折"),z();return}Z(m),M(m)},K("islandSketch").onclick=()=>{G=!G,E=null,A()},K("islandStart").onclick=()=>{if(E)return;if(G=!1,A(),W6.sound)S9();Q(Y)},K("islandMore").onclick=()=>W(Y),K("islandRestore").onclick=()=>{let f=H();if(f)G=!0,M(f)},K("islandView").onclick=()=>{N=(N+1)%3,A(),I()},K("islandSlow").onclick=()=>{W6.slow=!W6.slow,A()},K("islandNight").onclick=()=>{W6.night=!W6.night,q?.setNight(W6.night),A(),I()},K("islandSound").onclick=()=>{if(W6.sound=!W6.sound,W6.sound)S9();A()},K("restart").onclick=()=>{E=null,G=!1,W6.night=W6.slow=!1,M(I9[0]),$("已恢复预设轨道")},window.addEventListener("resize",()=>{if(q)q.resize(),I()}),{show:C,leave:x,stats:B,arrive(f,g){if(f.id===Y.id)D=g.duration,N=2,C(),K("msg").textContent=g.ok?"抵达终点":"动能不足，开始倒滑"},clear(){if(Y.id==="draft")x(),Y=I9[0],D=0,G=!1}}}var E0=(J)=>document.querySelector(J),y$=(J)=>[...document.querySelectorAll(J)],_7=E0("#app"),AJ=E0("#nav"),SJ=E0("#foot"),k6=E0("#modal"),IJ=E0("#riding"),A6=location.protocol==="file:",P$=location.hostname==="127.0.0.1"&&document.documentElement.hasAttribute("data-local"),sG=document.documentElement.dataset.start||"";if(A6)document.documentElement.dataset.start="";var oG=A6?`<!doctype html>
`+document.documentElement.outerHTML:null,h$="silentstar.ride.v2",b$={favorites:[],pending:{},imports:[],tickets:[],photos:{},repairs:{},draft:null},$9=new Map(I9.map((J)=>[J.id,{...J}])),B7="loading",K1=null,$1=null,f9=0,t6=new Map,PJ=new Set,wJ=!0,V0=b$;try{V0={...b$,...JSON.parse(localStorage.getItem(h$)||"{}")}}catch{wJ=!1}var nZ;function J6(J){if(clearTimeout(nZ),k6.open){let Q=k6.querySelector(".dialogNotice");if(!Q)Q=document.createElement("span"),Q.setAttribute("role","status"),Q.className="dialogNotice",k6.append(Q);Q.textContent=J,nZ=setTimeout(()=>Q.remove(),3000);return}E0("#note").textContent=J,E0("#note").classList.add("show"),nZ=setTimeout(()=>E0("#note").classList.remove("show"),2700)}function m6(){try{localStorage.setItem(h$,JSON.stringify(V0)),wJ=!0}catch{wJ=!1,J6("无法写入本机存档，此次修改只在当前页面有效")}}var q6="home",N7="popular",y9="",g7="all",W9=0,b7="stars",H9="week",TJ="sky",V8=null,X6=null,p0=null,z8=null,D7=null,e6=null,B8=J9(),M8=new Map;function z7(J){let Q=JSON.stringify(J.points);if(!M8.has(Q)){if(M8.size>30)M8.delete(M8.keys().next().value);M8.set(Q,MJ(J.points))}return M8.get(Q)}var sZ=new WeakMap;function Q9(J){if(!sZ.has(J)){let{peak:Q,loops:Z,duration:W,photo:H}=z7(J);sZ.set(J,{peak:Q,loops:Z,duration:W,photo:H})}return sZ.get(J)}var jJ=()=>[...$9.values(),...V0.imports],tZ=()=>[...$9.values()].filter((J)=>!J.private),f6=(J)=>J==="help"?V8:$9.get(J)||V0.imports.find((Q)=>Q.id===J),L8=(J)=>V0.favorites.includes(J.id),Y1=(J)=>J.stars,oZ=(J)=>J.week,x$=(J)=>J.rides,I$=(J)=>!A6&&!!J&&!J.imported&&!J.repair&&J.id!=="draft";function U1(J){$9.set(J.id,J);let Q=V0.pending[J.id]??J.liked;if(Q&&!V0.favorites.includes(J.id))V0.favorites.unshift(J.id);else if(!Q)V0.favorites=V0.favorites.filter((Z)=>Z!==J.id)}function h9(J=!1){if(A6){B7="offline",C8();return}if($1)return $1;let Q=f9;return $1=H1("catalog"+(J&&K1?"?before="+encodeURIComponent(K1):"")).then((Z)=>{if(B7="online",Z.player)mZ(Z.player);if(Q!==f9){setTimeout(()=>h9(),0);return}K1=Z.more;let W=new Set(Z.tracks.map((H)=>H.id));if(!J){for(let[H,$]of $9)if(!$.official&&!W.has(H)&&(!K1||$.mine||$.liked)&&!(k6.open&&z8?.id===H)&&!V0.pending[H])$9.delete(H)}for(let H of Z.tracks)U1(H);if(q6==="home"&&!X6){let H=f6(b9[W9]),$=E0(".heroBtns .fav");if($)$.outerHTML=P8(H)}if(m6(),!X6&&["home","mine","board"].includes(q6))if(q6==="home")v9(),C8();else T6();for(let H of Object.keys(V0.pending))if(f6(H)&&!PJ.has(H))JW(f6(H),!0)}).catch(()=>{B7="offline",C8()}).finally(()=>{$1=null}),$1}function C8(){let J=E0("#network");if(J)J.textContent=B7==="online"?"刷新地图":B7==="offline"?"离线 · 重试":"正在连接",J.classList.toggle("offline",B7==="offline");let Q=E0("#playerTag");if(Q)Q.textContent=B7==="offline"?"社区暂不可用 · 可本机试乘":zJ()||"匿名游玩 · 无需注册"}var z0=(J,Q,Z="",W="")=>`<button type="button" class="${Z}" data-a="${J}" ${W}>${Q}</button>`,eZ=(J)=>`data-id="${J.id}"`,D6=(J,Q,Z,W="",H="")=>z0(J,Z,W,eZ(Q)+" "+H),K7=(J)=>`aria-label="${i0(J)}" title="${i0(J)}"`,c6=()=>z0("close",Y0("x",21),"circle close",K7("关闭")),g9=(J,Q="small")=>`<canvas class="art" data-art="${J.id}" data-kind="${Q}" aria-label="${i0(J.name)}的轨道插画" role="img"></canvas>`,vJ=(J,Q,Z)=>Q.map(([W,H])=>z0(J,H,Z===W?"sel":"",`data-val="${W}" aria-pressed="${Z===W}"`)).join(""),k8=(J,Q,Z,W,H="ticket")=>`<section class="empty"><div>${Y0(H,32)}</div><h3>${J}</h3><p>${Q}</p>${Z?z0(Z,W,"btn primary"):""}</section>`;function P8(J,Q=!1){return D6("fav",J,Y0("star",Q?20:19,L8(J))+(Q?"":`<span>${L8(J)?"已收藏":"收藏"}</span>`),`${Q?"circle favbtn":"btn light"} fav ${L8(J)?"on":""}`,`aria-pressed="${L8(J)}" ${K7((L8(J)?"取消收藏":"收藏")+"《"+J.name+"》")}`)}var g$=(J)=>D6("share",J,Y0("share",18)+"分享","btn light");function p$(J){let Q=Q9(J);return Q.loops>0?Q.loops===1?"单回环":Q.loops+" 个回环":Q.peak>=70?"大落差":"轻松游"}function G1(J=document){for(let Q of J.querySelectorAll("[data-art]")){let Z=f6(Q.dataset.art)||[z8,D7?.m,p0?.map,e6].find((W)=>W&&W.id===Q.dataset.art);if(Z)J1(Q,Z,Q.dataset.kind)}}function n6(J,Q=""){if(E0("#note").classList.remove("show"),!k6.open)k6.showModal(),document.body.classList.add("lock");k6.className=Q,k6.innerHTML=J,k6.scrollTop=0,G1(k6);let Z=k6.querySelector("[autofocus],.primary,button");if(Z)Z.focus({preventScroll:!0})}function C7(){if(k6.open)k6.close();k6.innerHTML="",document.body.classList.remove("lock")}function q7(J,Q={}){if(X6)return;if(q6==="classic"&&J!=="classic")p9.leave();if(E0("#note").classList.remove("show"),C7(),q6=J,J==="board")H9=Q.board||"week",TJ=Q.id||"sky";if(J==="mine")b7=Q.tab||"stars";if(J==="repair"&&(!e6||J9()!==B8||Q.reset))B8=J9(),e6=F8(k7,B8);if(J==="home"&&!Q.keep)y9="",g7="all",N7="popular";let Z=new URL(location.href);if(Z.hash="",J==="classic")Z.searchParams.delete("view");else Z.searchParams.set("view",J==="home"?"discover":J);if(!A6)history.replaceState(null,"",Z);if(T6(),window.scrollTo({top:0,behavior:"instant"}),["home","mine","board"].includes(J))h9()}function iG(){let J=[["home","compass","地图广场"],["repair","flag","每日修轨"],["board","cup","排行榜"],["mine","ticket","我的票夹"]],Q=J.find((Z)=>Z[0]===q6)?.[2]||"画轨道";document.title=`${Q} · 手绘过山车`,AJ.innerHTML=`<div class="wrap navbox">
 ${z0("classic",`<span class="brandIcon">${Y0("logo",30)}</span><span>手绘过山车<small>返回海岛</small></span>`,"brand",K7("返回海岛"))}
 <nav aria-label="主导航">${J.map(([Z,W,H])=>z0(Z,Y0(W,19)+H,Z===q6?"current":"",Z===q6?'aria-current="page"':"")).join("")}</nav>
 <div class="navActions">${z0("import",Y0("import",19)+"<span>导入地图码</span>","import-btn",K7("导入地图码"))}
 ${z0("new",Y0("draw",18)+"画轨道","btn primary new")}</div></div>`,SJ.innerHTML=`<div class="wrap foot"><span>${Y0("logo",21)} 手绘过山车 <i> / </i> <b>轨道乐园</b></span><span id="playerTag">${i0(zJ())||"匿名游玩 · 无需注册"}</span>${z0("info","玩法说明 "+Y0("right",14),"link")}</div>`,_7.className="wrap "+q6}function T6(){let J=q6==="classic";if(E0("#classic").hidden=!J,AJ.hidden=_7.hidden=SJ.hidden=J,document.body.classList.toggle("island",J),J){p9.show(),document.title="手绘过山车 · Silent Star";return}if(iG(),C8(),q6==="home")rG();else if(q6==="board")KE();else if(q6==="repair")GE();else if(q6==="mine")XE();else if(q6==="studio")EE();G1(_7)}var b9=["sky","amber","star"];function l$(){let J=f6(b9[W9]),Q=z7(J);return`<section id="feature" class="hero">
  ${g9(J,"hero")}
  <div class="heroCopy">
   <div class="kicker"><span class="recommend">${Y0("sparkle",16)} 编辑精选</span><span class="dotted"></span> <span class="serial">NO. 0${W9+1}</span></div>
   <h1>${i0(J.name)}</h1>
   <div class="credit">${Q1(J.author,25)} <strong>${i0(J.author)}</strong><span>绘制</span><i></i>${p$(J)}</div>
   <div class="meta"><span>${Y0("speed",17)} ${Q.peak} km/h</span><span>${Y0("clock",17)} ${Q.duration.toFixed(1)} 秒</span><span>${Y0("mountain",18)} ${Q.top.toFixed(1)} m</span></div>
   <div class="row heroBtns">${D6("ride",J,Y0("play",21)+"开始乘坐","btn primary big")}${P8(J)}${D6("detail",J,"详情 "+Y0("right",14),"link detailLink")}</div>
  </div>
  <div class="pager">${z0("prev",Y0("left",17),"circle",K7("上一张精选地图"))}<span>${b9.map((Z,W)=>z0("pick","",W===W9?"chosen":"",`data-val="${W}" ${K7("精选地图 "+(W+1))}`)).join("")}</span>${z0("next",Y0("right",17),"circle",K7("下一张精选地图"))}</div>
 </section>`}function aG(J){let Q=Q9(J);return`<article class="mapCard">
  ${D6("detail",J,`<div class="cover">${g9(J)}<span class="chip">${Y0(Q.loops?"loop":Q.peak>=70?"speed":"sun",15)} ${p$(J)}</span><span class="duration">${Q.duration.toFixed(1)} s</span></div>
  <div class="mapCopy"><div class="mapTitle"><h3>${i0(J.name)}</h3>${J.private?"<small>仅链接</small>":J.parent?"<small>改画</small>":""}</div>
  <div class="byline">${Q1(J.author,22)}<span>${i0(J.author)}</span>
   <div><span title="乘坐次数">${Y0("play",15)}${w9(x$(J))}</span> <span title="收藏人数">${Y0("star",15)}<em data-stars="${J.id}">${w9(Y1(J))}</em></span></div></div></div>`,"cardOpen",K7("查看地图 "+J.name))}
  ${P8(J,!0)}
 </article>`}function d$(J,Q="没找到匹配的地图",Z="试试其他地图名或作者昵称。",W="reset",H="查看全部"){return J.length?`<div class="cards">${J.map(aG).join("")}</div>`:k8(Q,Z,W,H,"compass")}function v9(J=!0){let Q=tZ().filter((Z)=>[Z.name,Z.author,Z.parent||""].join(" ").toLowerCase().includes(y9.trim().toLowerCase())&&(g7==="all"||(g7==="loop"?Q9(Z).loops:g7==="gentle"?Q9(Z).peak<70&&!Q9(Z).loops:Q9(Z).peak>=70&&!Q9(Z).loops)));if(N7==="latest")Q.sort((Z,W)=>W.order-Z.order);if(N7==="popular")Q.sort((Z,W)=>oZ(W)-oZ(Z)||Number(Z.official)-Number(W.official)||(Z.official?0:W.order-Z.order));if(N7==="saved")Q.sort((Z,W)=>Y1(W)-Y1(Z)||W.order-Z.order);if(!y9&&g7==="all"&&N7==="popular")Q.sort((Z,W)=>Number(Z.id===b9[W9])-Number(W.id===b9[W9]));if(E0("#gallery").innerHTML=d$(Q)+(K1?z0("more","加载更多地图","btn outline loadmore"):""),J)G1(E0("#gallery"))}function rG(){_7.innerHTML=l$()+`<div class="shelf">
 <h2>大家画的轨道<button id="network" data-a="refresh" class="demo">刷新地图</button></h2>
 <div id="sort" class="tabs texttabs">${vJ("sort",[["popular","本周热门"],["latest","最新发布"],["saved","收藏最多"]],N7)}</div>
 <div class="filters"><label class="search">${Y0("search",17)}<input type="search" id="query" placeholder="搜索地图或作者" aria-label="搜索地图或作者" value="${i0(y9)}"></label>
 <label class="select">${Y0("edit",16)}<select id="tag" aria-label="轨道类型">${[["all","全部类型"],["loop","有回环"],["fast","大落差"],["gentle","轻松游"]].map(([J,Q])=>`<option ${J===g7?"selected":""} value="${J}">${Q}</option>`).join("")}</select>${Y0("down",14)}</label></div>
 </div><div id="gallery"></div>`,v9(!1),C8(),E0("#query").oninput=(J)=>{y9=J.target.value,v9()},E0("#tag").onchange=(J)=>{g7=J.target.value,v9()}}async function JW(J,Q=!1){if(PJ.has(J.id))return;PJ.add(J.id);let Z=V0.pending[J.id];try{let W=await T9("favorites/"+J.id,{},Z?"PUT":"DELETE");if(V0.pending[J.id]===Z)delete V0.pending[J.id];f9++,U1(W.track),B7="online";for(let H of y$(`[data-stars="${J.id}"]`))H.textContent=w9(Y1(W.track));if(q6==="board"&&H9==="week")T6();if(!Q)J6(Z?"已放进「我的票夹 · 收藏」":"已取消收藏")}catch(W){if(W.status===404)delete V0.pending[J.id],$9.delete(J.id),V0.favorites=V0.favorites.filter((H)=>H!==J.id);if(!Q)J6(W.status===404?W.message:"已保留本机选择，联网后重试")}finally{if(m6(),PJ.delete(J.id),C8(),V0.pending[J.id]!==void 0&&V0.pending[J.id]!==Z)JW(J,!0)}}function tG(J){let Q=L8(J);if(V0.favorites=Q?V0.favorites.filter((Z)=>Z!==J.id):[J.id,...V0.favorites],I$(J))V0.pending[J.id]=!Q;m6();for(let Z of y$(`.fav[data-id="${J.id}"]`))Z.outerHTML=P8(J,Z.classList.contains("favbtn"));if(q6==="mine"&&b7==="stars"||q6==="board"&&H9==="week")T6();if(I$(J))JW(J);else J6(Q?"已取消收藏":"已收藏在本机")}function u$(){n6(`<div class="pad">${c6()}<div class="over">DRAW YOUR RIDE · 玩法说明</div><h2>挑一张图，坐进画里</h2><div class="instructions">
 <p><b>自由乘坐</b>　试试切换第一人称、追随和全景。支持慢动作，抵达终点就能获得一张车票。</p>
 <p><b>抓拍挑战</b>　在地图详情选择挑战。指示点经过圆心时，点击快门或按空格键，一程共三次机会。</p>
 <p><b>每日修轨</b>　只改第二个坡，尽量保留它的高度。试着用比昨天更少的次数找到极限。</p>
 <p><b>画轨道</b>　从左到右画一笔，先高后低容易成功。也能从其他地图点「改画」，试乘通过后发布。</p>
 <p><b>游戏存档</b>　开始乘坐、收藏或发布时，服务器会为此浏览器分配匿名昵称和存档 Cookie。公开的作品和挑战成绩会显示昵称。草稿、照片和车票只存在本机，清除浏览器数据可能失去存档与作品管理权限。</p></div>${z0("close","知道了","btn primary full")}</div>`,"narrow")}function p7(J,Q="free"){z8=J;let Z=z7(J),W=Q==="photo"&&Z.photo,H=t6.get("photo/"+J.id)?.rows[0];n6(`<div class="detailCover">${g9(J)}${c6()}</div><div class="pad detailPad">
 <div class="detailTitle"><h2>${i0(J.name)}</h2><div class="row">${P8(J)}${g$(J)}</div></div>
 <div class="credit">${Q1(J.author,25)}<b>${i0(J.author)}</b> <i></i> ${w9(x$(J))} 次乘坐 <i></i> <span data-stars="${J.id}">${w9(Y1(J))}</span> 人收藏</div>
 <p class="description">${i0(J.desc)}${J.private?"仅链接地图 · 不在广场展示。":""}${J.mine&&!J.private?"已有 "+J.remixes+" 个公开改画":""}${J.parent?` <span>改画自《${i0(J.parent)}》</span>`:""}</p>
 <div class="stats">${fJ([["最高时速",Z.peak,"km/h"],["最高点",Z.top.toFixed(1),"m"],["全程用时",Z.duration.toFixed(1),"秒"],["回环",Z.loops,"个"]])}</div>
 <div class="two modes">
 ${D6("free",J,`${Y0("play")}<span><b>自由乘坐</b><small>切视角、慢放看风景</small></span>`,W?"":"sel",`aria-pressed="${!W}"`)}
 ${D6("photo",J,`${Y0("camera")}<span><b>抓拍挑战</b><small>${Z.photo?"三个瞬间，满分 3000":"全程不足 6.5 秒"}</small></span>`,W?"sel":"",Z.photo?`aria-pressed="${W}"`:"disabled")}
 </div>
 ${W?`<div class="helper">圆点进入取景圈后点快门，越靠中心分越高。${H?`<br>当前最高 ${H.value} 分 · ${i0(H.name)}`:""} ${J.imported||A6?"本机副本仅记录个人最佳。":D6("mapBoard",J,"查看本图榜单","link")}</div>`:""}
 <div class="row stretch">${J.private?"":D6("edit",J,Y0("draw",17)+"改画一版","btn outline")}${D6(W?"shoot":"ride",J,Y0(W?"camera":"play",19)+(W?"开始抓拍":"开始乘坐"),"btn primary big grow")}</div>
 ${J.mine||J.imported?D6("remove",J,Y0("trash",15)+(J.mine?"收回我的地图":"移除导入地图"),"dangerlink"):J.official?"":D6("report",J,"举报此图","dangerlink")}
 </div>`,"detail")}function fJ(J){return J.map(([Q,Z,W])=>`<div><span>${Q}</span><b>${Z}<small> ${W||""}</small></b></div>`).join("")}function eG(J){let Q=new URL(location.href);return Q.search="",Q.hash="",Q.hash=J.imported?"code="+y7(J):"map="+J.id,Q.href}var iZ=null;function m$(J,Q=!1){if(!P$&&!A6)return"";return iZ={map:J,repair:Q},`<p class="description">${P$?"本机地址只在这台电脑有效。":""}发给其他设备时，下载可玩的 HTML 副本。副本可以再次转发，不含其他存档。</p>${z0("downloadRoute",Y0("save")+"下载可玩网页","btn primary full")}`}async function JE(J){if(!iZ)return;let{map:Q,repair:Z}=iZ,W=y7(Q);if(!/^RIDE1-[A-Za-z0-9_-]{12,3000}$/.test(W)){J6("轨道数据无效");return}J.disabled=!0;try{let H=oG||await fetch("/ride-local-shell").then((X)=>X.text());if(!H.includes('data-start=""'))throw Error();let $=H.replace('data-start=""','data-start="'+(Z?"help=":"code=")+W+'"'),K=document.createElement("a");K.href=URL.createObjectURL(new Blob([$],{type:"text/html;charset=utf-8"})),K.download="过山车-"+(Z?"求修-":"")+Q.name.replace(/[^\p{L}\p{N}_-]/gu,"_")+".html",K.click(),setTimeout(()=>URL.revokeObjectURL(K.href),1e4)}catch{J6("无法生成副本，请重新打开本地游戏再试")}finally{J.disabled=!1}}function QE(J){z8=J,n6(`<div class="pad">${c6()}<div class="over">MAP PASS · 地图分享</div><h2>把这趟车送给朋友</h2>
 <div class="smallart">${g9(J)}</div><h3>${i0(J.name)}</h3>
 <p class="description">${A6?"仅在本地保存，未连接社区。":J.private?"仅链接地图不会出现在广场，拿到链接的人都可以乘坐或转发。":J.imported?"这是独立副本，好友打开链接就能乘坐。":"朋友打开链接，点一次就能坐到这条轨道。"}</p>
 ${m$(J)}
 <div class="copyrow" ${A6?"hidden":""}><input readonly id="linkbox"  aria-label="地图链接" type="text" value="${i0(eG(J))}">${z0("copyLink",Y0("copy",17)+"复制链接","btn primary")}</div>
 <p class="description">也可以单独分享地图码。地图码包含这条轨道的副本，原作收回后仍然可用。</p>
 <textarea readonly aria-label="地图码" id="codebox" spellcheck="false">${y7(J)}</textarea>
 <div class="row stretch">${D6("detail",J,"返回地图","btn outline")}${z0("copy",Y0("copy")+"复制地图码","btn dark grow")}</div></div>`,"narrow")}function ZE(J){n6(`<div class="pad">${c6()}<h2>举报地图</h2><p class="description">《${i0(J.name)}》将提交给站主审核，举报人不会公开。</p><div class="reasons">
 ${[["title","名称不当"],["drawing","图形不当"],["copy","冒用原作"],["other","其他问题"]].map(([Q,Z])=>D6("sendReport",J,Z,"btn outline",`data-val="${Q}"`)).join("")}</div></div>`,"narrow")}async function WE(J,Q){try{await T9("tracks/"+J.id+"/report",{reason:Q}),C7(),J6("已提交给站主审核")}catch(Z){J6(Z.message)}}function HE(){n6(`<div class="pad">${c6()}<div class="over">MAP PASS · 地图码</div><h2>导入朋友的轨道</h2>
 <p class="description">粘贴 RIDE1- 开头的完整地图码。通过试乘检查后，地图会存进本机票夹。</p>
 <textarea autofocus aria-label="粘贴地图码" id="codebox" maxlength="3020" spellcheck="false" placeholder="RIDE1-…"></textarea>
 <p id="codeError" class="error" role="alert"></p>
 ${z0("restore",Y0("import")+"导入地图","btn primary full")}</div>`,"narrow")}function $E(){try{let J=VJ(E0("#codebox").value),Q=jJ().find((Z)=>y7(Z)===y7(J));if(Q)J=Q;else V0.imports.unshift(J),m6();if(q7("mine",{tab:Q?J.mine?"maps":J.imported?"imports":"recent":"imports"}),Q&&!J.mine&&!J.imported)q7("home");p7(J),J6(Q?"已为你打开现有地图":"已导入到我的票夹")}catch(J){E0("#codeError").textContent=J.message}}async function w$(J=!1){let Q=E0(J?"#linkbox":"#codebox");try{await navigator.clipboard.writeText(Q.value),J6(J?"地图链接已复制":"地图码已复制")}catch{Q.focus(),Q.select();let Z=!1;try{Z=document.execCommand("copy")}catch{}J6(Z?"已复制":"已选中，请手动复制")}}var T$={};async function c$(J,Q=!1){let[Z,W]=J.split("/"),H=t6.get(J);if(!Q&&H&&(H.pending||Date.now()-H.at<30000))return;let $=Z==="photo"?f6(W):null,K={rows:H?.rows||[],pending:!0,at:Date.now(),hidden:!0};t6.set(J,K);try{if($?.imported)throw Error("本机地图没有公共榜单");let X=await H1("boards?mode="+Z+(Z==="photo"?"&id="+encodeURIComponent(W):""));if(t6.get(J)!==K)return;t6.set(J,{...X,at:Date.now()})}catch(X){if(t6.get(J)!==K)return;t6.set(J,{rows:[],error:X.message,at:Date.now(),hidden:!0})}if(q6==="board"&&!X6)T6()}function A$(J,Q){return Q.rank||J.findIndex((Z)=>Z.value===Q.value)+1}function KE(){let J=J9(),Q=H9==="week",Z=H9==="fix",W=jJ().filter((q)=>!q.imported&&Q9(q).photo),H=W.find((q)=>q.id===TJ)||W.find((q)=>q.id==="sky"),$=Z?"fix/"+J:"photo/"+H.id;if(!Q)c$($);let K=t6.get($)||{rows:[]},X=Q?tZ().map((q)=>({m:q,name:q.name,value:oZ(q)})).filter((q)=>q.value>0).sort((q,V)=>V.value-q.value||q.m.id.localeCompare(V.m.id)).slice(0,50):K.rows,U=Z&&K.hidden,Y=Q?"本周有效收藏":Z?"第二坡高度":"抓拍得分",N=Q?z0("new",Y0("draw",17)+"画一条轨道","btn primary"):Z?z0("repair",Y0("flag",17)+"去修轨","btn primary"):D6("shoot",H,Y0("camera",18)+"挑战本图","btn primary"),G=Q?"本周完整乘坐后仍收藏的独立乘客数。每人每图只计一次，作者本人不计入。":Z?`${J} · 顺利到站后按第二坡高度排名。${U?"为保留解题乐趣，修到极限后才显示别人的高度。":"已修到极限，全部高度解锁。"}`:"每个抓拍点最高 1000 分，取一趟内三次的总分。每张地图独立排名，只保留个人最佳。",E=X.find((q)=>q.mine);if(_7.innerHTML=`<div class="heading"><div><h1>排行榜</h1><p>真实乘坐与挑战纪录 · 只保留个人最高分，同分并列。</p></div>${N}</div>
 <div class="panel"><div class="panelHead"><div class="tabs">${vJ("boardtab",[["week","地图周榜"],["fix","今日修轨"],["photo","单图抓拍"]],H9)}</div>
 ${Q||Z?`<span class="period">${Y0("clock",16)} 北京时间 · ${Z?"每天":"每周一"} 00:00 更新</span>`:`<label class="select">${Y0("grid",17)}<select id="boardMap" aria-label="选择抓拍地图">${W.map((q)=>`<option value="${q.id}" ${q.id===H.id?"selected":""}>${i0(q.name)}</option>`).join("")}</select>${Y0("down",15)}</label>`}</div>
 <div class="rule">${G} 同分并列。${E?`<strong class="selfstat">你排第 ${A$(X,E)} 名 · ${Z?(E.value/10).toFixed(1)+" m":E.value+" 分"}</strong>`:""}</div>
 <div class="ranking ${Q?"wide":""}"><div class="rankrow labels"><span>排名</span><span>${Q?"地图 / 创作者":"玩家"}</span><span>${Y}</span>${Q?"<span>试乘</span>":""}</div>
 ${X.map((q)=>{let V=A$(X,q),L=q.m;return`<div class="rankrow ${q.mine?"self":""}">
 <div><span class="rank place${V}">${V}</span></div>
 ${Q?D6("detail",L,`<span class="tinyart">${g9(L)}</span><span><strong>${i0(L.name)}</strong><small>${i0(L.author)}</small></span>`,"rankTitle"):`<div class="rankTitle">${Q1(q.name,35)}<strong>${i0(q.name)}</strong>${q.mine?'<small class="local">个人最佳</small>':""}</div>`}
 <strong class="value">${U&&!q.mine?'<span class="masked">暂不揭晓</span>':Z?(q.value/10).toFixed(1)+" m":w9(q.value)+(Q?" 人":" 分")}</strong>
 ${Q?D6("ride",L,Y0("play",17),"circle",K7("乘坐 "+L.name)):""}</div>`}).join("")}
 ${X.length?"":Q?k8(B7==="offline"?"榜单暂不可用":"本周还没有有效收藏","坐完一条喜欢的路线，再点亮收藏星标。","home","去选地图","star"):K.pending?'<p class="description">正在读取成绩…</p>':K.error?k8("暂时读不到成绩",i0(K.error),"reloadBoard","重试"):Z?k8("今天还没人修通","调低第二个坡，成为今天第一位修好它的人。","repair","去修轨","flag"):k8("还没有抓拍成绩","精准按下快门，留下这张图的第一个成绩。","shootSelected","去抓拍","camera")}
 </div></div>`,E0("#boardMap"))E0("#boardMap").onchange=(q)=>{TJ=q.target.value,T6()}}function XE(){let J=V0.favorites.map(f6).filter(Boolean),Q=jJ().filter(($)=>$.mine).sort(($,K)=>K.order-$.order),Z=b7==="stars"?J:b7==="maps"?Q:V0.imports,W=Object.values(V0.tickets).filter(($)=>$.repair||f6($.id)),H="";if(b7==="recent")H=W.length?`<div class="tickets">${W.map(($)=>{let K=f6($.id);return`<div class="pass"><div class="row"><span>${Y0("ticket",20)} ${$.repair?"修轨纪念票":$.photo?"抓拍纪念票":"乘车纪念票"}</span><small>${i0($.day)}</small></div><h3>${i0($.name)}</h3><p>${$.peak} km/h · ${$.duration} 秒 · ${$.repair?`第二坡 ${($.repair/10).toFixed(1)} m`:$.photo?`抓拍 ${$.score} 分`:"顺利到站"}</p><div class="passstub">${$.repair?z0("repair","今日修轨 "+Y0("right",16),"link"):D6("detail",K,"再坐一次 "+Y0("right",16),"link")} ${z0("download",Y0("save",16)+"保存车票","link",`data-val="${$.serial}"`)}</div></div>`}).join("")}</div>`:k8("第一张车票，等你上车","到站后会自动留下一张纪念票，最多保留最近 30 趟。","home","去选一趟");else H=d$(Z,...b7==="stars"?["还没有收藏","点击地图上的星星，随时回来再坐一趟。","home","去地图广场"]:b7==="maps"?["暂时没有发布的地图","画一条轨道，通车后就能发布到广场。","new","去画轨道"]:["还没有导入地图","把朋友的地图码粘贴进来，就能坐上同一条轨道。","import","导入地图码"]);_7.innerHTML=`<div class="heading"><div><h1>我的票夹</h1><p>${i0(zJ())||"匿名乘客"} · 收藏和作品跟随本浏览器身份，草稿和车票只存于本机。</p></div>${z0("import",Y0("import",17)+"导入地图码","btn outline")}</div>
 ${V0.draft?`<div class="draft"><span>${Y0("draw",20)} <strong>${i0(V0.draft.name||"未命名轨道")}</strong> · 未发布的草稿</span><div class="row">${z0("deleteDraft","舍弃","link")}${z0("resume","继续绘制","btn dark small")}</div></div>`:""}
 <div class="tabs mineTabs">${vJ("minetab",[["stars","收藏 "+J.length],["maps","我的作品 "+Q.length],["imports","已导入 "+V0.imports.length],["recent","车票 "+W.length]],b7)}</div>${H}`}function aZ(J,Q,Z,W,H=""){n6(`<div class="pad">${c6()}<h2>${J}</h2><p class="description">${Q}</p><div class="row stretch">${z0("close","取消","btn outline")}${z0(Z,W,"btn primary grow",H)}</div></div>`,"narrow")}async function YE(J){if(J.mine)try{await T9("tracks/"+J.id,{},"DELETE")}catch(Q){J6(Q.message);return}V0.favorites=V0.favorites.filter((Q)=>Q!==J.id),V0.imports=V0.imports.filter((Q)=>Q.id!==J.id),V0.tickets=V0.tickets.filter((Q)=>Q.id!==J.id),delete V0.photos[J.id],delete V0.pending[J.id],f9++,$9.delete(J.id),t6.delete("photo/"+J.id),m6(),C7(),T6(),J6(J.mine?"作品已收回，原链接失效":"已从本机移除")}async function UE(J){let Q=f6(J.id)||F8(J.repair,J.day),Z=document.createElement("canvas"),W=Z.getContext("2d"),H=J.photos?.some(Boolean),$=H?220:0;Z.width=1150,Z.height=950+$,W.fillStyle="#fff9e8",W.fillRect(0,0,1150,Z.height);let K=document.createElement("canvas");K.width=1150,K.height=487,J1(K,Q,"export"),W.drawImage(K,0,0);let X=(Y,N,G,E,q="#183939",V=650,L=960)=>{W.fillStyle=q,W.font=V+" "+E+'px "PingFang SC","Microsoft YaHei",sans-serif',W.fillText(Y,N,G,L)};if(X("手绘过山车    /    DRAW YOUR RIDE",64,572,29,"#c54526"),X(J.day,865,570,26,"#5c746d",510),X(J.name,60,668,61),X(`${J.peak} km/h     ·     ${J.duration} 秒     ·     ${J.repair?"第二坡 "+(J.repair/10).toFixed(1)+" m":J.photo?"抓拍 "+J.score+" 分":"顺利到站"}`,65,746,37),H){for(let Y=0;Y<3;Y++){let N=64+Y*346,G=J.photos[Y];if(W.fillStyle="#dfeadf",W.fillRect(N,786,330,186),G?.startsWith("data:image/jpeg;base64,")){let E=new Image;E.src=G;try{await E.decode(),W.drawImage(E,N,786,330,186)}catch{X("画面未保存",N+76,892,28)}}else X("错过这拍",N+96,892,28);W.fillStyle="#133933df",W.fillRect(N+12,922,128,38),X("0"+(Y+1)+" / "+(J.shots[Y]||0),N+23,949,21,"#fff9e6")}W.translate(0,$)}W.strokeStyle="#c5cbbb",W.setLineDash([12,10]),W.lineWidth=3,W.beginPath(),W.moveTo(0,800),W.lineTo(1150,800),W.stroke(),X("纪念乘车票    /    "+(Q.parent?"改画自《"+Q.parent+"》":J.repair?"每日修轨":Q.author+" 绘制"),63,886,26,"#49605d",550,660),X("NO.  "+J.serial.toUpperCase(),810,887,25,"#49605d",600,290);let U=document.createElement("a");U.download="过山车纪念票-"+J.serial+".png",U.href=Z.toDataURL("image/png"),U.click()}var yJ=(J)=>J.map((Q)=>[...Q]),S$=(J,Q,Z)=>J.map(([W,H],$)=>`${$?"L":"M"}${(W*Q).toFixed(2)} ${((1-H)*Z).toFixed(2)}`).join(" ");function E1(J,Q,Z={}){let W=1000,H=410,$=Q==="repair",K=Q==="move",X=S$(J,W,H),U=J.map(([Y,N],G)=>{let E=G===0||G===J.length-1,q=$&&G===dZ;if(!q&&!E&&!K)return"";let V=Y*W,L=(1-N)*H,D=G===0?"#136456":E?"#ee5427":q?"#e74c25":"#137c79";return`<g transform="translate(${V} ${L})">
  ${q?`<path d="M0 ${-L} V${H-L}" stroke="#cb4425" stroke-width="2" stroke-dasharray="7 6"/>
  <circle r="25" fill="#f15d2d40"/><path d="M-7 -32L0 -39L7 -32M-7 32L0 39L7 32" stroke="#be4018" stroke-width="4" fill="none"/>`:""}
  <circle r="${q?16:E?12:J.length>36?4:8}" fill="${D}" stroke="#fffef8" stroke-width="${q||E?4:2}"/>
  ${q?`<rect x="24" y="-18" width="140" height="43" rx="10" fill="#173936"/><text x="94" y="12" text-anchor="middle" font-size="26" font-weight="bold" fill="white">${(Z.value/10).toFixed(1)} m</text>`:""}</g>`}).join("");return`<svg viewBox="0 0 1000 410" preserveAspectRatio="none" aria-hidden="true">
 ${Z.ghost?`<path d="${S$(Z.ghost,W,H)}" fill="none" stroke="#a5afa6" stroke-width="5" stroke-dasharray="10 10"/>`:""}
 <path d="${X}" fill="none" stroke="#fff7df" stroke-linejoin="round" stroke-linecap="round" stroke-width="13"/>
 <path d="${X}" fill="none" stroke="#e9522b" stroke-linejoin="round" stroke-linecap="round" stroke-width="7"/>
 ${U}</svg>`}function GE(){let J=e6,Q=J.day,Z=V0.repairs[Q];_7.innerHTML=`<div class="heading"><div><div class="over">每日修轨　/　${Q}</div><h1>救救第二个坡</h1><p>大家拿到同一条坏轨道。只调第二个坡，顺利到站后，坡顶越高排名越靠前。</p></div>${z0("fixBoard",Y0("cup",17)+"今日排名","btn outline")}</div>
 <section class="workbench"><div class="drawpanel">
 <div class="deskTop"><b>${Y0("edit",18)} 拖动橙色圆点调整高度</b>${z0("factory",Y0("repeat",15)+"恢复原图","link")}</div>
 <div class="paper"><div id="paper" class="fixboard" aria-label="上下拖动第二个坡的坡顶"></div></div>
 <div class="legend"><span><i></i>起点</span><span><i></i>终点</span><span class="dash">原始坡度</span><span>每次可调 0.1 米</span></div>
 <div class="sliderbox">${z0("lower",Y0("minus",18),"circle",K7("降低 0.1 米"))}<input aria-label="第二个坡高度，单位分米" type="range" id="height" min="${LJ}" max="${k7}" step="1" value="${J.repair}">${z0("higher",Y0("add",18),"circle",K7("升高 0.1 米"))}<output id="reading"></output></div>
 </div><aside class="sidepanel">
 <div class="over">TODAY'S CHALLENGE</div><h3>还能再高一点吗？</h3>
 <div class="goal">${Y0("flag",23)}<div>修好后尽量保留高度<small>第一次试乘可以先让它倒滑，看看卡在哪儿。</small></div></div>
 <div class="stats">${fJ([["原始高度",(k7/10).toFixed(1),"m"],["个人最佳",Z?(Z/10).toFixed(1):"—",Z?"m":""]])}</div>
 <p class="description">试乘次数不限，只保留当天最好成绩。同一高度并列。北京时间零点换题。</p>
 ${z0("testFix",Y0("play")+"开始试乘","btn primary big full")}
 </aside></section>`;let W=E0("#height"),H=E0("#paper");W.oninput=()=>_8(+W.value),H.onpointerdown=(K)=>{if(K.button!==0)return;let X=H.getBoundingClientRect();if(Math.abs(K.clientX-X.left-X.width*0.66)>Math.max(52,X.width*0.16)){J6("只能调整第二个坡的橙色圆点");return}H.setPointerCapture(K.pointerId),$(K)};function $(K){let X=H.getBoundingClientRect();_8(Math.round(26.5+230*(1-(K.clientY-X.top)/X.height)))}H.onpointermove=(K)=>{if(H.hasPointerCapture(K.pointerId))$(K)},_8(J.repair)}function _8(J){e6=F8(K6(J,LJ,k7),B8),E0("#height").value=e6.repair,E0("#reading").textContent=(e6.repair/10).toFixed(1)+" m",E0("#paper").innerHTML=E1(e6.points,"repair",{value:e6.repair,ghost:F8(k7,B8).points})}function X1(J,Q=!1){if(V0.draft&&!Q){z8=J,n6(`<div class="pad">${c6()}<h2>还有一份本机草稿</h2><p class="description">《${i0(V0.draft.name||"未命名轨道")}》尚未发布。开始新图会替换这份草稿。</p>
  <div class="row stretch">${z0("replace",J?"替换为改画":"重新画一张","btn outline",J?eZ(J):"")}${z0("resume","继续草稿","btn primary grow")}</div></div>`,"narrow");return}if(p0={map:{id:"draft",theme:J?.theme||"alpine",name:"",author:"你",parent:J?.name||"",parentId:J?.help||J?.imported?"":J?.id||"",help:!!J?.help,points:J?yJ(J.points):[]},undo:[],mode:J?"move":"draw",dirty:!1},J)x7();q7("studio")}function QW(){p0={map:structuredClone(V0.draft),undo:[],mode:V0.draft.points.length?"move":"draw",dirty:!1},q7("studio")}function x7(){if(!p0)return;let J=p0.map;if(!J.points.length&&!J.name&&!J.parent)V0.draft=null;else V0.draft=structuredClone(J);m6()}function j9(){let J=p0.map,Q=J.points;E0("#paper").innerHTML=Q.length?E1(Q,p0.mode):`<div class="blankSketch">${Y0("draw",28)}<b>从左往右，画一条起伏的线</b><span>第一个坡高一些，第二个坡低一些</span></div>`,E0("#try").disabled=Q.length<5,E0("#undo").disabled=!p0.undo.length,E0("#clear").disabled=!Q.length;let Z=Q.length>=5&&p0.dirty===!1?z7(J):null;E0("#pred").innerHTML=fJ([["长度",Z?Math.round(Z.length):"—",Z?"m":""],["最高点",Z?Z.top.toFixed(1):"—",Z?"m":""],["回环",Z?Z.loops:"—",Z?"个":""]]),E0("#mode").innerHTML=vJ("pen",[["draw",Y0("draw",15)+"一笔画"],["move",Y0("edit",15)+"调形状"]],p0.mode),E0("#paper").className=p0.mode,E0("#drawHint").textContent=p0.mode==="draw"?"落笔会重画整条线，随时可撤销":"拖动轨道附近的点调整形状"}function rZ(J){if(p0.undo.push(yJ(J)),p0.undo.length>20)p0.undo.shift()}function EE(){let J=p0.map;_7.innerHTML=`<div class="heading"><div><h1>${J.help?"帮朋友修轨道":J.parent?"改画一版":"画一条轨道"}</h1><p>${J.help?"拖动坡顶降低高度，试乘通过后把修好的副本发回去。":J.parent?"来自《"+i0(J.parent)+"》，试乘、发布都不会覆盖原作。":"用鼠标或手指画一笔，试乘到站后就能发布。"}</p></div>${z0("mine",Y0("ticket",17)+"我的票夹","btn outline")}</div>
 <section class="workbench"><div class="drawpanel">
  <div class="deskTop"><div id="mode" class="tabs"></div><div class="row">${z0("undo",Y0("redo",17)+"撤销","link",'id="undo"')}${z0("clear",Y0("trash",16)+"清空","link",'id="clear"')}</div></div>
  <div class="paper"><div id="paper" aria-label="手绘轨道区"></div></div>
  <div class="legend"><span><i></i>起点</span><span><i></i>终点</span><span id="drawHint"></span></div>
  <div class="row samples"><b>从模板开始</b>${["moss","sky","star"].map(($,K)=>z0("sample",["小山坡","大回环","双回环"][K],"btn outline small",`data-id="${$}"`)).join("")}</div>
 </div><aside class="sidepanel studioform"><label for="routeName">地图名称</label>
 <input type="text" id="routeName" value="${i0(J.name)}" placeholder="给你的过山车起个名字" maxlength="20" autocomplete="off">
 <b>沿途风景</b><div id="themes"></div>
 <div class="stats" id="pred"></div><p class="description" id="autosave">${wJ?"自动保存在本机 · 仅保留一份草稿":"本机存储不可用，请勿刷新"}</p>
 ${z0("try",Y0("play",19)+"试乘轨道","btn primary big full",'id="try"')}
 </aside></section>`,E0("#routeName").oninput=($)=>{J.name=$.target.value,x7()},n$(),j9();let Q=E0("#paper"),Z=null;function W($){let K=Q.getBoundingClientRect();return[K6(($.clientX-K.left)/K.width,0.005,0.995),K6(1-($.clientY-K.top)/K.height,0.005,0.995)]}Q.onpointerdown=($)=>{if($.button!==0||Z)return;let K=W($),X=0;if(p0.mode==="move"){if(!J.points.length){J6("请先画一条轨道，或选择下方模板");return}let U=1/0;if(J.points.forEach(([Y,N],G)=>{let E=Math.hypot(Y-K[0],(N-K[1])*0.41);if(E<U)X=G,U=E}),U>0.132){J6("请从轨道线附近开始拖动");return}}if(Q.setPointerCapture($.pointerId),Z={id:$.pointerId,orig:yJ(J.points),p:K,idx:X,stroke:[K]},p0.dirty=!0,p0.mode==="draw")J.points=[K];j9()},Q.onpointermove=($)=>{if(!Z||$.pointerId!==Z.id)return;let K=Z,[X,U]=W($);if(p0.mode==="draw"){let Y=K.stroke.at(-1);if(Math.hypot(X-Y[0],U-Y[1])<0.012)return;if(K.stroke.length>=1000)return;K.stroke.push([X,U]),J.points=K.stroke.length<=144?K.stroke:Array.from({length:144},(N,G)=>K.stroke[Math.round(G/143*(K.stroke.length-1))])}else{let Y=K6(K.orig.length/24,1.1,6);J.points=K.orig.map(([N,G],E)=>{let q=Math.exp(-(((E-K.idx)/Y)**2)*1.6);return[K6(N+(X-K.p[0])*q,0.005,0.995),K6(G+(U-K.p[1])*q,0.005,0.995)]})}E0("#paper").innerHTML=E1(J.points,p0.mode)};function H($){if(!Z||Z.id!==$.pointerId)return;let K=Z.orig;if(Z=null,$.type==="pointercancel"||J.points.length<5)J.points=K,J6($.type==="pointercancel"?"绘制中断，已还原":"线条太短，请画长一些");else rZ(K),J.points=P9(J.points);p0.dirty=!1,x7(),j9()}Q.onpointerup=Q.onpointercancel=H}function n$(){E0("#themes").innerHTML=Object.keys(kJ).map((J)=>{let Q=R8(J),Z=p0.map.theme===J;return z0("theme",`<span style="--sky:${Q.sky};--hill:${Q.near};--deep:${Q.ink}">${Z?Y0("check",16):""}</span>${Q.label}`,Z?"sel":"",`data-val="${J}" aria-pressed="${Z}"`)}).join("")}function NE(){let J=p0.map;if(p0.dirty||J.points.length<5){J6("请先完成绘制");return}let Q=z7(J);if(!Q.valid){J6(Q.length>260?"轨道超过 260 米，试试减少弯折":"请从左往右画，起终点分开，轨道至少长 25 米");return}x7(),Z9(J,"test")}function qE(){if(!p0||D7?.m.id!=="draft"||!D7.r.ok)return;n6(`<div class="pad">${c6()}<div class="over">试乘通过　/　READY TO RIDE</div><h2>发布你的轨道</h2>
 <div class="smallart">${g9(p0.map)}</div><label for="pubName"><strong>地图名称</strong></label>
 <input id="pubName" type="text" maxlength="20" value="${i0(p0.map.name||"我的"+R8(p0.map.theme).label+"列车")}" autocomplete="off">
 <div class="visibility"><label><input type="radio" name="vis" value="public"> 公开到广场</label><label><input type="radio" name="vis" value="link" checked> 仅链接</label></div>
 <p class="description">公开后，其他人能在广场发现、乘坐和改画你的轨道。选「仅链接」时，拿到链接的人可访问和转发。请保留当前浏览器的存档 Cookie 以管理作品。${p0.map.parent?"改画自《"+i0(p0.map.parent)+"》。":""}</p>
 <div class="error" id="pubError" role="alert"></div>${z0("publish","确认发布","btn primary full")}</div>`,"narrow")}async function DE(){let J=E0("#pubName").value.trim(),Q=p0.map,Z=E0("#pubError"),W=k6.querySelector("[data-a=publish]");if(!J){Z.textContent="请输入地图名称";return}if(!z7(Q).ok||D7?.m.id!=="draft"||JSON.stringify(D7.m.points)!==JSON.stringify(Q.points)){Z.textContent="请重新试乘后再发布";return}let H=E0("input[name=vis]:checked").value;W.disabled=!0,W.textContent="正在验证轨道…";let $=p0;try{let K=f6(Q.parentId),{track:X,duplicate:U}=await T9("tracks",{name:J,points:Q.points,theme:Q.theme,visibility:H,parentId:K?.imported?"":Q.parentId});if(f9++,U1(X),B7="online",$!==p0||!W.isConnected){m6();return}if(U){Z.textContent="你已经发布过这张地图，可以在「我的作品」里找到它。";return}if(V0.draft=null,Q.fromIsland)V0.hand=null,p9.clear();if(m6(),p0=null,X.private)q7("mine",{tab:"maps"});else N7="latest",g7="all",y9="",q7("home",{keep:!0});p7(X),J6(X.private?"已生成仅链接地图 · 点分享发给朋友":"已发布到地图广场")}catch(K){Z.textContent=K.message+"。草稿已保留。"}finally{W.disabled=!1,W.textContent="确认发布"}}function Z9(J,Q="free"){if(X6||!J)return;let Z=z7(J),W=Q==="photo",H=Q==="fix",$=Q==="test";if(W&&!Z.photo){J6("该图暂不支持抓拍");return}C7();let K=X6={m:structuredClone(J),r:Z,mode:Q,photo:W,fix:H,test:$,t:0,view:!W&&matchMedia("(prefers-reduced-motion: reduce)").matches?2:0,rate:1,paused:!1,shots:[null,null,null],pressed:[],images:[],last:0,flashUntil:0,ready:!1};if(K.classic=q6==="classic",K.isNight=J.theme==="night"||K.classic&&W6.night,!W&&K.classic&&W6.slow)K.rate=0.28;if(W6.sound)S9();K.attempt=!A6&&Z.ok&&!$&&!J.imported?T9("runs",H?{mode:Q,height:J.repair,day:J.day}:{mode:Q,id:J.id}).catch((X)=>({error:X.message,status:X.status})):null,K.scrollY=window.scrollY,document.body.classList.add("inride"),AJ.inert=_7.inert=SJ.inert=!0,IJ.hidden=!1,IJ.innerHTML=`<canvas id="scene" aria-label="过山车实时画面"></canvas>
 <div class="ridehead"><div><b>${i0(J.name||"我的手绘轨道")}</b><small>${W?"抓拍挑战　/　3 次机会":H?"每日修轨　/　第二坡 "+(J.repair/10).toFixed(1)+" 米":$?"发布前试乘":"自由乘坐"}</small></div><div class="sceneActions">
 ${!W?z0("rideNight","夜景","ridepill",`aria-pressed="${K.isNight}"`):""}
 ${z0("rideSound","声音","ridepill",`aria-pressed="${W6.sound}"`)}
 ${z0("stop",Y0("x",18)+(K.classic?"结束乘坐":"退出"),"ridepill")}</div></div>
 <div class="onscreen"><div><b id="velocity">0</b> km/h</div><div><b id="altitude">0</b> m</div><div><b id="percent">0</b>%</div></div>
 <div class="ridebar"><div id="journey"></div>${W?Z.targets.map((X)=>`<i style="left:${100*X/Z.duration}%"></i>`).join(""):""}</div>
 <div class="viewfinder" hidden></div>
 <div class="shutterFX"></div>
 <div class="ridebottom">
 <p id="ridehint" role="status"></p>
 ${W?`<div class="aim"><i></i><div id="marker"></div></div>
 <div class="shotline"><div class="film" id="film">${[1,2,3].map((X)=>`<span>0${X}</span>`).join("")}</div>
 ${z0("snap",Y0("camera",35),"shutter",K7("抓拍，空格键"))}
 <div class="points"><b id="points">0</b><small> / 3000</small></div></div>`:""}
 <div class="row ridetools">${!W?z0("view",Y0("eye",19)+"第一人称","ridepill",'id="view"')+z0("slow","慢动作","ridepill",'id="slow" aria-pressed="false"')+z0("pause",Y0("pause",15)+"暂停","ridepill",'id="pause"'):""}</div>
 </div>
 <div id="loading">正在准备轨道…</div>`,K.canvas=E0("#scene"),requestAnimationFrame(async()=>{if(X6!==K)return;try{if(K.world=CJ(K.canvas,K.m,Z),K.world.setNight(K.isNight),K.world.draw(Z.frame(0),K.view),!W)E0("#slow").setAttribute("aria-pressed",K.rate!==1);if(K.attempt){let X=await Promise.race([K.attempt,new Promise((U)=>setTimeout(()=>U(null),1600))]);if(X6!==K)return;if(X?.status===404){x9(),J6(X.error);return}}if(K.view===2)E0("#view").innerHTML=Y0("eye",19)+"全景"}catch(X){console.error(X),x9(),J6("场景初始化失败，请检查浏览器图形支持");return}if(!K.world.three){if(E0("#view"))E0("#view").hidden=!0;E0(".ridehead small").textContent+=" · 2D 兼容模式"}if(K.photo)E0(".viewfinder").hidden=!1;if(E0("#loading").hidden=!0,K.last=performance.now(),K.startedAt=K.last,K.ready=!0,W)E0("#ridehint").textContent="圆点到达圆心时，点快门或按空格";else E0("#ridehint").textContent=K.fix?"观察第二坡，能不能冲上去？":K.test?"通过试乘，抵达终点后即可发布":"";K.raf=requestAnimationFrame(s$)})}function x9(){let J=X6;if(!J)return;if(X6=null,cancelAnimationFrame(J.raf),J.world?.close(),IJ.innerHTML="",IJ.hidden=!0,document.body.classList.remove("inride"),AJ.inert=_7.inert=SJ.inert=!1,window.scrollTo(0,J.scrollY),J.classic)p9.show()}function s$(J){let Q=X6;if(!Q)return;let Z=Q.r,W=Math.max(0,(J-Q.last)/1000);if(!Q.paused)Q.t=Q.photo?Math.max(0,(J-Q.startedAt)/1000):Q.t+W*Q.rate;if(Q.last=J,!Q.paused||Q.redraw){let H=Z.frame(Q.t);if(Q.world.draw(H,Q.view),Q.redraw=!1,Q.classic)p9.stats(H.v,H.h,H.s/Z.length);if(W6.sound&&H.s<Z.lift&&J-(Q.ratchet||0)>148)Q.ratchet=J,S9(146,0.062,0.036,"triangle");if(E0("#velocity").textContent=Math.abs(H.v*3.6).toFixed(0),E0("#altitude").textContent=H.h.toFixed(1),E0("#percent").textContent=Math.min(100,Math.floor(H.s/Z.length*100)),E0("#journey").style.width=100*(Q.photo?Q.t/Z.duration:H.s/Z.length)+"%",Q.photo)OE(Q);else if(H.v<-0.08)E0("#ridehint").textContent="速度不够，开始倒滑！";else if(Q.t>2.8&&!Q.paused)E0("#ridehint").textContent="";if(Q.t>=Z.duration){if(Q.photo&&Q.pressed.some(Boolean))E0("#loading").textContent="正在冲洗照片…",E0("#loading").hidden=!1,Q.ready=!1,Q.raf=requestAnimationFrame(()=>{if(X6===Q)FE(Q),x9(),j$(Q)});else x9(),j$(Q);return}}Q.raf=requestAnimationFrame(s$)}var o$=(J)=>J.reduce((Q,Z)=>Q+(Z||0),0);function i$(J,Q,Z){J.shots[Q]=Z;let W=E0("#film").children[Q];W.textContent=Z||"—",W.className=Z?"hit":"miss",E0("#points").textContent=o$(J.shots),E0("#ridehint").textContent=Z?`${Z>900?"完美时机！":Z>600?"拍得漂亮！":"抓到了！"} +${Z} 分`:"错过了这个瞬间",J.flashUntil=J.t+0.62}function OE(J){let Q=J.r;for(let K=0;K<3;K++)if(J.shots[K]===null&&J.t>Q.targets[K]+0.85)i$(J,K,0);let Z=J.shots.indexOf(null),W=E0("#marker"),H=Z<0?-4:J.t-Q.targets[Z];W.style.left=K6(0.5+H/1.7)*100+"%",W.style.opacity=Math.abs(H)<0.85?1:0.28;let $=Math.abs(H)<=0.85;if(E0(".aim").classList.toggle("ready",$),E0(".shutter").classList.toggle("ready",$),J.t>J.flashUntil){let K=Z<0?"抓拍结束，坐稳到终点":$?`第 ${Z+1} / 3 拍 · 圆点到圆心时按下快门`:J.t<1.8?"圆点到达圆心时，点快门或按空格":`下一拍还有 ${Math.abs(H).toFixed(1)} 秒`;if(E0("#ridehint").textContent!==K)E0("#ridehint").textContent=K}}function ZW(J=performance.now()){let Q=X6;if(!Q?.photo||!Q.ready||Q.paused)return;let Z=(J-Q.startedAt)/1000,W=Q.r.targets.findIndex(($,K)=>!Q.pressed[K]&&Math.abs(Z-$)<=0.85);if(W<0){if(Q.shots.includes(null))E0("#ridehint").textContent="还没到，等圆点开始移动",Q.flashUntil=Q.t+0.35;return}Q.pressed[W]=Z;let H=V$(Z-Q.r.targets[W]);if(W6.sound)S9(780,0.068,0.035);if(i$(Q,W,H),!matchMedia("(prefers-reduced-motion: reduce)").matches)E0(".shutterFX").animate([{opacity:0.7},{opacity:0}],{duration:240})}function FE(J){try{J.world.photoSize?.(),J.pressed.forEach((Q,Z)=>{if(!Q||!J.shots[Z])return;J.world.draw(J.r.frame(Q),0);let W=document.createElement("canvas");W.width=336,W.height=189;let H=J.canvas.width,$=J.canvas.height,K=Math.min($*16/9,H),X=Math.min(H*9/16,$);W.getContext("2d").drawImage(J.canvas,(H-K)/2,($-X)/2,K,X,0,0,W.width,W.height),J.images[Z]=W.toDataURL("image/jpeg",0.8)})}catch{J6("已保留得分，浏览器无法生成部分照片")}}async function RE(J,Q){let Z=await J.attempt,W=E0("#syncstate"),H=($)=>{if(W?.isConnected&&D7?.ticket===Q)W.textContent=$};if(!Z?.attempt){H("成绩仅保存在本机 · "+(Z?.error||"社区连接中断"));return}try{let $=await T9("runs/"+Z.attempt+"/finish",{shots:[0,1,2].map((X)=>J.pressed[X]?Math.round(J.pressed[X]*1000):null)}),K=J.fix?"fix/"+J.m.day:"photo/"+J.m.id;if(H(J.fix||J.photo&&$.score?"成绩已验证":"乘坐已记录"),J.fix||J.photo){t6.delete(K),await c$(K,!0);let X=t6.get(K)?.rows?.find((U)=>U.mine);if(X&&$.score)H("已验证 · 当前排名第 "+X.rank+" 名")}if(!J.fix){let{track:X}=await H1("tracks/"+J.m.id);if(f9++,U1(X),!X6&&q6==="home")v9();if(!X6&&q6==="board"&&H9==="week")T6()}}catch($){H("未同步至榜单 · "+$.message)}}function j$(J){let{m:Q,r:Z,test:W,fix:H,photo:$,shots:K}=J,X=o$(K),U=!1,Y=null;if(Z.ok&&!W){if(H){if(U=(V0.repairs[Q.day]??0)<Q.repair,U)V0.repairs[Q.day]=Q.repair}else if($&&X>0){if(U=(V0.photos[Q.id]??0)<X,U)V0.photos[Q.id]=X}if(Y={serial:Date.now().toString(36),name:Q.name,id:Q.id,peak:Z.peak,duration:Z.duration.toFixed(1),day:H?Q.day:J9(),repair:Q.repair,photo:$,score:X},$)Y.photos=J.images,Y.shots=J.shots;V0.tickets.unshift(Y),V0.tickets=V0.tickets.slice(0,30),m6()}if(D7={m:Q,r:Z,score:X,ticket:Y,mode:J.mode,shots:J.shots,images:J.images,best:U},!W&&!J.classic)T6();if(J.classic)p9.arrive(Q,Z);if(!Z.ok){ME(J);return}let N=fJ([["最高时速",Z.peak,"km/h"],["全程用时",Z.duration.toFixed(1),"秒"],H?["第二坡",(Q.repair/10).toFixed(1),"m"]:$?["抓拍",X,"分"]:["最高点",Z.top.toFixed(1),"m"]]),G=W?"试乘通过！":H?"第二个坡修好了！":$?X===3000?"三次，都正好！":"抓拍完成！":"顺利到站！",E=H&&Q.repair===(T$[Q.day]??(T$[Q.day]=k$(Q.day))),q=W?A6?"另存为独立网页，分享这条路线。":"现在可以发布到广场，或生成仅链接地图。":H?E?"已达到今日极限！可以查看大家的坡高了。":`个人最佳 ${(V0.repairs[Q.day]/10).toFixed(1)} m · 试试再升高 0.1 米。`:$?X>0?`${U?"刷新个人最佳":"个人最佳 "+V0.photos[Q.id]+" 分"}`:"这次没拍到，等圆点靠近圆心再按。零分不入榜。":"已将纪念票收入「我的票夹」",V=$?`<div class="photos">${K.map((D,F)=>{let _=Math.round((J.pressed[F]-Z.targets[F])*1000),B=_===0?"正中":(_<0?"早":"晚")+(Math.abs(_)/1000).toFixed(2)+"s";return`<div>${J.images[F]?`<img alt="第 ${F+1} 次抓拍" src="${J.images[F]}">`:Y0("camera",19)}<span>${D?"+"+D+" · "+B:"错过"}</span></div>`}).join("")}</div>`:"",L=W?`<div class="row stretch">${z0("close","继续调整","btn outline")}${A6?z0("sendDraft","保存可玩副本","btn primary grow"):z0("publishBox",Y0("check",18)+"发布地图","btn primary grow")}</div>`:H?`<div class="row stretch">${z0("fixBoard",Y0("cup",18)+(E?"查看今日排名":"今日排行"),E?"btn primary grow":"btn outline")}${E?z0("close","返回画板","btn outline"):z0("retryFix","再升高 0.1 米","btn primary grow")}</div>`:`<div class="row center utilities">${P8(Q)}${g$(Q)}${Q.private?"":D6("edit",Q,Y0("draw",17)+"改画一版","btn light")}</div>
 <div class="row stretch">${$?Q.imported||A6?z0("mine","我的票夹","btn outline"):D6("mapBoard",Q,Y0("cup",17)+"本图榜单","btn outline"):Z.photo?D6("shoot",Q,Y0("camera",17)+"挑战抓拍","btn outline"):D6("ride",Q,Y0("repeat",17)+"再坐一次","btn outline")}${$?D6("shoot",Q,"再拍一次","btn primary grow"):D6("another",Q,"下一张地图 "+Y0("advance",17),"btn primary grow")}</div>`;if(z8=Q,n6(`<div class="result"><div class="stub">${Y0("ticket",24)} ${W?"试乘记录":"乘车纪念票"}<span>${Y?Y.day:"PREVIEW"}</span></div>${c6()}
 <div class="smallart">${g9(Q)}</div><div class="stamp">${Y0("check",22)} 到站</div>
 <div class="resultbody"><h2>${G}</h2><p class="routeText">${i0(Q.name||"我的手绘轨道")}　·　${i0(Q.author)}</p>${V}<div class="stats">${N}</div>
 <p class="description">${q}${J.attempt?'<span id="syncstate" role="status">正在验证这趟乘坐…</span>':""}</p>${L}
 ${W&&!A6?z0("sendDraft",Y0("share",16)+(Q.help?"把修好的轨道发回去":"只分享副本，不上传到广场"),"link dl"):""}${Y?z0("download",Y0("save",16)+"保存纪念票图片","link dl",`data-val="${Y.serial}"`):""}</div></div>`,"resultBox"),J.attempt)RE(J,Y)}function ME(J){let{m:Q,r:Z,fix:W}=J,H=Z.at(Z.far).point,$=Math.round(Z.far/Z.length*100),K=(H.x/68+0.5)*100,X=100-(H.y-2.65)/23*100,U=W?"把第二个坡调低一些再试。成功后可以每次升高 0.1 米，慢慢找极限。":"把卡住的坡调低，或将前面的第一个坡画高一点。当前轨道保留在草稿里。";n6(`<div class="pad">${c6()}<div class="over">试乘记录　/　${$}%</div><h2>${Z.outcome==="rollback"?"倒滑了，再修一下":"还没抵达终点"}</h2>
 <div class="paper fail"><div class="graph">${E1(Q.points,"fail")}<i style="left:${K6(K,1,99)}%;top:${K6(X,1,99)}%"></i></div></div>
 <p class="description">红圈标出了最远位置，离地约 ${H.y.toFixed(1)} 米。${U}</p><div class="row stretch">
 ${z0("retry","再看一次","btn outline")}${z0("close",Y0("draw",18)+(W?"去调第二个坡":"返回画板"),"btn primary grow")}</div>${J.test?z0("askRepair",Y0("share",16)+"请朋友帮我修","link dl"):""}</div>`,"narrow")}function v$(J){let Q=D7?.m;if(!Q||Q.id!=="draft"||J===D7.r.ok)return;let Z=new URL(location.href);Z.search="",Z.hash="";let W={...Q,name:Q.name.trim()||(J?"卡在坡顶的列车":Q.help?"修好的列车":"我的过山车")};Z.hash=(J?"help=":"code=")+y7(W),n6(`<div class="pad">${c6()}<div class="over">DRAW YOUR RIDE</div>
 <h2>${J?"请朋友帮我修":"分享这条轨道"}</h2>
 <p class="description">${J?"朋友打开链接就能看到小车卡在哪里，修改后可以发回给你。":"朋友打开链接就能直接乘坐。"} 链接包含轨道副本，不进入广场，转发后无法撤回。</p>
 ${m$(W,J)}
 <div class="copyrow" ${A6?"hidden":""}><input type="text" readonly id="linkbox"  aria-label="地图链接" value="${i0(Z.href)}">${z0("copyLink",Y0("copy",17)+"复制链接","btn primary")}</div></div>`,"narrow")}function LE(J){V8=VJ(J,{repair:!0});let Q=z7(V8),Z=Q.at(Q.far).point,W=K6(Z.x/68+0.5)*100,H=100-K6((Z.y-2.65)/23)*100;n6(`<div class="pad">${c6()}<div class="over">好友求修</div><h2>${i0(V8.name)}</h2>
 <div class="paper fail"><div class="graph">${E1(V8.points,"fail")}<i style="left:${W}%;top:${H}%"></i></div></div>
 <p class="description">车在红圈处失速了。试着把后面的坡顶降低一点，试乘到站后就能把副本发回给朋友。</p>
 ${z0("takeRepair",Y0("draw")+"我来修","btn primary full")}</div>`,"narrow")}function VE(J){let{a:Q,id:Z,val:W}=J.dataset,H=f6(Z),$=X6;if($){if(Q==="stop"){x9();return}if(!$.ready)return;if(Q==="snap"){ZW();return}if(Q==="rideSound"){if(W6.sound=!W6.sound,J.setAttribute("aria-pressed",W6.sound),W6.sound)S9();return}if($.photo)return;if(Q==="rideNight"){if($.isNight=!$.isNight,$.classic)W6.night=$.isNight;$.world.setNight($.isNight),$.redraw=!0,J.setAttribute("aria-pressed",$.isNight);return}switch(Q){case"view":$.view=($.view+1)%3,$.redraw=!0,J.innerHTML=Y0("eye",19)+["第一人称","追随","全景"][$.view];break;case"slow":if($.rate=$.rate===1?0.28:1,$.classic)W6.slow=$.rate!==1;J.setAttribute("aria-pressed",$.rate===1?"false":"true");break;case"pause":$.paused=!$.paused,J.innerHTML=Y0($.paused?"play":"pause",15)+($.paused?"继续":"暂停"),E0("#ridehint").textContent=$.paused?"已暂停":"",$.last=performance.now();break}return}switch(Q){case"classic":case"home":case"mine":case"repair":case"board":q7(Q);break;case"refresh":h9();break;case"more":h9(!0);break;case"reloadBoard":t6.clear(),T6();break;case"info":u$();break;case"prev":case"next":case"pick":W9=Q==="pick"?+W:(W9+(Q==="prev"?b9.length-1:1))%b9.length,E0("#feature").outerHTML=l$(),G1(E0("#feature")),v9();break;case"sort":N7=W,E0("#sort").querySelectorAll("button").forEach((K)=>{K.classList.toggle("sel",K.dataset.val===N7),K.setAttribute("aria-pressed",K.dataset.val===N7)}),v9();break;case"reset":y9="",N7="popular",g7="all",T6();break;case"fav":tG(H);break;case"detail":case"free":p7(H);break;case"photo":p7(H,"photo");break;case"share":QE(H);break;case"copy":w$();break;case"takeRepair":X1(V8);break;case"askRepair":v$(!0);break;case"sendDraft":v$(!1);break;case"downloadRoute":JE(J);break;case"copyLink":w$(!0);break;case"report":ZE(H);break;case"sendReport":WE(H,W);break;case"import":HE();break;case"restore":$E();break;case"ride":Z9(H,"free");break;case"shoot":Z9(H,"photo");break;case"shootSelected":Z9(f6(TJ),"photo");break;case"another":{let K=tZ();p7(K[(K.findIndex((X)=>X.id===Z)+1)%K.length]);break}case"close":C7();break;case"minetab":b7=W,T6();break;case"boardtab":H9=W,t6.clear(),T6();break;case"fixBoard":q7("board",{board:"fix"});break;case"mapBoard":q7("board",{board:"photo",id:Z});break;case"new":X1(null);break;case"editHand":r$();break;case"edit":X1(H);break;case"resume":QW();break;case"replace":if(V0.draft=null,m6(),X1(H,!0),H)x7();break;case"deleteDraft":aZ("舍弃这份草稿？","本机尚未发布的轨道将被清除。","confirmDraft","舍弃草稿");break;case"confirmDraft":V0.draft=null,m6(),C7(),T6();break;case"remove":aZ(H.mine?"收回这张地图？":"移除这张地图？",H.mine?"地图会退出广场，原链接失效。已经导出的地图码副本仍然可用。":"移除本机地图和关联车票，不影响他人的作品。","confirmed",H.mine?"确认收回":"确认移除",eZ(H));break;case"confirmed":YE(H);break;case"theme":p0.map.theme=W,n$(),x7();break;case"sample":rZ(p0.map.points),p0.map.points=yJ(H.points),p0.mode="move",j9(),x7();break;case"undo":if(p0.undo.length){if(p0.map.points=p0.undo.pop(),!p0.map.points.length)p0.mode="draw";j9(),x7()}break;case"clear":rZ(p0.map.points),p0.map.points=[],p0.mode="draw",j9(),x7();break;case"pen":p0.mode=W,j9();break;case"try":NE();break;case"retry":Z9(D7.m,D7.mode);break;case"testFix":if(J9()!==B8)q7("repair",{reset:!0}),J6("已切换至新一天的题目");else Z9(e6,"fix");break;case"higher":case"lower":_8(e6.repair+(Q==="higher"?1:-1));break;case"factory":_8(k7);break;case"retryFix":if(C7(),e6.repair<k7)_8(e6.repair+1);break;case"publishBox":qE();break;case"publish":DE();break;case"download":{let K=V0.tickets.find((X)=>X.serial===W);if(K)UE(K).catch(()=>J6("车票图片保存失败，请重试"));break}}}var a$=!1;document.addEventListener("pointerdown",(J)=>{if(a$=J.target===k6,X6?.photo&&J.isPrimary&&J.button===0&&J.target.closest('[data-a="snap"]'))J.preventDefault(),ZW(J.timeStamp)});document.addEventListener("click",(J)=>{let Q=J.target.closest("button[data-a]");if(Q?.dataset.a==="snap"&&J.detail>0)return;if(Q&&!Q.disabled)VE(Q);else if(J.target===k6&&a$&&!k6.classList.contains("resultBox")){let Z=k6.getBoundingClientRect();if(J.clientX<Z.left||J.clientX>Z.right||J.clientY<Z.top||J.clientY>Z.bottom)C7()}});k6.addEventListener("cancel",(J)=>{J.preventDefault(),C7()});document.addEventListener("keydown",(J)=>{if(!X6)return;if(J.code==="Escape"){J.preventDefault(),x9();return}if(J.code==="Space"&&!J.repeat){if(!X6.photo&&document.activeElement?.closest?.("#riding button"))return;if(J.preventDefault(),X6.photo)ZW(J.timeStamp);else E0("#pause")?.click()}});document.addEventListener("visibilitychange",()=>{if(!document.hidden||!X6)return;if(X6.photo)x9(),J6("抓拍中断，本趟未计分");else if(!X6.paused&&X6.ready)E0("#pause").click()});var f$;window.addEventListener("resize",()=>{if(X6){X6.world?.resize(),X6.redraw=!0;return}clearTimeout(f$),f$=setTimeout(()=>G1(),140)});var p9=z$({runFor:z7,notify:J6,getDraft:()=>V0.hand,onDraft(J){J.fromIsland=!0,V0.hand=J,m6()},onRide(J){if(J.id==="draft"){if(!z7(J).valid){J6("请从左往右画长一些，让起点和终点分开");return}p0={map:J,undo:[],mode:"move",dirty:!1},Z9(J,"test")}else Z9(f6(J.id)||J)},onEditor(J){if(J.id==="draft")if(V0.draft&&!V0.draft.fromIsland)aZ("替换画板草稿？","海岛手绘会保留。进入精调将替换另一份尚未发布的画板草稿。","editHand","进入精调");else r$();else p7(f6(J.id)||J)}});function r$(){if(!V0.hand)return;V0.draft=structuredClone(V0.hand),m6(),QW()}async function t$(){let J=new URLSearchParams(location.hash.slice(1)||(A6?sG:"")),Q=J.get("map"),Z=J.get("code"),W=new URL(location.href).searchParams.get("view");if(A6)document.querySelector("#classic .index").onclick=($)=>{$.preventDefault(),u$()};let H={discover:"home",mine:"mine",repair:"repair",board:"board",studio:"studio"}[W];if(J.has("help")){q6="home",T6(),h9();try{LE(J.get("help"))}catch{J6("无法读取这份求修邀请，请核对链接")}return}if(Q||Z){if(q6="home",T6(),h9(),Z){try{let X=VJ(Z),U=jJ().find((Y)=>y7(Y)===y7(X));if(!U)V0.imports.unshift(X),m6();p7(U||X)}catch{J6("无法还原这条路线，请核对地图码")}return}if(!/^[a-z0-9]{1,32}$/.test(Q)){J6("无效的地图链接");return}let $=f6(Q);if($?.official){p7($);return}n6(`<div class="pad">${c6()}<h2>正在读取轨道…</h2></div>`,"narrow");let K=k6.firstElementChild;try{let{track:X}=await H1("tracks/"+encodeURIComponent(Q));if(!K.isConnected)return;U1(X),f9++,p7(X)}catch(X){if(!K.isConnected)return;n6(`<div class="pad">${c6()}<h2>无法打开这张地图</h2><p class="description">${i0(X.message)}</p>${z0("home","去看看其他地图","btn primary full")}</div>`,"narrow")}}else if(H==="studio")if(V0.draft)QW();else X1(null);else if(["home","board","mine","repair"].includes(H))q7(H);else q6="classic",T6()}window.addEventListener("online",()=>h9());window.addEventListener("hashchange",()=>{if(!X6)p9.leave(),C7(),t$()});t$();})();
