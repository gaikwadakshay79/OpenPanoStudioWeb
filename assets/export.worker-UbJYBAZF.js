var e=Uint8Array,t=Uint16Array,n=Int32Array,r=new e([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),i=new e([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),a=new e([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),o=function(e,r){for(var i=new t(31),a=0;a<31;++a)i[a]=r+=1<<e[a-1];for(var o=new n(i[30]),a=1;a<30;++a)for(var s=i[a];s<i[a+1];++s)o[s]=s-i[a]<<5|a;return{b:i,r:o}},s=o(r,2),c=s.b,l=s.r;c[28]=258,l[258]=28;var u=o(i,0);u.b;for(var d=u.r,f=new t(32768),p=0;p<32768;++p){var m=(p&43690)>>1|(p&21845)<<1;m=(m&52428)>>2|(m&13107)<<2,m=(m&61680)>>4|(m&3855)<<4,f[p]=((m&65280)>>8|(m&255)<<8)>>1}for(var h=(function(e,n,r){for(var i=e.length,a=0,o=new t(n);a<i;++a)e[a]&&++o[e[a]-1];var s=new t(n);for(a=1;a<n;++a)s[a]=s[a-1]+o[a-1]<<1;var c;if(r){c=new t(1<<n);var l=15-n;for(a=0;a<i;++a)if(e[a])for(var u=a<<4|e[a],d=n-e[a],p=s[e[a]-1]++<<d,m=p|(1<<d)-1;p<=m;++p)c[f[p]>>l]=u}else for(c=new t(i),a=0;a<i;++a)e[a]&&(c[a]=f[s[e[a]-1]++]>>15-e[a]);return c}),g=new e(288),p=0;p<144;++p)g[p]=8;for(var p=144;p<256;++p)g[p]=9;for(var p=256;p<280;++p)g[p]=7;for(var p=280;p<288;++p)g[p]=8;for(var _=new e(32),p=0;p<32;++p)_[p]=5;var v=/*#__PURE__*/ h(g,9,0),y=/*#__PURE__*/ h(_,5,0),b=function(e){return(e+7)/8|0},x=function(t,n,r){return(n==null||n<0)&&(n=0),(r==null||r>t.length)&&(r=t.length),new e(t.subarray(n,r))},S=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`extra field too long`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`],C=function(e,t,n){var r=Error(t||S[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,C),!n)throw r;return r},w=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},T=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},E=function(n,r){for(var i=[],a=0;a<n.length;++a)n[a]&&i.push({s:a,f:n[a]});var o=i.length,s=i.slice();if(!o)return{t:A,l:0};if(o==1){var c=new e(i[0].s+1);return c[i[0].s]=1,{t:c,l:1}}i.sort(function(e,t){return e.f-t.f}),i.push({s:-1,f:25001});var l=i[0],u=i[1],d=0,f=1,p=2;for(i[0]={s:-1,f:l.f+u.f,l,r:u};f!=o-1;)l=i[i[d].f<i[p].f?d++:p++],u=i[d!=f&&i[d].f<i[p].f?d++:p++],i[f++]={s:-1,f:l.f+u.f,l,r:u};for(var m=s[0].s,a=1;a<o;++a)s[a].s>m&&(m=s[a].s);var h=new t(m+1),g=D(i[f-1],h,0);if(g>r){var a=0,_=0,v=g-r,y=1<<v;for(s.sort(function(e,t){return h[t.s]-h[e.s]||e.f-t.f});a<o;++a){var b=s[a].s;if(h[b]>r)_+=y-(1<<g-h[b]),h[b]=r;else break}for(_>>=v;_>0;){var x=s[a].s;h[x]<r?_-=1<<r-h[x]++-1:++a}for(;a>=0&&_;--a){var S=s[a].s;h[S]==r&&(--h[S],++_)}g=r}return{t:new e(h),l:g}},D=function(e,t,n){return e.s==-1?Math.max(D(e.l,t,n+1),D(e.r,t,n+1)):t[e.s]=n},O=function(e){for(var n=e.length;n&&!e[--n];);for(var r=new t(++n),i=0,a=e[0],o=1,s=function(e){r[i++]=e},c=1;c<=n;++c)if(e[c]==a&&c!=n)++o;else{if(!a&&o>2){for(;o>138;o-=138)s(32754);o>2&&(s(o>10?o-11<<5|28690:o-3<<5|12305),o=0)}else if(o>3){for(s(a),--o;o>6;o-=6)s(8304);o>2&&(s(o-3<<5|8208),o=0)}for(;o--;)s(a);o=1,a=e[c]}return{c:r.subarray(0,i),n}},k=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},ee=function(e,t,n){var r=n.length,i=b(t+2);e[i]=r&255,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},te=function(e,n,o,s,c,l,u,d,f,p,m){w(n,m++,o),++c[256];for(var b=E(c,15),x=b.t,S=b.l,C=E(l,15),D=C.t,te=C.l,ne=O(x),A=ne.c,j=ne.n,M=O(D),N=M.c,P=M.n,F=new t(19),I=0;I<A.length;++I)++F[A[I]&31];for(var I=0;I<N.length;++I)++F[N[I]&31];for(var L=E(F,7),R=L.t,z=L.l,B=19;B>4&&!R[a[B-1]];--B);var V=p+5<<3,H=k(c,g)+k(l,_)+u,U=k(c,x)+k(l,D)+u+14+3*B+k(F,R)+2*F[16]+3*F[17]+7*F[18];if(f>=0&&V<=H&&V<=U)return ee(n,m,e.subarray(f,f+p));var W,G,K,q;if(w(n,m,1+(U<H)),m+=2,U<H){W=h(x,S,0),G=x,K=h(D,te,0),q=D;var re=h(R,z,0);w(n,m,j-257),w(n,m+5,P-1),w(n,m+10,B-4),m+=14;for(var I=0;I<B;++I)w(n,m+3*I,R[a[I]]);m+=3*B;for(var ie=[A,N],J=0;J<2;++J)for(var Y=ie[J],I=0;I<Y.length;++I){var X=Y[I]&31;w(n,m,re[X]),m+=R[X],X>15&&(w(n,m,Y[I]>>5&127),m+=Y[I]>>12)}}else W=v,G=g,K=y,q=_;for(var I=0;I<d;++I){var Z=s[I];if(Z>255){var X=Z>>18&31;T(n,m,W[X+257]),m+=G[X+257],X>7&&(w(n,m,Z>>23&31),m+=r[X]);var Q=Z&31;T(n,m,K[Q]),m+=q[Q],Q>3&&(T(n,m,Z>>5&8191),m+=i[Q])}else T(n,m,W[Z]),m+=G[Z]}return T(n,m,W[256]),m+G[256]},ne=/*#__PURE__*/ new n([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),A=/*#__PURE__*/ new e(0),j=function(a,o,s,c,u,f){var p=f.z||a.length,m=new e(c+p+5*(1+Math.ceil(p/7e3))+u),h=m.subarray(c,m.length-u),g=f.l,_=(f.r||0)&7;if(o){_&&(h[0]=f.r>>3);for(var v=ne[o-1],y=v>>13,S=v&8191,C=(1<<s)-1,w=f.p||new t(32768),T=f.h||new t(C+1),E=Math.ceil(s/3),D=2*E,O=function(e){return(a[e]^a[e+1]<<E^a[e+2]<<D)&C},k=new n(25e3),A=new t(288),j=new t(32),M=0,N=0,P=f.i||0,F=0,I=f.w||0,L=0;P+2<p;++P){var R=O(P),z=P&32767,B=T[R];if(w[z]=B,T[R]=z,I<=P){var V=p-P;if((M>7e3||F>24576)&&(V>423||!g)){_=te(a,h,0,k,A,j,N,F,L,P-L,_),F=M=N=0,L=P;for(var H=0;H<286;++H)A[H]=0;for(var H=0;H<30;++H)j[H]=0}var U=2,W=0,G=S,K=z-B&32767;if(V>2&&R==O(P-K))for(var q=Math.min(y,V)-1,re=Math.min(32767,P),ie=Math.min(258,V);K<=re&&--G&&z!=B;){if(a[P+U]==a[P+U-K]){for(var J=0;J<ie&&a[P+J]==a[P+J-K];++J);if(J>U){if(U=J,W=K,J>q)break;for(var Y=Math.min(K,J-2),X=0,H=0;H<Y;++H){var Z=P-K+H&32767,Q=Z-w[Z]&32767;Q>X&&(X=Q,B=Z)}}}z=B,B=w[z],K+=z-B&32767}if(W){k[F++]=268435456|l[U]<<18|d[W];var ae=l[U]&31,oe=d[W]&31;N+=r[ae]+i[oe],++A[257+ae],++j[oe],I=P+U,++M}else k[F++]=a[P],++A[a[P]]}}for(P=Math.max(P,I);P<p;++P)k[F++]=a[P],++A[a[P]];_=te(a,h,g,k,A,j,N,F,L,P-L,_),g||(f.r=_&7|h[_/8|0]<<3,_-=7,f.h=T,f.p=w,f.i=P,f.w=I)}else{for(var P=f.w||0;P<p+g;P+=65535){var se=P+65535;se>=p&&(h[_/8|0]=g,se=p),_=ee(h,_+1,a.subarray(P,se))}f.i=p}return x(m,0,c+b(_)+u)},M=/*#__PURE__*/ (function(){for(var e=/* @__PURE__ */ new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),N=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=M[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},P=function(){var e=1,t=0;return{p:function(n){for(var r=e,i=t,a=n.length|0,o=0;o!=a;){for(var s=Math.min(o+2655,a);o<s;++o)i+=r+=n[o];r=(r&65535)+15*(r>>16),i=(i&65535)+15*(i>>16)}e=r,t=i},d:function(){return e%=65521,t%=65521,(e&255)<<24|(e&65280)<<8|(t&255)<<8|t>>8}}},F=function(t,n,r,i,a){if(!a&&(a={l:1},n.dictionary)){var o=n.dictionary.subarray(-32768),s=new e(o.length+t.length);s.set(o),s.set(t,o.length),t=s,a.w=o.length}return j(t,n.level==null?6:n.level,n.mem==null?a.l?Math.ceil(Math.max(8,Math.min(13,Math.log(t.length)))*1.5):20:12+n.mem,r,i,a)},I=function(e,t){var n={};for(var r in e)n[r]=e[r];for(var r in t)n[r]=t[r];return n},L=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},R=function(e,t){var n=t.level,r=n==0?0:n<6?1:n==9?3:2;if(e[0]=120,e[1]=r<<6|(t.dictionary&&32),e[1]|=31-(e[0]<<8|e[1])%31,t.dictionary){var i=P();i.p(t.dictionary),L(e,2,i.d())}},z=/* @__PURE__ */ function(){function t(t,n){if(typeof t==`function`&&(n=t,t={}),this.ondata=n,this.o=t||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new e(98304),this.o.dictionary){var r=this.o.dictionary.subarray(-32768);this.b.set(r,32768-r.length),this.s.i=32768-r.length}}return t.prototype.p=function(e,t){this.ondata(F(e,this.o,0,0,this.s),t)},t.prototype.push=function(t,n){this.ondata||C(5),this.s.l&&C(4);var r=t.length+this.s.z;if(r>this.b.length){if(r>2*this.b.length-32768){var i=new e(r&-32768);i.set(this.b.subarray(0,this.s.z)),this.b=i}var a=this.b.length-this.s.z;this.b.set(t.subarray(0,a),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(t.subarray(a),32768),this.s.z=t.length-a+32768,this.s.i=32766,this.s.w=32768}else this.b.set(t,this.s.z),this.s.z+=t.length;this.s.l=n&1,(this.s.z>this.s.w+8191||n)&&(this.p(this.b,n||!1),this.s.w=this.s.i,this.s.i-=2),n&&(this.s=this.o={},this.b=A)},t.prototype.flush=function(t){if(this.ondata||C(5),this.s.l&&C(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2,t){var n=new e(6);n[0]=this.s.r>>3;var r=ee(n,this.s.r,A);this.s.r=0,this.ondata(n.subarray(0,r>>3),!1)}},t}(),B=/* @__PURE__ */ function(){function e(e,t){this.c=P(),this.v=1,z.call(this,e,t)}return e.prototype.push=function(e,t){this.c.p(e),z.prototype.push.call(this,e,t)},e.prototype.p=function(e,t){var n=F(e,this.o,this.v&&(this.o.dictionary?6:2),t&&4,this.s);this.v&&=(R(n,this.o),0),t&&L(n,n.length-4,this.c.d()),this.ondata(n,t)},e.prototype.flush=function(e){z.prototype.flush.call(this,e)},e}(),V=typeof TextEncoder<`u`&&/*#__PURE__*/ new TextEncoder,H=typeof TextDecoder<`u`&&/*#__PURE__*/ new TextDecoder;try{H.decode(A,{stream:!0})}catch{}function U(t,n){if(n){for(var r=new e(t.length),i=0;i<t.length;++i)r[i]=t.charCodeAt(i);return r}if(V)return V.encode(t);for(var a=t.length,o=new e(t.length+(t.length>>1)),s=0,c=function(e){o[s++]=e},i=0;i<a;++i){if(s+5>o.length){var l=new e(s+8+(a-i<<1));l.set(o),o=l}var u=t.charCodeAt(i);u<128||n?c(u):u<2048?(c(192|u>>6),c(128|u&63)):u>55295&&u<57344?(u=65536+(u&0xffc00)|t.charCodeAt(++i)&1023,c(240|u>>18),c(128|u>>12&63),c(128|u>>6&63),c(128|u&63)):(c(224|u>>12),c(128|u>>6&63),c(128|u&63))}return x(o,0,s)}var W=function(e){var t=0;if(e)for(var n in e){var r=e[n].length;r>65535&&C(9),t+=r+4}return t},G=function(e,t,n,r,i,a,o,s){var c=r.length,l=n.extra,u=s&&s.length,d=W(l);L(e,t,o==null?67324752:33639248),t+=4,o!=null&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(a<0&&8),e[t++]=i&&8,e[t++]=n.compression&255,e[t++]=n.compression>>8;var f=new Date(n.mtime==null?Date.now():n.mtime),p=f.getFullYear()-1980;if((p<0||p>119)&&C(10),L(e,t,p<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),t+=4,a!=-1&&(L(e,t,n.crc),L(e,t+4,a<0?-a-2:a),L(e,t+8,n.size)),L(e,t+12,c),L(e,t+14,d),t+=16,o!=null&&(L(e,t,u),L(e,t+6,n.attrs),L(e,t+10,o),t+=14),e.set(r,t),t+=c,d)for(var m in l){var h=l[m],g=h.length;L(e,t,+m),L(e,t+2,g),e.set(h,t+4),t+=4+g}return u&&(e.set(s,t),t+=u),t},K=function(e,t,n,r,i){L(e,t,0x6054b50),L(e,t+8,n),L(e,t+10,n),L(e,t+12,r),L(e,t+16,i)},q=/* @__PURE__ */ function(){function e(e){this.filename=e,this.c=N(),this.size=0,this.compression=0}return e.prototype.process=function(e,t){this.ondata(null,e,t)},e.prototype.push=function(e,t){this.ondata||C(5),this.c.p(e),this.size+=e.length,t&&(this.crc=this.c.d()),this.process(e,t||!1)},e}(),re=/* @__PURE__ */ function(){function t(e){this.ondata=e,this.u=[],this.d=1}return t.prototype.add=function(t){var n=this;if(this.ondata||C(5),this.d&2)this.ondata(C(4+(this.d&1)*8,0,1),null,!1);else{var r=U(t.filename),i=r.length,a=t.comment,o=a&&U(a),s=i!=t.filename.length||o&&a.length!=o.length,c=i+W(t.extra)+30;i>65535&&this.ondata(C(11,0,1),null,!1);var l=new e(c);G(l,0,t,r,s,-1);var u=[l],d=function(){for(var e=0,t=u;e<t.length;e++){var r=t[e];n.ondata(null,r,!1)}u=[]},f=this.d;this.d=0;var p=this.u.length,m=I(t,{f:r,u:s,o,t:function(){t.terminate&&t.terminate()},r:function(){if(d(),f){var e=n.u[p+1];e?e.r():n.d=1}f=1}}),h=0;t.ondata=function(r,i,a){if(r)n.ondata(r,i,a),n.terminate();else if(h+=i.length,u.push(i),a){var o=new e(16);L(o,0,0x8074b50),L(o,4,t.crc),L(o,8,h),L(o,12,t.size),u.push(o),m.c=h,m.b=c+h+16,m.crc=t.crc,m.size=t.size,f&&m.r(),f=1}else f&&d()},this.u.push(m)}},t.prototype.end=function(){var e=this;this.d&2?this.ondata(C(4+(this.d&1)*8,0,1),null,!0):(this.d?this.e():this.u.push({r:function(){e.d&1&&(e.u.splice(-1,1),e.e())},t:function(){}}),this.d=3)},t.prototype.e=function(){for(var t=0,n=0,r=0,i=0,a=this.u;i<a.length;i++){var o=a[i];r+=46+o.f.length+W(o.extra)+(o.o?o.o.length:0)}for(var s=new e(r+22),c=0,l=this.u;c<l.length;c++){var o=l[c];G(s,t,o,o.f,o.u,-o.c-2,n,o.o),t+=46+o.f.length+W(o.extra)+(o.o?o.o.length:0),n+=o.b}K(s,t,this.u.length,r,n),this.ondata(null,s,!0),this.d=2},t.prototype.terminate=function(){for(var e=0,t=this.u;e<t.length;e++)t[e].t();this.d=2},t}(),ie=new URL(`marzipano-Cw9N1CAp.js`,import.meta.url).href,J=new URL(`geologica-latin-wght-normal-BBL8hQxZ.woff2`,import.meta.url).href,Y=`Copyright 2020 The Geologica Project Authors (https://github.com/googlefonts/geologica)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
`,X=`
                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
`;const Z={equirectangular:0,cylindrical:1,rectilinear:2,mercator:3,stereographic:4},Q=Math.PI/2,ae=Math.PI/180*85;function oe(e,t){let[n,r,i]=t;switch(e){case`equirectangular`:return[Math.atan2(n,i),Math.asin(Math.max(-1,Math.min(1,r)))];case`cylindrical`:{let e=Math.hypot(n,i);return e<1e-9?null:[Math.atan2(n,i),r/e]}case`mercator`:{let e=Math.asin(Math.max(-1,Math.min(1,r)));return Math.abs(e)>ae+.05?null:[Math.atan2(n,i),Math.asinh(Math.tan(e))]}case`rectilinear`:return i<=1e-6?null:[n/i,r/i];case`stereographic`:return 1+i<1e-6?null:[2*n/(1+i),2*r/(1+i)]}}const se=e=>e===`equirectangular`||e===`cylindrical`||e===`mercator`;function ce(e){switch(e){case`equirectangular`:return{x0:-Math.PI,x1:Math.PI,y0:-Q,y1:Q};case`cylindrical`:return{x0:-Math.PI,x1:Math.PI,y0:-Math.tan(Math.PI/180*60),y1:Math.tan(Math.PI/180*60)};case`mercator`:return{x0:-Math.PI,x1:Math.PI,y0:-Math.asinh(Math.tan(ae)),y1:Math.asinh(Math.tan(ae))};case`rectilinear`:return{x0:-1.5,x1:1.5,y0:-1,y1:1};case`stereographic`:return{x0:-4,x1:4,y0:-4,y1:4}}}function le(e,t){let n=Array(9);for(let r=0;r<3;r++)for(let i=0;i<3;i++)n[r*3+i]=e[r*3]*t[i]+e[r*3+1]*t[3+i]+e[r*3+2]*t[6+i];return n}const ue=e=>[e[0],e[3],e[6],e[1],e[4],e[7],e[2],e[5],e[8]],de=(e,t)=>[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]],fe=(e,t)=>[e[0]*t[0]+e[3]*t[1]+e[6]*t[2],e[1]*t[0]+e[4]*t[1]+e[7]*t[2],e[2]*t[0]+e[5]*t[1]+e[8]*t[2]];function pe(e,t,n){return[e[0],t[0],n[0],e[1],t[1],n[1],e[2],t[2],n[2]]}function me(e){let[t,n,r,i]=e;return[1-2*(n*n+r*r),2*(t*n-r*i),2*(t*r+n*i),2*(t*n+r*i),1-2*(t*t+r*r),2*(n*r-t*i),2*(t*r-n*i),2*(n*r+t*i),1-2*(t*t+n*n)]}const he=`
// Returns false when (X, Y) has no direction in this projection.
bool inverseProjection(int kind, float X, float Y, out vec3 d) {
  if (kind == 0) { // equirectangular
    if (Y < -1.5707963 || Y > 1.5707963) return false;
    float c = cos(Y);
    d = vec3(sin(X) * c, sin(Y), cos(X) * c);
    return true;
  } else if (kind == 1) { // cylindrical
    float lat = atan(Y);
    float c = cos(lat);
    d = vec3(sin(X) * c, sin(lat), cos(X) * c);
    return true;
  } else if (kind == 2) { // rectilinear
    d = normalize(vec3(X, Y, 1.0));
    return true;
  } else if (kind == 3) { // mercator
    float e = exp(Y);
    float lat = atan(0.5 * (e - 1.0 / e));
    float c = cos(lat);
    d = vec3(sin(X) * c, sin(lat), cos(X) * c);
    return true;
  } else { // stereographic
    float r2 = X * X + Y * Y;
    float k = 4.0 + r2;
    d = vec3(4.0 * X / k, 4.0 * Y / k, (4.0 - r2) / k);
    return true;
  }
}
`,ge=`
uniform int uProj;
uniform vec4 uRect;      // x0, x1, y0, y1 of the full output in projection units
uniform vec2 uFull;      // full output size, pixels
uniform vec2 uOffset;    // this target's top-left in full-output pixels
uniform vec2 uSize;      // this target's size, pixels
uniform mat3 uPano;      // panorama frame -> world
uniform mat3 uWorldToCam;
uniform vec3 uLens;      // focal px, k1, k2
uniform vec4 uImg;       // cx, cy, width, height (original pixels)
uniform float uWeight;   // blend weight (opacity)
uniform vec4 uDraw;      // editor: x0, x1, y0, y1 of the region drawn (one turn); exports leave it unbounded
`,_e=`
// Radial distortion inverse, mirroring maxDistortedRadius2 and distortedRadius in
// src/engine/camera/model.ts: solve r (1 + k1 r^2 + k2 r^4) = ru on the monotonic branch only, so
// rays past the fold (no pixel) are rejected instead of drawing ghost copies of the image.
float foldRadius2(float k1, float k2) {
  if (abs(k2) < 1e-12) return k1 < 0.0 ? -1.0 / (3.0 * k1) : 1e30;
  float disc = 9.0 * k1 * k1 - 20.0 * k2;
  if (disc < 0.0) return 1e30;
  float q = sqrt(disc);
  float a = (-3.0 * k1 - q) / (10.0 * k2);
  float b = (-3.0 * k1 + q) / (10.0 * k2);
  float s = 1e30;
  if (a > 0.0) s = min(s, a);
  if (b > 0.0) s = min(s, b);
  return s;
}
float distortResidual(float r, float k1, float k2, float ru) {
  float r2 = r * r;
  return r * (1.0 + k1 * r2 + k2 * r2 * r2) - ru;
}
/** Distorted radius for undistorted radius ru, or -1 when the lens model sees no such ray. */
float distortedRadius(float k1, float k2, float ru) {
  if (ru <= 0.0) return 0.0;
  float s = foldRadius2(k1, k2);
  float lo = 0.0;
  float hi;
  if (s < 1e29) {
    hi = sqrt(s);
    if (distortResidual(hi, k1, k2, ru) < 0.0) return -1.0;
  } else {
    hi = max(ru, 1.0);
    for (int i = 0; i < 24; i++) {
      if (distortResidual(hi, k1, k2, ru) >= 0.0) break;
      hi *= 2.0;
    }
  }
  float r = min(ru, hi);
  for (int i = 0; i < 16; i++) {
    float fr = distortResidual(r, k1, k2, ru);
    // Converged (to float precision): stop. Without this, an exact root makes the bracket test
    // below fail and the next step jumps to the bracket's midpoint, scattering pixels off their
    // true positions (speckled edges).
    if (abs(fr) <= 1e-6 * max(ru, 1.0)) break;
    if (fr > 0.0) hi = r; else lo = r;
    float r2 = r * r;
    float n = r - fr / (1.0 + 3.0 * k1 * r2 + 5.0 * k2 * r2 * r2);
    r = (n >= lo && n <= hi) ? n : 0.5 * (lo + hi);
  }
  return r;
}
bool sourcePixel(out vec2 px, out vec3 world) {
  vec2 fc = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y) + uOffset;
  float X = uRect.x + fc.x / uFull.x * (uRect.y - uRect.x);
  float Y = uRect.w - fc.y / uFull.y * (uRect.w - uRect.z);
  vec3 d;
  bool ok = inverseProjection(uProj, X, Y, d);
  world = uPano * d;
  vec3 c = uWorldToCam * world;
  float z = max(c.z, 1e-6);
  vec2 xu = vec2(c.x / z, -c.y / z);
  float ru = length(xu);
  float rd = distortedRadius(uLens.y, uLens.z, ru);
  vec2 xd = ru > 0.0 ? xu * (rd / ru) : xu;
  px = xd * uLens.x + uImg.xy;
  bool inDraw = X >= uDraw.x && X <= uDraw.y && Y >= uDraw.z && Y <= uDraw.w;
  return ok && inDraw && rd >= 0.0 && c.z > 1e-4 && px.x >= 0.0 && px.y >= 0.0 && px.x <= uImg.z && px.y <= uImg.w;
}
// How central a source pixel is: 1 at the image centre, 0 at its edges.
float centrality(vec2 px) {
  vec2 e = min(px, uImg.zw - px) / (uImg.zw * 0.5);
  return clamp(e.x * e.y, 0.0, 1.0);
}
`,ve=`#version 300 es
precision highp float;
${ge}
out vec4 outScore;
${he}
${_e}
void main() {
  vec2 px;
  vec3 world;
  if (!sourcePixel(px, world) || uWeight <= 0.0) discard;
  outScore = vec4(centrality(px) * uWeight, 0.0, 0.0, 1.0);
}`,ye=`#version 300 es
precision highp float;
${ge}
uniform vec3 uGain;      // linear-light multiplier per channel
uniform vec3 uVignette;  // log falloff a r^2 + b r^4 + c r^6 (r = 1 at the corners), divided out
uniform float uFeatherPow;
uniform int uSeams;      // 1: seams (best image wins, narrow transition), 0: feather everything
uniform float uSharpness; // seams: 1 / transition width in centrality units
uniform sampler2D uScore; // seams: max centrality per pixel
uniform sampler2D uTex;
uniform int uUseSeamMap;  // seams: a content-aware seam map is bound and current
uniform sampler2D uSeamMap; // R8: owner image index + 1 per cell, world equirectangular
uniform highp sampler2DArray uLowSeamMap; // filtered binary ownership, one layer per image
uniform vec2 uSeamSize;
uniform float uSeamIndex;  // this image's index in the seam map, -1 if absent
uniform float uLowLod;     // mip level of the low band (~48 px across the image)
uniform vec2 uLowTexel;   // one low-band texel in uv
layout(location = 0) out vec4 outColor;  // sum w*rgb, sum w   (seams: the detail band)
layout(location = 1) out vec4 outStats;  // sum w*luma^2, count
layout(location = 2) out vec4 outLow;    // seams: sum wf*low, sum wf (the low band, feathered)
${he}
${_e}
// Catmull-Rom bicubic from level 0 in 9 bilinear taps (the weights of the middle pair are
// folded into one tap). Sharper than bilinear at ~1:1, which averages neighbouring pixels.
vec4 sampleBicubic(sampler2D tex, vec2 uv, vec2 size) {
  vec2 p = uv * size;
  vec2 t1 = floor(p - 0.5) + 0.5;
  vec2 f = p - t1;
  vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
  vec2 w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
  vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f));
  vec2 w3 = f * f * (-0.5 + 0.5 * f);
  vec2 w12 = w1 + w2;
  vec2 t0 = (t1 - 1.0) / size;
  vec2 t3 = (t1 + 2.0) / size;
  vec2 t12 = (t1 + w2 / w12) / size;
  vec4 r = vec4(0.0);
  r += textureLod(tex, vec2(t0.x, t0.y), 0.0) * w0.x * w0.y;
  r += textureLod(tex, vec2(t12.x, t0.y), 0.0) * w12.x * w0.y;
  r += textureLod(tex, vec2(t3.x, t0.y), 0.0) * w3.x * w0.y;
  r += textureLod(tex, vec2(t0.x, t12.y), 0.0) * w0.x * w12.y;
  r += textureLod(tex, vec2(t12.x, t12.y), 0.0) * w12.x * w12.y;
  r += textureLod(tex, vec2(t3.x, t12.y), 0.0) * w3.x * w12.y;
  r += textureLod(tex, vec2(t0.x, t3.y), 0.0) * w0.x * w3.y;
  r += textureLod(tex, vec2(t12.x, t3.y), 0.0) * w12.x * w3.y;
  r += textureLod(tex, vec2(t3.x, t3.y), 0.0) * w3.x * w3.y;
  return max(r, vec4(0.0));
}

// Narrow ownership filter for detail. The low band uses separately prefiltered masks below;
// skipping cells in this filter creates visible brightness steps in smooth skies.
float seamShare(vec3 world) {
  float lon = atan(world.x, world.z);
  float lat = asin(clamp(world.y, -1.0, 1.0));
  vec2 g = vec2((lon + 3.14159265) / 6.28318531 * uSeamSize.x - 0.5, (1.57079633 - lat) / 3.14159265 * uSeamSize.y - 0.5);
  ivec2 c = ivec2(floor(g + 0.5));
  ivec2 size = ivec2(uSeamSize);
  float own = 0.0, total = 0.0;
  for (int dy = -2; dy <= 2; dy++) {
    for (int dx = -2; dx <= 2; dx++) {
      float wgt = float(3 - abs(dx)) * float(3 - abs(dy));
      ivec2 q = ivec2(((c.x + dx) % size.x + size.x) % size.x, clamp(c.y + dy, 0, size.y - 1));
      float label = floor(texelFetch(uSeamMap, q, 0).r * 255.0 + 0.5) - 1.0;
      own += abs(label - uSeamIndex) < 0.5 ? wgt : 0.0;
      total += wgt;
    }
  }
  return own / total;
}
float lowSeamShare(vec3 world) {
  if (uSeamIndex < 0.0 || uSeamIndex >= float(textureSize(uLowSeamMap, 0).z)) return 0.0;
  float lon = atan(world.x, world.z);
  float lat = asin(clamp(world.y, -1.0, 1.0));
  return texture(uLowSeamMap, vec3((lon + 3.14159265) / 6.28318531, (1.57079633 - lat) / 3.14159265, uSeamIndex)).r;
}
void main() {
  vec2 px;
  vec3 world;
  bool covered = sourcePixel(px, world);
  vec2 uv = px / uImg.zw;
  // Gradients before any branch so mipmapping stays defined.
  vec2 gx = dFdx(uv), gy = dFdy(uv);
  if (!covered) discard;
  // Resampling: bicubic where the source is magnified or near 1:1 (export at source resolution,
  // zoomed-in views); mipmapped trilinear where it is shrunk, to avoid aliasing; a blend between.
  vec2 texSize = vec2(textureSize(uTex, 0));
  float rho = max(length(gx * texSize), length(gy * texSize));
  float shrink = smoothstep(1.1, 1.8, rho);
  vec4 s = shrink < 1.0 ? sampleBicubic(uTex, uv, texSize) : vec4(0.0);
  if (shrink > 0.0) s = mix(s, textureGrad(uTex, uv, gx, gy), shrink);
  float c = centrality(px);
  float w;
  float fallback = 1.0;
  if (uSeams == 1) {
    float best = texelFetch(uScore, ivec2(gl_FragCoord.xy), 0).r;
    // 1 for the most central image here, falling off fast for the others: a seam with a
    // narrow, smooth transition instead of an average of every overlapping photo.
    fallback = exp(uSharpness * (c * uWeight - best));
    if (uUseSeamMap == 1) {
      // Content-aware: the seam map decides; the centrality seam only fills cells nobody owns.
      w = (seamShare(world) + 1e-3 * fallback) * s.a + 1e-7;
    } else {
      w = fallback * s.a + 1e-7;
    }
    if (uWeight <= 0.0) w = 0.0;
  } else {
    w = pow(c, uFeatherPow) * uWeight * s.a + 1e-7;
  }
  // Normalised squared radius (1 at the corners), as radius2() in engine/blending/photometric.ts.
  vec2 dc = px - uImg.xy;
  float r2 = dot(dc, dc) / dot(0.5 * uImg.zw, 0.5 * uImg.zw);
  vec3 corr = uGain * exp(-(uVignette.x * r2 + uVignette.y * r2 * r2 + uVignette.z * r2 * r2 * r2));
  vec3 lin = s.rgb * corr;
  float l = dot(lin, vec3(0.2126, 0.7152, 0.0722));
  outStats = vec4(w * l * l, 1.0, 0.0, 0.0);
  if (uSeams == 1) {
    // Two-band blending (Burt & Adelson; Brown & Lowe use two bands): the detail band follows the
    // seam, the low band (the image blurred to ~1/48 of its width, from the mipmaps) is feathered
    // across the whole overlap, so glare and leftover exposure differences fade out instead of
    // stepping at the seam, while detail stays sharp.
    vec3 low = 0.25 * (
      textureLod(uTex, uv + vec2(-0.5, -0.5) * uLowTexel, uLowLod).rgb +
      textureLod(uTex, uv + vec2(0.5, -0.5) * uLowTexel, uLowLod).rgb +
      textureLod(uTex, uv + vec2(-0.5, 0.5) * uLowTexel, uLowLod).rgb +
      textureLod(uTex, uv + vec2(0.5, 0.5) * uLowTexel, uLowLod).rgb) * corr;
    // Low-band weight: like multiband blending, the low band mixes only in a zone around each seam
    // (ownership blurred over about ±3 degrees), not across the whole overlap, so a neighbour's
    // brightness cannot bleed far into an area it does not own (haze where content disagrees).
    float wf;
    if (uUseSeamMap == 1) wf = (lowSeamShare(world) + 1e-3 * fallback) * max(uWeight, 0.0) * s.a + 1e-7;
    else wf = pow(fallback, 0.15) * max(uWeight, 0.0) * s.a + 1e-7;
    outColor = vec4((lin - low) * w, w);
    outLow = vec4(low * wf, wf);
  } else {
    outColor = vec4(lin * w, w);
    outLow = vec4(0.0);
  }
}`,be=`#version 300 es
precision highp float;
uniform sampler2D uColor;
uniform sampler2D uStats;
uniform sampler2D uLow;
uniform int uMode;        // 0 blend, 1 overlap difference
uniform vec4 uBackground; // straight alpha
uniform int uChecker;
uniform float uDiffGain;
uniform vec4 uDrawPx;    // editor: the drawn region in gl_FragCoord pixels (x0, x1, y0, y1); outside it, uOutside
uniform vec4 uOutside;
// Zenith/nadir cap (see CapSettings): a disc around a pole of the panorama frame, drawn last.
uniform int uCapOn;
uniform mat3 uCapFrame;   // world -> panorama frame
uniform float uCapDir;    // +1 top, -1 bottom
uniform float uCapRadius; // radians from the pole
uniform sampler2D uCapTex;
${ge}
out vec4 outColor;
${he}
vec3 toSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}
// The cap's colour here (straight alpha, linear light), transparent outside it. Azimuthal mapping:
// the pole is the texture's centre and the cap radius its edge; looking up (or down) from heading 0
// the texture reads upright and unmirrored.
vec4 capColour() {
  vec2 fc = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y) + uOffset;
  float X = uRect.x + fc.x / uFull.x * (uRect.y - uRect.x);
  float Y = uRect.w - fc.y / uFull.y * (uRect.w - uRect.z);
  vec3 d;
  bool ok = inverseProjection(uProj, X, Y, d);
  vec3 p = uCapFrame * (uPano * d);
  float t = acos(clamp(p.y * uCapDir, -1.0, 1.0));
  float s = length(p.xz);
  vec2 az = s > 1e-7 ? p.xz / s : vec2(0.0);
  vec2 uv = 0.5 + 0.5 * (t / uCapRadius) * vec2(az.x, uCapDir * az.y);
  vec4 c = texture(uCapTex, uv);
  return ok && t <= uCapRadius ? c : vec4(0.0);
}
void main() {
  if (gl_FragCoord.x < uDrawPx.x || gl_FragCoord.x > uDrawPx.y || gl_FragCoord.y < uDrawPx.z || gl_FragCoord.y > uDrawPx.w) { outColor = uOutside; return; }
  vec4 cap = uCapOn == 1 ? capColour() : vec4(0.0);
  ivec2 p = ivec2(gl_FragCoord.xy);
  vec4 a = texelFetch(uColor, p, 0);
  vec4 base;
  if (a.a <= 1e-5) {
    if (uChecker == 1) {
      float k = mod(floor(gl_FragCoord.x / 12.0) + floor(gl_FragCoord.y / 12.0), 2.0);
      base = vec4(vec3(mix(0.075, 0.105, k)), 1.0);
    } else base = uBackground;
  } else {
    vec4 lo = texelFetch(uLow, p, 0);
    vec3 lin = max(a.rgb / a.a + (lo.a > 1e-6 ? lo.rgb / lo.a : vec3(0.0)), vec3(0.0));
    if (uMode == 1) {
      vec4 s = texelFetch(uStats, p, 0);
      float mean = dot(lin, vec3(0.2126, 0.7152, 0.0722));
      float sd = sqrt(max(s.x / a.a - mean * mean, 0.0));
      vec3 b = vec3(toSrgb(vec3(mean)).r * 0.45);
      float hot = clamp(sd * uDiffGain, 0.0, 1.0);
      vec3 tint = s.y > 1.5 ? mix(vec3(0.16, 0.35, 0.45), vec3(1.0, 0.33, 0.18), hot) : vec3(0.0);
      outColor = vec4(b + tint * (s.y > 1.5 ? 0.75 : 0.0), 1.0);
      return;
    }
    base = vec4(toSrgb(lin), 1.0);
  }
  // Over everything, including the uncovered hole it exists to hide.
  outColor = vec4(mix(base.rgb, toSrgb(cap.rgb), cap.a), base.a + cap.a * (1.0 - base.a));
}`;function xe(e,t,n){let r=Math.ceil(t/4),i=Math.ceil(n/4),a=1;for(let t of e)a=Math.max(a,t);let o=new Uint8Array(r*i*a),s=new Float32Array(r*i),c=new Float32Array(r*i),l=e=>(e%r+r)%r;for(let u=0;u<a;u++){for(let a=0;a<i;a++)for(let i=0;i<r;i++){let o=0,c=0;for(let r=a*4;r<Math.min(n,(a+1)*4);r++)for(let n=i*4;n<Math.min(t,(i+1)*4);n++)o+=+(e[r*t+n]===u+1),c++;s[a*r+i]=o/c}for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=0;for(let i=-3;i<=3;i++)n+=(4-Math.abs(i))*s[e*r+l(t+i)];c[e*r+t]=n/16}for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=0;for(let a=-3;a<=3;a++)n+=(4-Math.abs(a))*c[Math.max(0,Math.min(i-1,e+a))*r+t];o[(u*i+e)*r+t]=Math.round(255*n/16)}}return{data:o,width:r,height:i,layers:a}}function Se(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(`Shader: ${e.getShaderInfoLog(r)}`);return r}function Ce(e,t){let n=e.createProgram();if(e.attachShader(n,Se(e,e.VERTEX_SHADER,`#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`)),e.attachShader(n,Se(e,e.FRAGMENT_SHADER,t)),e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))throw Error(`Program: ${e.getProgramInfoLog(n)}`);let r=/* @__PURE__ */ new Map;return{p:n,u:t=>(r.has(t)||r.set(t,e.getUniformLocation(n,t)),r.get(t))}}var we=class{gl;maxTextureSize;accum;score;resolve;vao;textures=/* @__PURE__ */ new Map;fbo=null;anisotropy=null;seamTex=null;capTex=null;constructor(e){if(this.gl=e,!e.getExtension(`EXT_color_buffer_float`)&&!e.getExtension(`EXT_color_buffer_half_float`))throw Error(`This GPU cannot render to floating-point targets (EXT_color_buffer_float), which blending needs.`);e.getExtension(`OES_texture_float_linear`);let t=e.getExtension(`EXT_texture_filter_anisotropic`);t&&(this.anisotropy={ext:t,max:e.getParameter(t.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}),this.maxTextureSize=e.getParameter(e.MAX_TEXTURE_SIZE),this.accum=Ce(e,ye),this.score=Ce(e,ve),this.resolve=Ce(e,be),this.vao=e.createVertexArray()}get textureBytes(){let e=0;for(let t of this.textures.values())e+=t.bytes;return e}hasTexture(e){return this.textures.has(e)}setTexture(e,t){let n=this.gl;this.deleteTexture(e);let r=n.createTexture();n.bindTexture(n.TEXTURE_2D,r),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),n.texImage2D(n.TEXTURE_2D,0,n.SRGB8_ALPHA8,n.RGBA,n.UNSIGNED_BYTE,t),n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),this.anisotropy&&n.texParameterf(n.TEXTURE_2D,this.anisotropy.ext.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,this.anisotropy.max)),this.textures.set(e,{tex:r,width:t.width,height:t.height,bytes:Math.round(t.width*t.height*4*1.34)})}setCapTexture(e){let t=this.gl;if(this.capTex&&=(t.deleteTexture(this.capTex),null),!e)return;let n=t.createTexture();t.bindTexture(t.TEXTURE_2D,n),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.NONE),t.texImage2D(t.TEXTURE_2D,0,t.SRGB8_ALPHA8,t.RGBA,t.UNSIGNED_BYTE,e),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),this.capTex=n}get hasCapTexture(){return!!this.capTex}setSeamMap(e,t=0,n=0){let r=this.gl;if(this.seamTex&&=(r.deleteTexture(this.seamTex.tex),r.deleteTexture(this.seamTex.low),null),!e)return;let i=r.createTexture();r.bindTexture(r.TEXTURE_2D,i),r.pixelStorei(r.UNPACK_ALIGNMENT,1),r.texImage2D(r.TEXTURE_2D,0,r.R8,t,n,0,r.RED,r.UNSIGNED_BYTE,e),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST);let a=xe(e,t,n),o=r.createTexture();r.bindTexture(r.TEXTURE_2D_ARRAY,o),r.pixelStorei(r.UNPACK_ALIGNMENT,1),r.texImage3D(r.TEXTURE_2D_ARRAY,0,r.R8,a.width,a.height,a.layers,0,r.RED,r.UNSIGNED_BYTE,a.data),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_WRAP_S,r.REPEAT),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),this.seamTex={tex:i,low:o,w:t,h:n}}get hasSeamMap(){return!!this.seamTex}deleteTexture(e){let t=this.textures.get(e);t&&(this.gl.deleteTexture(t.tex),this.textures.delete(e))}target(e,t){let n=this.gl;if(this.fbo&&this.fbo.w===e&&this.fbo.h===t)return this.fbo;this.deleteTargets();let r=()=>{let r=n.createTexture();return n.bindTexture(n.TEXTURE_2D,r),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA16F,e,t),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),r},i=r(),a=r(),o=r(),s=n.createFramebuffer();if(n.bindFramebuffer(n.FRAMEBUFFER,s),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,i,0),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT1,n.TEXTURE_2D,a,0),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT2,n.TEXTURE_2D,o,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)throw Error(`Accumulation framebuffer incomplete`);let c=r(),l=n.createFramebuffer();if(n.bindFramebuffer(n.FRAMEBUFFER,l),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,c,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)throw Error(`Seam framebuffer incomplete`);return this.fbo={fb:s,color:i,stats:a,low:o,scoreFb:l,scoreTex:c,w:e,h:t},this.fbo}deleteTargets(){let e=this.gl;this.fbo&&=(e.deleteFramebuffer(this.fbo.fb),e.deleteFramebuffer(this.fbo.scoreFb),e.deleteTexture(this.fbo.color),e.deleteTexture(this.fbo.stats),e.deleteTexture(this.fbo.low),e.deleteTexture(this.fbo.scoreTex),null)}setGeometry(e,t){let n=this.gl;n.uniform1i(e.u(`uProj`),Z[t.projection]),n.uniform4f(e.u(`uRect`),t.rect.x0,t.rect.x1,t.rect.y0,t.rect.y1),n.uniform2f(e.u(`uFull`),t.fullWidth,t.fullHeight),n.uniform2f(e.u(`uOffset`),t.offsetX,t.offsetY),n.uniform2f(e.u(`uSize`),t.width,t.height),n.uniformMatrix3fv(e.u(`uPano`),!1,ue(t.pano));let r=t.drawRect;n.uniform4f(e.u(`uDraw`),r?.x0??-1e9,r?.x1??1e9,r?.y0??-1e9,r?.y1??1e9)}setImage(e,t){let n=this.gl;n.uniformMatrix3fv(e.u(`uWorldToCam`),!1,Array.from(t.R)),n.uniform3f(e.u(`uLens`),t.lens.focalPx,t.lens.k1,t.lens.k2),n.uniform4f(e.u(`uImg`),t.lens.width/2+t.lens.dx,t.lens.height/2+t.lens.dy,t.lens.width,t.lens.height),n.uniform1f(e.u(`uWeight`),t.weight)}usesSeams(e){return e.seams&&e.mode!==`difference`}scorePass(e,t,n){let r=this.gl,i=this.target(t.width,t.height);r.bindVertexArray(this.vao),r.bindFramebuffer(r.FRAMEBUFFER,i.scoreFb),r.drawBuffers([r.COLOR_ATTACHMENT0]),r.viewport(0,0,t.width,t.height),n&&r.clearBufferfv(r.COLOR,0,[0,0,0,0]),r.enable(r.BLEND),r.blendEquation(r.MAX);let a=this.score;r.useProgram(a.p),this.setGeometry(a,t);for(let t of e)t.weight<=0||(this.setImage(a,t),r.drawArrays(r.TRIANGLES,0,3));r.blendEquation(r.FUNC_ADD),r.disable(r.BLEND),r.bindVertexArray(null)}render(e,t,n=null){this.usesSeams(t)&&this.scorePass(e.filter(e=>this.textures.has(e.textureKey)),t,!0),this.accumulate(e,t,!0),this.resolveTo(t,n)}accumulate(e,t,n){let r=this.gl,i=this.target(t.width,t.height);r.bindVertexArray(this.vao),r.bindFramebuffer(r.FRAMEBUFFER,i.fb),r.drawBuffers([r.COLOR_ATTACHMENT0,r.COLOR_ATTACHMENT1,r.COLOR_ATTACHMENT2]),r.viewport(0,0,t.width,t.height),n&&(r.clearBufferfv(r.COLOR,0,[0,0,0,0]),r.clearBufferfv(r.COLOR,1,[0,0,0,0]),r.clearBufferfv(r.COLOR,2,[0,0,0,0])),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE),r.blendEquation(r.FUNC_ADD);let a=this.accum;r.useProgram(a.p),this.setGeometry(a,t),r.uniform1f(a.u(`uFeatherPow`),t.featherPow),r.uniform1i(a.u(`uSeams`),+!!this.usesSeams(t)),r.uniform1f(a.u(`uSharpness`),t.seamSharpness),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,i.scoreTex),r.uniform1i(a.u(`uScore`),1);let o=this.usesSeams(t)&&!!t.seamMap&&!!this.seamTex;r.uniform1i(a.u(`uUseSeamMap`),+!!o),r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,o?this.seamTex.tex:i.scoreTex),r.uniform1i(a.u(`uSeamMap`),2),r.uniform2f(a.u(`uSeamSize`),this.seamTex?.w??1,this.seamTex?.h??1),r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D_ARRAY,this.seamTex?.low??null),r.uniform1i(a.u(`uLowSeamMap`),3),r.uniform1i(a.u(`uTex`),0),r.activeTexture(r.TEXTURE0);for(let t of e){let e=this.textures.get(t.textureKey);if(!e||t.weight<=0)continue;r.bindTexture(r.TEXTURE_2D,e.tex),this.setImage(a,t);let n=Math.max(0,Math.log2(e.width/48));r.uniform1f(a.u(`uLowLod`),n),r.uniform2f(a.u(`uLowTexel`),2**n/e.width,2**n/e.height),r.uniform3f(a.u(`uGain`),t.gain[0],t.gain[1],t.gain[2]);let i=t.lens.vignette??[0,0,0];r.uniform3f(a.u(`uVignette`),i[0],i[1],i[2]),r.uniform1f(a.u(`uSeamIndex`),t.seamIndex??-1),r.drawArrays(r.TRIANGLES,0,3)}r.disable(r.BLEND),r.bindVertexArray(null)}resolveTo(e,t){let n=this.gl,r=this.target(e.width,e.height);n.bindVertexArray(this.vao),n.bindFramebuffer(n.FRAMEBUFFER,t),t&&n.drawBuffers([n.COLOR_ATTACHMENT0]),n.viewport(0,0,e.width,e.height);let i=this.resolve;n.useProgram(i.p),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,r.color),n.uniform1i(i.u(`uColor`),0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,r.stats),n.uniform1i(i.u(`uStats`),1),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,r.low),n.uniform1i(i.u(`uLow`),2),n.uniform1i(i.u(`uMode`),+(e.mode===`difference`)),n.uniform4f(i.u(`uBackground`),...e.background),n.uniform1i(i.u(`uChecker`),+!!e.checker);let a=e.drawRect,o=t=>(t-e.rect.x0)/(e.rect.x1-e.rect.x0)*e.fullWidth-e.offsetX,s=t=>e.height-((e.rect.y1-t)/(e.rect.y1-e.rect.y0)*e.fullHeight-e.offsetY);n.uniform4f(i.u(`uDrawPx`),a?o(a.x0):-1e9,a?o(a.x1):1e9,a?s(a.y0):-1e9,a?s(a.y1):1e9),n.uniform4f(i.u(`uOutside`),...e.outside??e.background),n.uniform1f(i.u(`uDiffGain`),6),this.setGeometry(i,e);let c=e.cap&&this.capTex&&e.mode!==`difference`?e.cap:null;n.uniform1i(i.u(`uCapOn`),+!!c),c&&(n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,this.capTex),n.uniform1i(i.u(`uCapTex`),3),n.uniformMatrix3fv(i.u(`uCapFrame`),!1,Array.from(c.frame)),n.uniform1f(i.u(`uCapDir`),c.dir),n.uniform1f(i.u(`uCapRadius`),c.radius)),n.drawArrays(n.TRIANGLES,0,3),n.activeTexture(n.TEXTURE0),n.bindVertexArray(null)}createReadTarget(e,t){let n=this.gl,r=n.createTexture();n.bindTexture(n.TEXTURE_2D,r),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,e,t);let i=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,i),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r,0),n.bindFramebuffer(n.FRAMEBUFFER,null),{fb:i,w:e,h:t,read:(r,a=e,o=t)=>{n.bindFramebuffer(n.FRAMEBUFFER,i);let s=new Uint8Array(a*o*4);n.readPixels(0,0,a,o,n.RGBA,n.UNSIGNED_BYTE,s);let c=a*4;for(let e=0;e<o;e++)r.set(s.subarray((o-1-e)*c,(o-e)*c),e*c);n.bindFramebuffer(n.FRAMEBUFFER,null)},dispose:()=>{n.deleteFramebuffer(i),n.deleteTexture(r)}}}dispose(){let e=this.gl;for(let e of[...this.textures.keys()])this.deleteTexture(e);this.deleteTargets(),this.setSeamMap(null),this.setCapTexture(null),e.deleteProgram(this.accum.p),e.deleteProgram(this.score.p),e.deleteProgram(this.resolve.p),e.deleteVertexArray(this.vao)}};const Te=[0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],Ee=[16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],De=[17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],Oe=[0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],ke=[0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],Ae=[0,1,2,3,4,5,6,7,8,9,10,11],je=[0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],Me=[1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],Ne=[0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],Pe=[0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250],Fe=[1,1.387039845,1.306562965,1.175875602,1,.785694958,.5411961,.275899379];function Ie(e,t){let n=/* @__PURE__ */ new Uint16Array(256),r=/* @__PURE__ */ new Uint8Array(256),i=0,a=0;for(let o=1;o<=16;o++){for(let s=0;s<e[o-1];s++)n[t[a]]=i,r[t[a]]=o,i++,a++;i<<=1}return{code:n,len:r}}function Le(e,t){let n=Math.min(100,Math.max(1,Math.round(t))),r=n<50?5e3/n:200-2*n;return Uint8Array.from(e.map(e=>Math.min(255,Math.max(1,Math.floor((e*r+50)/100)))))}var Re=class{w;h;sink;sub;mcuH;mcuW;qY;qC;fdY=/* @__PURE__ */ new Float32Array(64);fdC=/* @__PURE__ */ new Float32Array(64);dcY=Ie(Oe,Ae);dcC=Ie(ke,Ae);acY=Ie(je,Me);acC=Ie(Ne,Pe);rows;filled=0;rowsDone=0;out=/* @__PURE__ */ new Uint8Array(65536);outPos=0;bitBuf=0;bitCnt=0;prevDC=[0,0,0];blk=/* @__PURE__ */ new Float32Array(64);du=/* @__PURE__ */ new Int32Array(64);yBuf;cbBuf;crBuf;constructor(e,t,n,r){if(e<1||t<1||e>65535||t>65535)throw Error(`JPEG dimensions must be 1..65535`);this.w=e,this.h=t,this.sink=r,this.sub=n.subsampling===`420`,this.mcuH=this.sub?16:8,this.mcuW=this.sub?16:8,this.qY=Le(Ee,n.quality),this.qC=Le(De,n.quality);for(let e=0,t=0;e<8;e++)for(let n=0;n<8;n++,t++)this.fdY[t]=1/(this.qY[t]*Fe[e]*Fe[n]*8),this.fdC[t]=1/(this.qC[t]*Fe[e]*Fe[n]*8);this.rows=new Uint8Array(e*this.mcuH*4);let i=Math.ceil(e/this.mcuW)*this.mcuW;this.yBuf=new Float32Array(i*this.mcuH),this.cbBuf=new Float32Array(i*this.mcuH),this.crBuf=new Float32Array(i*this.mcuH),this.writeHeaders()}byte(e){this.outPos===this.out.length&&this.flushOut(),this.out[this.outPos++]=e}word(e){this.byte(e>>8&255),this.byte(e&255)}flushOut(){this.outPos&&this.sink(this.out.slice(0,this.outPos)),this.outPos=0}bits(e,t){for(this.bitBuf=this.bitBuf<<t|e,this.bitCnt+=t;this.bitCnt>=8;){let e=this.bitBuf>>this.bitCnt-8&255;this.byte(e),e===255&&this.byte(0),this.bitCnt-=8}this.bitBuf&=(1<<this.bitCnt)-1}writeHeaders(){this.word(65496),this.word(65504),this.word(16),[74,70,73,70,0].forEach(e=>this.byte(e)),this.byte(1),this.byte(1),this.byte(0),this.word(1),this.word(1),this.byte(0),this.byte(0),this.word(65499),this.word(132);for(let[e,t]of[[0,this.qY],[1,this.qC]]){this.byte(e);let n=/* @__PURE__ */ new Uint8Array(64);for(let e=0;e<64;e++)n[Te[e]]=t[e];n.forEach(e=>this.byte(e))}this.word(65472),this.word(17),this.byte(8),this.word(this.h),this.word(this.w),this.byte(3),this.byte(1),this.byte(this.sub?34:17),this.byte(0),this.byte(2),this.byte(17),this.byte(1),this.byte(3),this.byte(17),this.byte(1);let e=[[0,Oe,Ae],[16,je,Me],[1,ke,Ae],[17,Ne,Pe]];this.word(65476),this.word(2+e.reduce((e,[,,t])=>e+17+t.length,0));for(let[t,n,r]of e)this.byte(t),n.forEach(e=>this.byte(e)),r.forEach(e=>this.byte(e));this.word(65498),this.word(12),this.byte(3),this.byte(1),this.byte(0),this.byte(2),this.byte(17),this.byte(3),this.byte(17),this.byte(0),this.byte(63),this.byte(0)}encodeBlock(e,t,n,r,i,a,o,s){let c=this.blk;for(let i=0;i<8;i++)for(let a=0;a<8;a++)c[i*8+a]=e[(r+i)*t+n+a];for(let e=0;e<64;e+=8){let t=c[e]+c[e+7],n=c[e]-c[e+7],r=c[e+1]+c[e+6],i=c[e+1]-c[e+6],a=c[e+2]+c[e+5],o=c[e+2]-c[e+5],s=c[e+3]+c[e+4],l=c[e+3]-c[e+4],u=t+s,d=t-s,f=r+a,p=r-a;c[e]=u+f,c[e+4]=u-f;let m=(p+d)*.707106781;c[e+2]=d+m,c[e+6]=d-m,u=l+o,f=o+i;let h=i+n,g=(u-h)*.382683433,_=.5411961*u+g,v=1.306562965*h+g,y=f*.707106781,b=n+y,x=n-y;c[e+5]=x+_,c[e+3]=x-_,c[e+1]=b+v,c[e+7]=b-v}for(let e=0;e<8;e++){let t=c[e]+c[e+56],n=c[e]-c[e+56],r=c[e+8]+c[e+48],i=c[e+8]-c[e+48],a=c[e+16]+c[e+40],o=c[e+16]-c[e+40],s=c[e+24]+c[e+32],l=c[e+24]-c[e+32],u=t+s,d=t-s,f=r+a,p=r-a;c[e]=u+f,c[e+32]=u-f;let m=(p+d)*.707106781;c[e+16]=d+m,c[e+48]=d-m,u=l+o,f=o+i;let h=i+n,g=(u-h)*.382683433,_=.5411961*u+g,v=1.306562965*h+g,y=f*.707106781,b=n+y,x=n-y;c[e+40]=x+_,c[e+24]=x-_,c[e+8]=b+v,c[e+56]=b-v}let l=this.du;for(let e=0;e<64;e++)l[Te[e]]=Math.round(c[e]*i[e]);let u=l[0]-this.prevDC[s];this.prevDC[s]=l[0],this.emitValue(u,a,0);let d=63;for(;d>0&&l[d]===0;)d--;let f=0;for(let e=1;e<=d;e++)if(l[e]===0)f++;else{for(;f>=16;)this.bits(o.code[240],o.len[240]),f-=16;this.emitValue(l[e],o,f),f=0}d<63&&this.bits(o.code[0],o.len[0])}emitValue(e,t,n){let r=Math.abs(e),i=0;for(;r>>i;)i++;let a=n<<4|i;this.bits(t.code[a],t.len[a]),i&&this.bits(e<0?e-1&(1<<i)-1:e,i)}encodeMcuRow(){let e=this.w,t=this.mcuH,n=this.yBuf.length/t,r=this.rows;for(let i=0;i<t;i++){let t=Math.min(i,this.filled-1);for(let a=0;a<n;a++){let o=Math.min(a,e-1),s=(t*e+o)*4,c=r[s],l=r[s+1],u=r[s+2],d=i*n+a;this.yBuf[d]=.299*c+.587*l+.114*u-128,this.cbBuf[d]=-.168736*c-.331264*l+.5*u,this.crBuf[d]=.5*c-.418688*l-.081312*u}}if(this.sub){let e=n/2;for(let t=0;t<8;t++)for(let r=0;r<e;r++){let i=2*t*n+2*r;this.cbBuf[t*e+r]=(this.cbBuf[i]+this.cbBuf[i+1]+this.cbBuf[i+n]+this.cbBuf[i+n+1])/4,this.crBuf[t*e+r]=(this.crBuf[i]+this.crBuf[i+1]+this.crBuf[i+n]+this.crBuf[i+n+1])/4}for(let t=0;t<n;t+=16)this.encodeBlock(this.yBuf,n,t,0,this.fdY,this.dcY,this.acY,0),this.encodeBlock(this.yBuf,n,t+8,0,this.fdY,this.dcY,this.acY,0),this.encodeBlock(this.yBuf,n,t,8,this.fdY,this.dcY,this.acY,0),this.encodeBlock(this.yBuf,n,t+8,8,this.fdY,this.dcY,this.acY,0),this.encodeBlock(this.cbBuf,e,t/2,0,this.fdC,this.dcC,this.acC,1),this.encodeBlock(this.crBuf,e,t/2,0,this.fdC,this.dcC,this.acC,2)}else for(let e=0;e<n;e+=8)this.encodeBlock(this.yBuf,n,e,0,this.fdY,this.dcY,this.acY,0),this.encodeBlock(this.cbBuf,n,e,0,this.fdC,this.dcC,this.acC,1),this.encodeBlock(this.crBuf,n,e,0,this.fdC,this.dcC,this.acC,2);this.rowsDone+=t,this.filled=0}pushRows(e,t){let n=this.w*4,r=0;for(;t>0;){let i=Math.min(t,this.mcuH-this.filled);this.rows.set(e.subarray(r*n,(r+i)*n),this.filled*n),this.filled+=i,r+=i,t-=i,this.filled===this.mcuH&&this.encodeMcuRow()}this.flushOut()}finish(){this.filled>0&&this.rowsDone<this.h&&this.encodeMcuRow(),this.bitCnt>0&&this.bits((1<<8-this.bitCnt)-1,8-this.bitCnt),this.word(65497),this.flushOut()}};const ze=(()=>{let e=/* @__PURE__ */ new Uint32Array(256);for(let t=0;t<256;t++){let n=t;for(let e=0;e<8;e++)n=n&1?0xedb88320^n>>>1:n>>>1;e[t]=n>>>0}return e})();function Be(e){let t=0xffffffff;for(let n of e)for(let e=0;e<n.length;e++)t=ze[(t^n[e])&255]^t>>>8;return(t^0xffffffff)>>>0}function Ve(e,t){let n=new Uint8Array(12+t.length),r=new DataView(n.buffer);r.setUint32(0,t.length);let i=new TextEncoder().encode(e);return n.set(i,4),n.set(t,8),r.setUint32(8+t.length,Be([i,t])),n}var He=class{sink;z;channels;w;row;constructor(e,t,n,r,i=6){this.sink=r,this.w=e,this.channels=n?4:3,this.row=new Uint8Array(1+e*this.channels),r(Uint8Array.from([137,80,78,71,13,10,26,10]));let a=/* @__PURE__ */ new Uint8Array(13),o=new DataView(a.buffer);o.setUint32(0,e),o.setUint32(4,t),a[8]=8,a[9]=n?6:2,r(Ve(`IHDR`,a)),this.z=new B({level:i},e=>{e.length&&this.sink(Ve(`IDAT`,e))})}pushRows(e,t){let n=this.channels,r=this.w,i=this.row;for(let a=0;a<t;a++){i[0]=1;let t=a*r*4;for(let a=0;a<r;a++)for(let r=0;r<n;r++){let o=e[t+a*4+r],s=a?e[t+(a-1)*4+r]:0;i[1+a*n+r]=o-s&255}this.z.push(i.slice(),!1)}}finish(){this.z.push(/* @__PURE__ */ new Uint8Array,!0),this.sink(Ve(`IEND`,/* @__PURE__ */ new Uint8Array))}};function Ue(e){return[e.width/2+e.dx,e.height/2+e.dy]}function We(e,t,n){let[r,i]=Ue(e),a=(t-r)/e.focalPx,o=(n-i)/e.focalPx,s=a*a+o*o,c=1+e.k1*s+e.k2*s*s,l=a*c,u=-o*c,d=Math.hypot(l,u,1);return[l/d,u/d,1/d]}function Ge(e,t,n,r=24){let{width:i,height:a}=n.lens,o=[],s=(e,t,n,i)=>{for(let a=0;a<r;a++){let s=a/r;o.push([e+(n-e)*s,t+(i-t)*s])}};s(0,0,i,0),s(i,0,i,a),s(i,a,0,a),s(0,a,0,0);let c=me(n.q),l=[],u=[],d=null,f=ce(e),p=(f.x1-f.x0)/2;for(let[r,i]of[...o,o[0]]){let a=de(c,We(n.lens,r,i)),o=oe(e,fe(t,a));o?(d&&se(e)&&Math.abs(o[0]-d[0])>p&&(u.length>1&&l.push(u),u=[]),u.push(o),d=o):(u.length>1&&l.push(u),u=[],d=null)}return u.length>1&&l.push(u),l}const Ke=e=>btoa(String.fromCharCode(...e)),qe=e=>e.replace(/\.[a-z0-9]+$/i,`.enc`);async function Je(e,t=6e5){let n=crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16)),r=await crypto.subtle.importKey(`raw`,new TextEncoder().encode(e.normalize(`NFC`)),`PBKDF2`,!1,[`deriveKey`]),i=await crypto.subtle.deriveKey({name:`PBKDF2`,hash:`SHA-256`,salt:n,iterations:t},r,{name:`AES-GCM`,length:256},!1,[`encrypt`]);return{json:`${JSON.stringify({version:1,iterations:t,salt:Ke(n)})}\n`,async encrypt(e,t){let n=typeof t==`string`?new TextEncoder().encode(t):t instanceof Blob?new Uint8Array(await t.arrayBuffer()):t,r=crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(12)),a=await crypto.subtle.encrypt({name:`AES-GCM`,iv:r,additionalData:new TextEncoder().encode(qe(e))},i,n),o=new Uint8Array(r.length+a.byteLength);return o.set(r),o.set(new Uint8Array(a),r.length),o}}}function Ye(e){let t=/* @__PURE__ */ new Set,n=!1,r,i=()=>{if(n)throw r},a=async()=>{for(;t.size;)await Promise.all(t)};return{async run(a){for(;t.size>=e;)await Promise.race(t);i();let o=a().catch(e=>{n||(n=!0,r=e)}).finally(()=>{t.delete(o)});t.add(o)},async drain(){await a(),i()},settle:a}}var Xe=`/**
 * Annotations over a Marzipano tour: pins with labels, each visible only in its own zoom range.
 *
 * One file, three users, so the rules cannot drift apart: the editor imports the pure functions,
 * the tour export writes this file out as annotations.js (src/engine/export/annotationsFile.ts
 * removes the \`export\` keywords), and the Ronin Creative site keeps an identical copy. It
 * must stay free of imports, and every export must be \`export function\`, \`export async function\`
 * or \`export const\` at the start of a line.
 *
 * Zoom is a percentage of what the visitor's device can do: 0 is the widest view, 100 the closest.
 * Marzipano's closest view depends on screen height and pixel density, so a field of view in
 * degrees that a desktop reaches may be out of reach on a phone; a percentage never is.
 */

/** The view limits every tour uses (Marzipano Tool's own): vertical and horizontal, in radians. */
export const MAX_VFOV = (100 * Math.PI) / 180;
export const MAX_HFOV = (120 * Math.PI) / 180;

/** Zoom points an annotation lingers past its limit, so it does not flicker at the edge. */
const LINGER = 2;
/** Rounding slack: a range that starts at 100 must still match the closest view. */
const SLACK = 0.5;

/** Narrowest and widest vertical field of view, as RectilinearView.limit.traditional gives them. */
export function fovRange(width, height, faceSize, pixelRatio) {
  const max = Math.min(MAX_VFOV, 2 * Math.atan((Math.tan(MAX_HFOV / 2) * height) / width));
  const min = 2 * Math.atan((pixelRatio * height) / faceSize);
  return { min: Math.min(min, max), max };
}

/** Zoom percentage of a field of view. null when the device cannot zoom this panorama at all. */
export function zoomOf(fov, range) {
  const span = Math.log(Math.tan(range.max / 2) / Math.tan(range.min / 2));
  if (!(span > 0.02)) return null;
  const z = (100 * Math.log(Math.tan(range.max / 2) / Math.tan(fov / 2))) / span;
  return Math.max(0, Math.min(100, z));
}

/** The field of view of a zoom percentage. */
export function fovOf(zoom, range) {
  const t = Math.tan(range.max / 2) * Math.pow(Math.tan(range.min / 2) / Math.tan(range.max / 2), zoom / 100);
  return 2 * Math.atan(t);
}

/** Whether an annotation shows at a zoom. \`was\`: it shows already, so it may linger a little. */
export function inZoomRange(item, zoom, was) {
  if (zoom === null) return true;
  const slack = SLACK + (was ? LINGER : 0);
  return zoom >= item.minZoom - slack && zoom <= item.maxZoom + slack;
}

/**
 * Which labels fit. Candidates: { id, x, y, width, height, priority, was } with (x, y) the point a
 * label stands on. Returns the ids that keep their label; the others shrink to a dot. A label that
 * is showing has a slightly smaller footprint, so labels do not swap back and forth.
 */
export function placeLabels(candidates) {
  const order = candidates
    .map((c, index) => ({ c, index }))
    .sort((a, b) => a.c.priority - b.c.priority || (b.c.was ? 1 : 0) - (a.c.was ? 1 : 0) || a.index - b.index);
  const taken = [];
  const keep = new Set();
  for (const { c } of order) {
    const gap = c.was ? -3 : 3;
    const box = { x0: c.x - c.width / 2 - gap, x1: c.x + c.width / 2 + gap, y0: c.y - c.height - gap, y1: c.y + gap };
    if (taken.some((t) => box.x0 < t.x1 && box.x1 > t.x0 && box.y0 < t.y1 && box.y1 > t.y0)) continue;
    taken.push(box);
    keep.add(c.id);
  }
  return keep;
}

/** A link or picture address that is safe to use: http(s), mail, phone, or a path without a scheme. */
export function safeUrl(url) {
  if (typeof url !== 'string') return '';
  // Browsers drop tabs, newlines and leading control characters before reading the scheme.
  const bare = Array.from(url).filter((ch) => ch.charCodeAt(0) > 32).join('');
  const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(bare);
  if (scheme && !/^(https?|mailto|tel)$/i.test(scheme[1])) return '';
  return bare;
}

/** Annotations of every scene in an annotations.json, with unusable entries left out. */
export function parseAnnotations(data) {
  const result = {};
  const scenes = data && typeof data === 'object' ? data.scenes : null;
  if (!scenes || typeof scenes !== 'object') return result;
  const clampZoom = (v, fallback) => (Number.isFinite(v) ? Math.max(0, Math.min(100, v)) : fallback);
  const text = (v) => (typeof v === 'string' ? v.trim() : '');
  for (const key of Object.keys(scenes)) {
    if (!Array.isArray(scenes[key])) continue;
    result[key] = scenes[key]
      .filter((a) => a && Number.isFinite(a.yaw) && Number.isFinite(a.pitch) && text(a.title))
      .map((a, index) => {
        const minZoom = clampZoom(a.minZoom, 0);
        return {
          id: text(a.id) || \`annotation-\${index + 1}\`,
          yaw: a.yaw,
          pitch: a.pitch,
          title: text(a.title),
          description: text(a.description),
          // \`image\` is the single photo of files written before galleries.
          images: (Array.isArray(a.images) ? a.images : [a.image]).map((path) => safeUrl(text(path))).filter(Boolean),
          link: safeUrl(text(a.link)),
          linkLabel: text(a.linkLabel),
          minZoom,
          maxZoom: Math.max(minZoom, clampZoom(a.maxZoom, 100)),
          priority: Number.isFinite(a.priority) ? a.priority : 2,
        };
      });
  }
  return result;
}

/** Reads a tour's annotations.json. A tour without one has no annotations. */
export async function loadAnnotations(url) {
  try {
    const response = await fetch(url);
    return response.ok ? parseAnnotations(await response.json()) : {};
  } catch {
    return {};
  }
}

/**
 * Shows annotations in one Marzipano scene.
 *
 *   scene     Marzipano scene
 *   items     annotations of that scene (parseAnnotations)
 *   layer     element covering the viewer, where the detail card opens
 *   faceSize  the scene's cube face size in pixels
 *   resolve   turns an item's photo path into an address, or a promise of one (optional)
 *   texts     { close, more, previous, next, enlarge } (optional)
 *   onOpen    called with true when a card opens and false when it closes (optional)
 *   onHover   called when the pointer reaches a pin, to let a moving view rest (optional)
 *
 * Returns { update, close, setShown, destroy }.
 */
export function mountAnnotations(options) {
  const { scene, items, layer, faceSize } = options;
  const resolve = options.resolve || ((path) => path);
  const texts = Object.assign({ close: 'Close', more: 'Learn more', previous: 'Previous photo', next: 'Next photo', enlarge: 'Enlarge photo' }, options.texts);
  const view = scene.view();
  const container = scene.hotspotContainer();
  let shown = true;
  let open = null;
  let card = null;
  let enlarged = null;
  let frame = 0;
  let destroyed = false;

  const element = (tag, className, textContent) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (textContent) node.textContent = textContent;
    return node;
  };
  // A press on a pin or the card must not also drag the view.
  const shield = (node) => {
    for (const type of ['pointerdown', 'mousedown', 'touchstart']) node.addEventListener(type, (event) => event.stopPropagation(), { passive: true });
  };

  const pins = items.map((item) => {
    const wrap = element('div', 'ann');
    const button = element('button', 'ann-pin');
    button.type = 'button';
    button.setAttribute('aria-label', item.title);
    button.setAttribute('aria-expanded', 'false');
    const label = element('span', 'ann-pin__label', item.title);
    button.append(label, element('span', 'ann-pin__dot'));
    wrap.dataset.state = 'hidden';
    wrap.append(button);
    shield(button);
    const pin = { item, wrap, button, label, state: 'hidden', size: null, visible: false, at: null };
    pin.hotspot = container.createHotspot(wrap, { yaw: item.yaw, pitch: item.pitch });
    button.addEventListener('click', () => (open === pin ? close() : show(pin)));
    button.addEventListener('pointerenter', () => options.onHover && options.onHover());
    button.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !open) return;
      event.stopPropagation();
      close();
    });
    return pin;
  });

  function close(returnFocus) {
    if (!open) return;
    const pin = open;
    const focused = card.contains(document.activeElement);
    if (enlarged) enlarged.close();
    open = null;
    card.remove();
    card = null;
    pin.button.setAttribute('aria-expanded', 'false');
    if (returnFocus !== false && focused) pin.button.focus({ preventScroll: true });
    if (options.onOpen) options.onOpen(false);
    schedule();
  }

  /**
   * A row of photos that swipes, with arrows and a counter when there are several. With \`onPick\`
   * each photo is a button. A photo that fails to load is left out.
   */
  function gallery(title, sources, start, onPick) {
    const node = element('div', 'ann-gallery');
    const strip = element('div', 'ann-gallery__strip');
    const previous = element('button', 'ann-gallery__arrow ann-gallery__arrow--previous', '\\u2039');
    const next = element('button', 'ann-gallery__arrow ann-gallery__arrow--next', '\\u203a');
    const count = element('span', 'ann-gallery__count');
    const slides = [];
    let current = start;
    const refresh = () => {
      current = Math.max(0, Math.min(slides.length - 1, current));
      node.dataset.count = String(slides.length);
      count.textContent = \`\${current + 1} / \${slides.length}\`;
      previous.disabled = current === 0;
      next.disabled = current === slides.length - 1;
      slides.forEach((slide, k) => {
        const image = slide.querySelector('img');
        image.alt = \`\${title}, \${k + 1} / \${slides.length}\`;
        if (onPick) slide.setAttribute('aria-label', \`\${texts.enlarge}: \${image.alt}\`);
      });
    };
    const go = (k, smooth) => {
      const slide = slides[Math.max(0, Math.min(slides.length - 1, k))];
      if (!slide) return;
      const calm = !smooth || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      strip.scrollTo({ left: slide.offsetLeft, behavior: calm ? 'instant' : 'smooth' });
      current = slides.indexOf(slide);
      refresh();
    };
    for (const path of sources) {
      const slide = element(onPick ? 'button' : 'div', 'ann-gallery__slide');
      if (onPick) {
        slide.type = 'button';
        slide.addEventListener('click', () => onPick(slides.map((s) => s.source), slides.indexOf(slide), slide));
      }
      slide.source = path;
      const image = element('img');
      image.draggable = false;
      image.addEventListener('error', () => {
        slide.remove();
        slides.splice(slides.indexOf(slide), 1);
        if (slides.length) refresh();
        else node.remove();
      });
      const address = resolve(path);
      if (typeof address === 'string') image.src = address;
      else address.then((url) => { image.src = url; }, () => image.dispatchEvent(new Event('error')));
      slide.append(image);
      slides.push(slide);
      strip.append(slide);
    }
    previous.type = 'button';
    next.type = 'button';
    previous.setAttribute('aria-label', texts.previous);
    next.setAttribute('aria-label', texts.next);
    previous.addEventListener('click', () => go(current - 1, true));
    next.addEventListener('click', () => go(current + 1, true));
    // After a swipe, the photo nearest the start of the row is the current one.
    let settle = 0;
    strip.addEventListener('scroll', () => {
      clearTimeout(settle);
      settle = setTimeout(() => {
        let best = 0;
        slides.forEach((slide, k) => {
          if (Math.abs(slide.offsetLeft - strip.scrollLeft) < Math.abs(slides[best].offsetLeft - strip.scrollLeft)) best = k;
        });
        if (slides.length && best !== current) {
          current = best;
          refresh();
        }
      }, 90);
    });
    node.append(strip, previous, next, count);
    refresh();
    return { node, go, step: (by) => go(current + by, true), index: () => current };
  }

  /** The photos over the whole window. A modal dialog, so it also works in fullscreen. */
  function enlarge(title, sources, start, from) {
    const dialog = element('dialog', 'ann-full');
    dialog.setAttribute('aria-label', title);
    const photos = gallery(title, sources, start, null);
    const shut = element('button', 'ann-full__close', '\\u00d7');
    shut.type = 'button';
    shut.setAttribute('aria-label', texts.close);
    shut.addEventListener('click', () => dialog.close());
    dialog.append(photos.node, shut);
    shield(dialog);
    dialog.addEventListener('wheel', (event) => event.stopPropagation(), { passive: true });
    dialog.addEventListener('keydown', (event) => {
      // Escape closes the dialog by itself; it must not also close what is behind it.
      event.stopPropagation();
      if (event.key === 'ArrowLeft') photos.step(-1);
      else if (event.key === 'ArrowRight') photos.step(1);
    });
    dialog.addEventListener('click', (event) => {
      if (event.target instanceof Element && event.target.classList.contains('ann-gallery__slide')) dialog.close();
    });
    dialog.addEventListener('close', () => {
      enlarged = null;
      dialog.remove();
      if (from.isConnected) from.focus({ preventScroll: true });
      schedule();
    });
    layer.append(dialog);
    enlarged = dialog;
    dialog.showModal();
    shut.focus({ preventScroll: true });
    photos.go(start, false);
    // The photo on screen stays on screen when the window is resized or the phone is turned.
    const keep = new ResizeObserver(() => photos.go(photos.index(), false));
    keep.observe(dialog);
    dialog.addEventListener('close', () => keep.disconnect());
  }

  function show(pin) {
    close(false);
    const { item } = pin;
    open = pin;
    card = element('div', 'ann-card');
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-label', item.title);
    const shut = element('button', 'ann-card__close', '×');
    shut.type = 'button';
    shut.setAttribute('aria-label', texts.close);
    shut.addEventListener('click', () => close());
    const body = element('div', 'ann-card__body');
    body.append(element('p', 'ann-card__title', item.title));
    if (item.description) body.append(element('p', 'ann-card__text', item.description));
    if (item.link) {
      const link = element('a', 'ann-card__link', item.linkLabel || texts.more);
      link.href = item.link;
      if (/^https?:/i.test(item.link)) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      body.append(link);
    }
    const scroll = element('div', 'ann-card__scroll');
    if (item.images.length) scroll.append(gallery(item.title, item.images, 0, (sources, k, from) => enlarge(item.title, sources, k, from)).node);
    scroll.append(body);
    card.append(scroll, shut);
    shield(card);
    card.addEventListener('wheel', (event) => event.stopPropagation(), { passive: true });
    card.addEventListener('keydown', (event) => {
      event.stopPropagation();
      if (event.key === 'Escape') close();
    });
    layer.append(card);
    pin.button.setAttribute('aria-expanded', 'true');
    shut.focus({ preventScroll: true });
    if (options.onOpen) options.onOpen(true);
    update();
  }

  function update() {
    frame = 0;
    if (destroyed) return;
    const width = view.width();
    const height = view.height();
    if (!width || !height) return;
    const zoom = zoomOf(view.fov(), fovRange(width, height, faceSize, window.devicePixelRatio || 1));
    const candidates = [];
    for (const pin of pins) {
      const at = view.coordinatesToScreen({ yaw: pin.item.yaw, pitch: pin.item.pitch }, {});
      // Off screen counts as hidden: a pin nobody can see must not take keyboard focus.
      // Marzipano returns null for directions behind the camera, even with a result object.
      const inside = !!at && Number.isFinite(at.x) && Number.isFinite(at.y) && at.x >= 0 && at.x <= width && at.y >= 0 && at.y <= height;
      pin.at = at;
      pin.visible = shown && inside && inZoomRange(pin.item, zoom, pin.state !== 'hidden');
      if (!pin.visible) continue;
      // Behind the camera Marzipano takes a pin out of the layout; until it is back it measures 0.
      if (!pin.size || !pin.size.width) pin.size = { width: pin.label.offsetWidth, height: pin.label.offsetHeight + 14 };
      candidates.push({ id: pin, x: at.x, y: at.y, width: pin.size.width, height: pin.size.height, priority: pin === open ? -1 : pin.item.priority, was: pin.state === 'label' });
    }
    const labels = placeLabels(candidates);
    let unmeasured = false;
    for (const pin of pins) {
      const state = !pin.visible ? 'hidden' : labels.has(pin) ? 'label' : 'dot';
      if (pin.visible && !pin.size.width) unmeasured = true;
      if (state !== pin.state) {
        pin.state = state;
        pin.wrap.dataset.state = state;
      }
      pin.wrap.style.zIndex = pin === open ? '2' : state === 'label' ? '1' : '0';
    }
    if (unmeasured) schedule();
    if (!open) return;
    if (!open.visible) {
      // Turning a phone while a photo fills the screen can push the pin out of view.
      if (enlarged) return;
      close(false);
      return;
    }
    // Wide screens: beside the pin. Narrow ones: the stylesheet makes it a panel along the bottom.
    const sheet = width < 640;
    card.classList.toggle('ann-card--sheet', sheet);
    if (sheet) {
      card.style.transform = '';
      return;
    }
    const w = card.offsetWidth;
    const h = card.offsetHeight;
    const gap = Math.max(24, open.size.width / 2 + 12);
    const right = open.at.x + gap;
    const x = right + w + 12 <= width ? right : Math.max(12, open.at.x - gap - w);
    const y = Math.max(12, Math.min(height - h - 12, open.at.y - h / 2));
    card.style.transform = \`translate(\${Math.round(x)}px, \${Math.round(y)}px)\`;
  }

  function schedule() {
    if (!frame && !destroyed) frame = requestAnimationFrame(update);
  }

  view.addEventListener('change', schedule);
  // Label sizes depend on the font, which may arrive after the first measurement.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      for (const pin of pins) pin.size = null;
      schedule();
    });
  }
  schedule();

  return {
    update: schedule,
    close: () => close(false),
    setShown(value) {
      shown = value;
      if (!value) close(false);
      schedule();
    },
    destroy() {
      close(false);
      destroyed = true;
      cancelAnimationFrame(frame);
      view.removeEventListener('change', schedule);
      for (const pin of pins) if (container.hasHotspot(pin.hotspot)) container.destroyHotspot(pin.hotspot);
    },
  };
}
`;function Ze(e){let t=[...e.matchAll(/^export (?:async )?(?:function|const) (\w+)/gm)].map(e=>e[1]);return`var TourAnnotations = (function () {\n'use strict';\n${e.replace(/^export (?=(?:async )?function|const)/gm,``)}\nreturn { ${t.join(`, `)} };\n})();\n`}const Qe=()=>Ze(Xe),$e=(e,t)=>({version:1,scenes:{[e]:t}}),et=(e,t)=>`${JSON.stringify($e(e,t),null,2)}\n`;var tt=`/* The password screen of a protected tour. Colours come from viewer.css. */
.lock { position: absolute; inset: 0; display: grid; place-content: center; gap: var(--space-sm); padding: 24px; grid-template-columns: minmax(0, 320px); }
.lock h1 { margin: 0; color: var(--color-ink); font-size: 1.5rem; font-weight: 600; line-height: 1.2; }
.lock p { color: var(--color-ink-2); font-size: 0.9375rem; }
.lock label { color: var(--color-ink); font-size: 0.875rem; font-weight: 600; margin-top: var(--space-xs); }
.lock input { width: 100%; height: 48px; padding: 0 14px; border: 1px solid var(--color-muted); border-radius: var(--radius-card); background: var(--color-paper); color: var(--color-ink); font: inherit; }
.lock input[aria-invalid] { border-color: oklch(72% 0.17 25); }
.lock button { height: 48px; border: 0; border-radius: var(--radius-pill); background: var(--color-accent); color: var(--color-accent-ink); font-weight: 600; cursor: pointer; }
.lock button:disabled { opacity: 0.6; cursor: default; }
.lock__note { min-height: 1.5em; }
`,nt=`/**
 * The password screen of a protected tour (lock.js). Rebuilds the key from the password and
 * lock.json, decrypts tour.enc with it (a wrong password cannot), then starts viewer.js, which asks
 * window.TOUR_LOCK for tiles and pictures. The key exists only in this tab's memory.
 * Counterpart of src/engine/export/lock.ts.
 */
(function () {
  'use strict';

  var form = document.getElementById('lock');
  var input = document.getElementById('password');
  var button = document.getElementById('unlock');
  var note = document.getElementById('lock-note');
  var stage = document.getElementById('stage');
  var RETRY_MS = 10000;

  function say(text) { note.textContent = text; }
  function bytesOf(text) { return new TextEncoder().encode(text); }
  function locked(path) { return path.replace(/\\.[a-z0-9]+$/i, '.enc'); }

  if (!window.crypto || !window.crypto.subtle) {
    say('This tour needs a secure connection. Open its https:// address.');
    input.disabled = button.disabled = true;
    return;
  }

  function get(path, signal) {
    return fetch(path, { signal: signal }).then(function (response) {
      if (!response.ok) throw new Error('Could not load ' + path);
      return response;
    });
  }

  function deriveKey(password, lock) {
    var salt = Uint8Array.from(atob(lock.salt), function (c) { return c.charCodeAt(0); });
    return crypto.subtle.importKey('raw', bytesOf(password.normalize('NFC')), 'PBKDF2', false, ['deriveKey']).then(function (material) {
      return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: salt, iterations: lock.iterations }, material, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    });
  }

  function decrypt(key, path, data) {
    return crypto.subtle.decrypt({ name: 'AES-GCM', iv: new Uint8Array(data, 0, 12), additionalData: bytesOf(path) }, key, new Uint8Array(data, 12));
  }

  function open(key, tour) {
    function load(path, signal) {
      var file = locked(path);
      return get(file, signal)
        .then(function (response) { return response.arrayBuffer(); })
        .then(function (data) { return decrypt(key, file, data); })
        .then(function (plain) { return URL.createObjectURL(new Blob([plain], { type: 'image/jpeg' })); });
    }

    /** A Marzipano source: like ImageUrlSource, with decryption between download and decoding. */
    function source(tiles) {
      return {
        loadAsset: function (view, tile, done) {
          var over = false;
          var abort = new AbortController();
          var stop = null;
          var timer = 0;
          var address = '';
          function finish(error, asset) {
            if (over) return;
            over = true;
            if (address) URL.revokeObjectURL(address);
            done(error, tile, asset);
          }
          var preview = tile.z === 0;
          var path = preview ? tiles + '/preview.jpg' : tiles + '/' + tile.z + '/' + tile.face + '/' + tile.y + '/' + tile.x + '.jpg';
          var rect = preview ? { x: 0, y: 'bdflru'.indexOf(tile.face) / 6, width: 1, height: 1 / 6 } : null;
          load(path, abort.signal).then(function (url) {
            if (over) { URL.revokeObjectURL(url); return; }
            address = url;
            stop = view.loadImage(url, rect, finish);
          }).catch(function (error) {
            // Marzipano asks again at once, so wait first.
            if (!over) timer = setTimeout(function () { finish(error); }, RETRY_MS);
          });
          return function cancel(error) {
            if (over) return;
            clearTimeout(timer);
            abort.abort();
            if (stop) stop(error);
            finish(error);
          };
        },
      };
    }

    var pictures = {};
    window.APP_DATA = tour.data;
    window.TOUR_LOCK = {
      annotations: tour.annotations,
      source: source,
      /** Address of a decrypted picture; kept, because pictures are shown again. */
      picture: function (path) { return pictures[path] || (pictures[path] = load(path)); },
    };
    document.title = tour.data.name;
    form.remove();
    stage.hidden = false;
    var script = document.createElement('script');
    script.src = 'viewer.js';
    document.body.append(script);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!input.value) { say('Enter the password.'); input.focus(); return; }
    button.disabled = true;
    say('Opening…');
    Promise.all([
      get('lock.json').then(function (response) { return response.json(); }),
      get('tour.enc').then(function (response) { return response.arrayBuffer(); }),
    ]).then(function (files) {
      return deriveKey(input.value, files[0]).then(function (key) {
        return decrypt(key, 'tour.enc', files[1]).then(function (plain) {
          input.value = '';
          open(key, JSON.parse(new TextDecoder().decode(plain)));
        }, function () {
          say('Wrong password.');
          input.setAttribute('aria-invalid', 'true');
          input.select();
        });
      });
    }).catch(function () {
      say('The tour could not be loaded. Check your connection and try again.');
    }).then(function () { button.disabled = false; });
  });
  input.addEventListener('input', function () { input.removeAttribute('aria-invalid'); say(''); });
}());
`,rt=`/* The viewer of an exported tour. The rules from .pano on are the Ronin Creative site's (src/styles/globals.css),
   so both look alike. Change the colours here to suit your own site. */
@font-face { font-family: "Geologica Variable"; src: url("vendor/geologica.woff2") format("woff2"); font-weight: 100 900; font-display: swap; }
:root {
  --color-paper: oklch(13.5% 0.012 235);
  --color-paper-2: oklch(17% 0.014 235);
  --color-ink: oklch(95% 0.006 230);
  --color-ink-2: oklch(82% 0.012 230);
  --color-muted: oklch(66% 0.016 230);
  --color-accent: oklch(89% 0.19 126);
  --color-accent-ink: oklch(19% 0.04 126);
  --radius-card: 4px;
  --radius-pill: 999px;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px;
  --dur-micro: 120ms; --dur-short: 220ms;
  --scrim: color-mix(in oklab, var(--color-paper) 88%, transparent);
}
*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; height: 100%; overflow: hidden; background: var(--color-paper-2); }
body { color: var(--color-ink-2); font: 400 16px/1.5 "Geologica Variable", "Geologica", ui-sans-serif, system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
button { font: inherit; }
p { margin: 0; }
img, svg { display: block; }
[hidden] { display: none !important; }
:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 2px; }
.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.pano-stage { position: absolute; inset: 0; overflow: hidden; background: var(--color-paper-2); }
.pano-stage--failed > :not(.pano-error) { visibility: hidden; }
.pano-error { position: absolute; inset: 0; display: grid; place-items: center; padding: 24px; text-align: center; }
.pano-error[hidden] { display: none; }
.icon-btn { display: inline-grid; place-items: center; width: 48px; height: 48px; border: 0; border-radius: var(--radius-pill); background: var(--scrim); color: var(--color-ink); cursor: pointer; }

.pano { position: absolute; inset: 0; cursor: grab; }
.pano:active { cursor: grabbing; }
.pano:focus-visible { outline-offset: -3px; }

/* 360° viewer chrome: name top left, compass top right, scenes and tools bottom centre. */
.pano-stage { border-radius: var(--radius-card); isolation: isolate; }
.pano-stage:fullscreen { border-radius: 0; }
.pano-stage--immersive {
  --pano-top: max(var(--space-md), env(safe-area-inset-top));
  --pano-bottom: max(var(--space-md), env(safe-area-inset-bottom));
}
.pano-stage--immersive .pano-chip { top: var(--pano-top); }
.pano-stage--immersive .pano-compass { top: calc(var(--pano-top) + 48px + var(--space-xs)); }
.pano-stage--immersive .pano-dock { bottom: var(--pano-bottom); }
.pano-close { position: absolute; top: var(--pano-top); right: var(--space-md); z-index: 1; }
.pano-chip {
  position: absolute; top: var(--space-md); left: var(--space-md); max-width: calc(100% - 64px - 3 * var(--space-md));
  padding: var(--space-2xs) var(--space-sm); border-radius: var(--radius-card); background: var(--scrim);
  -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); pointer-events: none;
}
.pano-chip__title { font-size: var(--text-sm, 0.875rem); font-weight: 600; color: var(--color-ink); line-height: 1.3; }
.pano-chip__hint { font-size: 0.75rem; color: var(--color-muted, var(--color-ink-2)); line-height: 1.3; }

.pano-compass {
  position: absolute; top: var(--space-md); right: var(--space-md); width: 64px; height: 64px; padding: 0; border: 0;
  border-radius: 50%; background: transparent; cursor: pointer; transition: transform var(--dur-micro) var(--ease-out);
}
.pano-compass:active { transform: scale(0.96); }
.pano-compass__ring { fill: var(--scrim); stroke: color-mix(in oklab, var(--color-ink) 22%, transparent); stroke-width: 1; }
.pano-compass__letter { fill: var(--color-ink); font-size: 9px; font-weight: 600; }
.pano-compass__n { fill: var(--color-accent); font-size: 10px; font-weight: 700; }
.pano-compass__tick { stroke: color-mix(in oklab, var(--color-ink) 45%, transparent); stroke-width: 1; }
.pano-compass__needle { fill: var(--color-accent); }

.pano-dock {
  position: absolute; left: 50%; bottom: var(--space-md); transform: translateX(-50%); max-width: calc(100% - 2 * var(--space-md));
  display: flex; flex-direction: column; align-items: center; gap: var(--space-xs);
}
.pano-thumbs { display: flex; gap: var(--space-xs); max-width: 100%; overflow-x: auto; padding: 2px; scrollbar-width: none; }
.pano-thumb {
  position: relative; flex: none; width: 96px; height: 64px; padding: 0; border: 0; border-radius: calc(var(--radius-card) * 0.6);
  overflow: hidden; background: var(--scrim); cursor: pointer; opacity: 0.72;
  box-shadow: 0 0 0 1px color-mix(in oklab, var(--color-ink) 25%, transparent);
  transition: opacity var(--dur-short) var(--ease-out), box-shadow var(--dur-short) var(--ease-out);
}
.pano-thumb img { width: 100%; height: 100%; object-fit: cover; }
.pano-thumb:hover { opacity: 1; }
.pano-thumb[aria-pressed="true"] { opacity: 1; box-shadow: 0 0 0 2px var(--color-accent); }
.pano-thumb__name {
  position: absolute; left: 4px; bottom: 4px; min-width: 18px; padding: 0 4px; border-radius: 4px;
  background: var(--scrim); color: var(--color-ink); font-size: 0.6875rem; font-weight: 600; line-height: 18px; text-align: center;
}
.pano-thumb[aria-pressed="true"] .pano-thumb__name { background: var(--color-accent); color: var(--color-paper); }

/* Annotations: pins drawn over the panorama by annotations.js. The point is the middle of the dot. */
.ann-layer { position: absolute; inset: 0; z-index: 2; overflow: hidden; pointer-events: none; }
.ann-pin {
  position: absolute; left: 0; top: 0; transform: translate(-50%, -100%); display: flex; flex-direction: column; align-items: center;
  gap: 4px; padding: 0 0 5px; border: 0; background: transparent; color: var(--color-ink); cursor: pointer;
  transition: opacity var(--dur-short) var(--ease-out), visibility var(--dur-short);
}
.ann-pin__label {
  max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: 4px 10px;
  border-radius: calc(var(--radius-card) * 0.6); background: var(--scrim); font-size: 0.8125rem; font-weight: 600; line-height: 1.4;
  -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px);
  transition: opacity var(--dur-short) var(--ease-out), background-color var(--dur-short) var(--ease-out);
}
.ann-pin:hover .ann-pin__label, .ann-pin[aria-expanded="true"] .ann-pin__label { background: var(--color-paper); }
.ann-pin__dot {
  flex: none; width: 12px; height: 12px; margin-bottom: -11px; border: 2px solid var(--color-ink); border-radius: 50%; background: var(--color-paper);
}
.ann-pin[aria-expanded="true"] .ann-pin__dot { background: var(--color-accent); }
.ann-pin::after { content: ""; position: absolute; left: 50%; bottom: -22px; width: 44px; height: 44px; transform: translateX(-50%); border-radius: 50%; }
.ann[data-state="hidden"] .ann-pin { opacity: 0; visibility: hidden; pointer-events: none; }
.ann[data-state="dot"] .ann-pin { pointer-events: none; }
.ann[data-state="dot"] .ann-pin::after { pointer-events: auto; }
.ann[data-state="dot"] .ann-pin__label { opacity: 0; }
.ann[data-state="dot"] .ann-pin:hover .ann-pin__label, .ann[data-state="dot"] .ann-pin:focus-visible .ann-pin__label { opacity: 1; }
.ann:hover, .ann:focus-within { z-index: 3 !important; }
.ann-card {
  position: absolute; left: 0; top: 0; width: 300px; max-height: calc(100% - 24px); display: flex; flex-direction: column; overflow: hidden;
  border-radius: var(--radius-card); background: var(--color-paper); color: var(--color-ink-2); pointer-events: auto; cursor: auto;
  box-shadow: 0 0 0 1px color-mix(in oklab, var(--color-ink) 18%, transparent);
}
.ann-card--sheet {
  left: 0; right: 0; top: auto; bottom: 0; width: auto; max-height: 70%;
  border-radius: var(--radius-card) var(--radius-card) 0 0; padding-bottom: env(safe-area-inset-bottom);
}
.ann-card__scroll { min-height: 0; overflow-y: auto; overscroll-behavior: contain; }
.ann-gallery { position: relative; }
.ann-gallery__strip {
  position: relative; display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; overscroll-behavior-x: contain;
}
.ann-gallery__strip::-webkit-scrollbar { display: none; }
.ann-gallery__slide {
  flex: 0 0 100%; min-width: 0; height: 180px; padding: 0; border: 0; background: transparent;
  scroll-snap-align: start; scroll-snap-stop: always; cursor: zoom-in;
}
.ann-gallery__slide:focus-visible { outline-offset: -3px; }
.ann-gallery__slide img { display: block; width: 100%; height: 100%; object-fit: cover; }
.ann-gallery__arrow {
  position: absolute; top: 50%; width: 40px; height: 40px; margin-top: -20px; padding: 0; border: 0; border-radius: 50%;
  background: var(--scrim); color: var(--color-ink); font-size: 1.5rem; line-height: 1; cursor: pointer;
}
.ann-gallery__arrow--previous { left: 6px; }
.ann-gallery__arrow--next { right: 6px; }
.ann-gallery__arrow:disabled { opacity: 0.45; cursor: default; }
.ann-gallery__count {
  position: absolute; left: var(--space-xs); bottom: var(--space-xs); padding: 2px 8px; border-radius: var(--radius-pill);
  background: var(--scrim); color: var(--color-ink); font-size: 0.75rem; line-height: 1.4; font-variant-numeric: tabular-nums;
}
.ann-gallery[data-count="1"] .ann-gallery__arrow, .ann-gallery[data-count="1"] .ann-gallery__count { display: none; }
/* On phones the photos are a low row of thumbnails, so the text below shows at once. */
.ann-card--sheet .ann-gallery__arrow, .ann-card--sheet .ann-gallery__count { display: none; }
.ann-card--sheet .ann-gallery__strip { gap: 4px; }
.ann-card--sheet .ann-gallery__slide { flex-basis: 132px; height: 88px; }
.ann-card--sheet .ann-gallery[data-count="1"] .ann-gallery__slide { flex-basis: 100%; }
.ann-full {
  position: fixed; inset: 0; width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; padding: 0; border: 0;
  overflow: hidden; background: var(--color-paper); color: var(--color-ink); pointer-events: auto;
}
.ann-full::backdrop { background: transparent; }
.ann-full .ann-gallery, .ann-full .ann-gallery__strip { width: 100%; height: 100%; }
.ann-full .ann-gallery__slide { display: grid; grid-template: 100% / 100%; place-items: center; height: 100%; cursor: default; }
.ann-full .ann-gallery__slide img { width: auto; height: auto; max-width: 100%; max-height: 100%; object-fit: contain; }
.ann-full .ann-gallery__arrow { width: 48px; height: 48px; margin-top: -24px; }
.ann-full .ann-gallery__count { left: 50%; bottom: max(var(--space-md), env(safe-area-inset-bottom)); transform: translateX(-50%); }
.ann-full__close {
  position: absolute; right: var(--space-sm); top: max(var(--space-sm), env(safe-area-inset-top)); width: 48px; height: 48px; border: 0;
  border-radius: 50%; background: var(--scrim); color: var(--color-ink); font-size: 1.5rem; line-height: 1; cursor: pointer;
}
.ann-card__body { padding: var(--space-sm) 56px var(--space-md) var(--space-md); }
.ann-card__title { color: var(--color-ink); font-weight: 600; line-height: 1.3; overflow-wrap: anywhere; }
.ann-card__text { margin-top: var(--space-2xs); font-size: 0.875rem; line-height: 1.5; white-space: pre-line; overflow-wrap: anywhere; }
.ann-card__link { display: inline-block; margin-top: var(--space-xs); color: var(--color-accent); font-size: 0.875rem; text-decoration: underline; text-underline-offset: 3px; }
.ann-card__close {
  position: absolute; right: 4px; top: 4px; width: 44px; height: 44px; border: 0; border-radius: 50%;
  background: var(--scrim); color: var(--color-ink); font-size: 1.375rem; line-height: 1; cursor: pointer;
}
@media (prefers-reduced-motion: reduce) { .ann-pin, .ann-pin__label { transition: none; } }

.pano-toolbar {
  display: flex; gap: 2px; padding: 4px; border-radius: var(--radius-pill); background: var(--scrim);
  -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px);
}
.pano-tool {
  display: inline-grid; place-items: center; width: 40px; height: 40px; border: 0; border-radius: var(--radius-pill);
  background: transparent; color: var(--color-ink); cursor: pointer;
  transition: background-color var(--dur-short) var(--ease-out), transform var(--dur-micro) var(--ease-out);
}
.pano-tool:hover { background: color-mix(in oklab, var(--color-ink) 12%, transparent); }
.pano-tool:active { transform: scale(0.94); }
.pano-tool:disabled { opacity: 0.45; cursor: not-allowed; }
.pano-tool[aria-pressed="true"] { color: var(--color-accent); }
.share-link { position: relative; display: inline-flex; }
.share-note {
  position: absolute; right: 50%; bottom: calc(100% + var(--space-xs)); translate: 50% 0; padding: var(--space-2xs) var(--space-xs);
  border-radius: var(--radius-pill); background: var(--color-accent); color: var(--color-accent-ink);
  font-size: 0.75rem; line-height: 1.3; white-space: nowrap; pointer-events: none;
}
@media (max-width: 639px) {
  .pano-compass { width: 52px; height: 52px; }
  .pano-compass svg { width: 52px; height: 52px; }
  .pano-thumb { width: 72px; height: 48px; }
  /* Seven tools fit a narrow phone by giving up a little width each. */
  .pano-toolbar { max-width: 100%; }
  .pano-tool { flex: 0 1 44px; width: 44px; min-width: 32px; height: 44px; }
}

/* Only an embedded tour has corners to round. */
.pano-stage { border-radius: 0; }
/* Each button holds all the icons it can show; data-icon picks one. */
.pano-tool svg { display: none; }
.pano-tool[data-icon="plus"] .i-plus, .pano-tool[data-icon="minus"] .i-minus, .pano-tool[data-icon="play"] .i-play, .pano-tool[data-icon="pause"] .i-pause,
.pano-tool[data-icon="reset"] .i-reset, .pano-tool[data-icon="pin"] .i-pin, .pano-tool[data-icon="pin-off"] .i-pin-off, .pano-tool[data-icon="share"] .i-share,
.pano-tool[data-icon="check"] .i-check, .pano-tool[data-icon="maximize"] .i-maximize, .pano-tool[data-icon="minimize"] .i-minimize { display: block; }
@media (max-width: 639px) { .pano-chip__hint { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); } }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition-duration: 0.01ms !important; } }
`,it=`/**
 * The viewer of an exported tour (viewer.js). It looks and behaves like the Ronin Creative site's
 * viewer: scene name top left, compass top right, scene thumbnails and a toolbar along the bottom,
 * a slow turn that rests while the visitor looks around, and annotations.
 *
 * A classic script without dependencies beyond Marzipano, data.js and annotations.js. It writes
 * names from data.js as text, never as HTML.
 */
(function () {
  'use strict';

  var DEG = Math.PI / 180;
  /** Slow turn, radians a second, and how long the view rests after the visitor lets go. */
  var TURN_SPEED = 0.2;
  var RESUME_AFTER_MS = 3000;
  var ZOOM_STEP = 12 * DEG;

  var data = window.APP_DATA;
  /** Set by lock.js in a password-protected tour, whose tiles and pictures are encrypted. */
  var lock = window.TOUR_LOCK || null;
  var settings = data.settings || {};
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /** Inside another page's frame, a vertical swipe and the wheel belong to that page. */
  var framed = window.self !== window.top;

  var stage = document.getElementById('stage');
  var mount = document.getElementById('pano');
  var hint = document.getElementById('hint');
  var title = document.getElementById('title');
  var compass = document.getElementById('compass');
  var dial = document.getElementById('dial');
  var thumbs = document.getElementById('thumbs');
  var note = document.getElementById('note');
  var closeButton = document.getElementById('close');
  var layer = document.getElementById('annotations');
  var buttons = {};
  ['in', 'out', 'turn', 'reset', 'ann', 'share', 'full'].forEach(function (id) { buttons[id] = document.getElementById('tool-' + id); });

  function label(button, text) {
    button.setAttribute('aria-label', text);
    button.title = text;
  }
  function slugOf(name) {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }
  function fail() {
    document.getElementById('error').hidden = false;
    stage.classList.add('pano-stage--failed');
  }

  var viewer;
  try {
    viewer = new Marzipano.Viewer(mount, { controls: { mouseViewMode: settings.mouseViewMode || 'drag', scrollZoom: !framed } });
  } catch (error) {
    fail();
    return;
  }

  var ready = false;
  viewer.stage().addEventListener('renderComplete', function (stable) {
    if (!stable || ready) return;
    ready = true;
    hint.textContent = 'Drag to look around';
    sync();
  });

  var current = 0;
  var scenes = data.scenes.map(function (item, index) {
    var tiles = 'tiles/' + item.id;
    var view = new Marzipano.RectilinearView(item.initialViewParameters, Marzipano.RectilinearView.limit.traditional(item.faceSize, 100 * DEG, 120 * DEG));
    var scene = viewer.createScene({
      source: lock ? lock.source(tiles) : Marzipano.ImageUrlSource.fromString(tiles + '/{z}/{f}/{y}/{x}.jpg', { cubeMapPreviewUrl: tiles + '/preview.jpg' }),
      geometry: new Marzipano.CubeGeometry(item.levels),
      view: view,
      pinFirstLevel: true,
    });
    // A missing tile later on only leaves a blurrier patch; fail only if nothing could be drawn.
    scene.layer().textureStore().addEventListener('textureError', function () { if (!ready && index === current) fail(); });
    var frame = 0;
    view.addEventListener('change', function () {
      if (frame || index !== current) return;
      frame = requestAnimationFrame(function () { frame = 0; turnDial(); });
    });
    return { data: item, scene: scene, view: view, slug: slugOf(item.name), annotations: null };
  });

  // ---- Scenes ----
  if (scenes.length > 1) {
    thumbs.hidden = false;
    scenes.forEach(function (item, index) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'pano-thumb';
      label(button, item.data.name);
      // The face the scene opens on, at the first level held in one tile.
      var quarter = ((Math.round(item.data.initialViewParameters.yaw / (Math.PI / 2)) % 4) + 4) % 4;
      var level = item.data.levels.findIndex(function (l) { return !l.fallbackOnly && l.size <= l.tileSize; });
      if (level >= 0) {
        var image = document.createElement('img');
        image.alt = '';
        image.width = 96;
        image.height = 64;
        var face = 'tiles/' + item.data.id + '/' + level + '/' + ['f', 'r', 'b', 'l'][quarter] + '/0/0.jpg';
        if (lock) lock.picture(face).then(function (url) { image.src = url; }, function () {});
        else image.src = face;
        button.append(image);
      }
      var number = document.createElement('span');
      number.className = 'pano-thumb__name';
      number.setAttribute('aria-hidden', 'true');
      number.textContent = String(index + 1);
      button.append(number);
      button.addEventListener('click', function () { if (index !== current) show(index); });
      thumbs.append(button);
    });
  }

  function show(index, look) {
    scenes.forEach(function (item) { if (item.annotations) item.annotations.close(); });
    current = index;
    var item = scenes[index];
    if (look) item.view.setParameters(look);
    item.scene.switchTo({ transitionDuration: calm ? 0 : 400 });
    title.textContent = item.data.name;
    Array.prototype.forEach.call(thumbs.children, function (button, k) { button.setAttribute('aria-pressed', String(k === index)); });
    // A compass that guesses would mislead: it shows only where north is known.
    compass.hidden = !Number.isFinite(item.data.north);
    buttons.ann.hidden = !item.annotations;
    turnDial();
  }

  // ---- Compass ----
  function turnDial() {
    var item = scenes[current];
    if (Number.isFinite(item.data.north)) dial.style.transform = 'rotate(' + (item.data.north - item.view.yaw() / DEG) + 'deg)';
  }
  function lookTo(target) {
    viewer.stopMovement();
    scenes[current].scene.lookTo(target, { transitionDuration: calm ? 0 : 900 });
  }
  compass.addEventListener('click', function () {
    var item = scenes[current];
    lookTo({ yaw: item.data.north * DEG, pitch: item.view.pitch(), fov: item.view.fov() });
  });

  // ---- Slow turn ----
  var rotate = Marzipano.autorotate({ yawSpeed: TURN_SPEED, targetPitch: null, targetFov: null });
  var held = calm || !settings.autorotateEnabled;
  var reading = false;
  var focused = false;
  function sync() {
    if (held || reading || focused || !ready) {
      viewer.setIdleMovement(Infinity, null);
      viewer.stopMovement();
    } else {
      viewer.startMovement(rotate);
      viewer.setIdleMovement(RESUME_AFTER_MS, rotate);
    }
    buttons.turn.setAttribute('aria-pressed', String(held));
    buttons.turn.dataset.icon = held ? 'play' : 'pause';
    label(buttons.turn, held ? 'Start turning the view' : 'Stop turning the view');
  }
  // Keyboard focus rests the view; a mouse click on a button also focuses it and must not.
  stage.addEventListener('focusin', function (event) {
    if (!event.target.matches(':focus-visible')) return;
    focused = true;
    sync();
  });
  stage.addEventListener('focusout', function () { focused = false; sync(); });
  buttons.turn.addEventListener('click', function () { held = !held; sync(); });

  // ---- Zoom and reset ----
  buttons.in.addEventListener('click', function () { scenes[current].view.offsetFov(-ZOOM_STEP); });
  buttons.out.addEventListener('click', function () { scenes[current].view.offsetFov(ZOOM_STEP); });
  buttons.reset.addEventListener('click', function () { lookTo(scenes[current].data.initialViewParameters); });

  // ---- Keyboard ----
  document.addEventListener('keydown', function (event) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    var view = scenes[current].view;
    var step = 8 * DEG;
    if (event.key === 'ArrowLeft') view.offsetYaw(-step);
    else if (event.key === 'ArrowRight') view.offsetYaw(step);
    else if (event.key === 'ArrowUp') view.offsetPitch(-step);
    else if (event.key === 'ArrowDown') view.offsetPitch(step);
    else if (event.key === '+' || event.key === '=') view.offsetFov(-ZOOM_STEP);
    else if (event.key === '-') view.offsetFov(ZOOM_STEP);
    else return;
    viewer.breakIdleMovement();
    event.preventDefault();
  });

  // ---- Annotations ----
  var shown = true;
  (lock ? Promise.resolve(TourAnnotations.parseAnnotations(lock.annotations)) : TourAnnotations.loadAnnotations('annotations.json')).then(function (all) {
    scenes.forEach(function (item) {
      var items = all[item.data.id];
      if (!items || !items.length) return;
      item.annotations = TourAnnotations.mountAnnotations({
        scene: item.scene,
        items: items,
        layer: layer,
        faceSize: item.data.faceSize,
        resolve: lock ? lock.picture : undefined,
        onOpen: function (open) { reading = open; sync(); },
        onHover: function () { viewer.breakIdleMovement(); },
      });
      item.annotations.setShown(shown);
    });
    buttons.ann.hidden = !scenes[current].annotations;
  });
  buttons.ann.addEventListener('click', function () {
    shown = !shown;
    buttons.ann.dataset.icon = shown ? 'pin' : 'pin-off';
    label(buttons.ann, shown ? 'Hide annotations' : 'Show annotations');
    scenes.forEach(function (item) { if (item.annotations) item.annotations.setShown(shown); });
  });

  // ---- Sharing: the address holds the scene and the direction, as #view=scene,yaw,pitch,fov ----
  function readLink() {
    var match = /^#view=([^,]*),(-?[\\d.]+),(-?[\\d.]+),([\\d.]+)$/.exec(window.location.hash);
    if (!match) return null;
    var index = scenes.findIndex(function (item) { return item.slug === match[1]; });
    var look = { yaw: Number(match[2]) * DEG, pitch: Number(match[3]) * DEG, fov: Number(match[4]) * DEG };
    var valid = index >= 0 && Math.abs(look.pitch) <= 90 * DEG && look.fov > 0 && look.fov < 180 * DEG && Number.isFinite(look.yaw);
    return valid ? { index: index, look: look } : null;
  }
  function currentLink() {
    var item = scenes[current];
    var view = item.view;
    var yaw = Math.atan2(Math.sin(view.yaw()), Math.cos(view.yaw()));
    var token = [item.slug, (yaw / DEG).toFixed(1), (view.pitch() / DEG).toFixed(1), (view.fov() / DEG).toFixed(1)].join(',');
    return window.location.href.split('#')[0] + '#view=' + token;
  }
  function copy(text) {
    if (window.isSecureContext && navigator.clipboard) return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return copyOldWay(text); });
    return Promise.resolve(copyOldWay(text));
  }
  function copyOldWay(text) {
    var field = document.createElement('textarea');
    field.value = text;
    field.readOnly = true;
    field.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
    stage.append(field);
    field.select();
    try { return document.execCommand('copy'); } catch (error) { return false; } finally { field.remove(); buttons.share.focus({ preventScroll: true }); }
  }
  var noteTimer = 0;
  buttons.share.addEventListener('click', function () {
    var url = currentLink();
    function copyInstead() {
      copy(url).then(function (done) {
        if (!done) { window.prompt('Copy this link', url); return; }
        note.textContent = 'Link copied';
        note.className = 'share-note';
        buttons.share.dataset.icon = 'check';
        clearTimeout(noteTimer);
        noteTimer = setTimeout(function () { note.textContent = ''; note.className = 'visually-hidden'; buttons.share.dataset.icon = 'share'; }, 2200);
      });
    }
    if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
      navigator.share({ title: document.title + ': ' + scenes[current].data.name, url: url }).catch(function (error) { if (error.name !== 'AbortError') copyInstead(); });
    } else copyInstead();
  });
  window.addEventListener('hashchange', function () {
    var link = readLink();
    if (!link) return;
    held = true;
    sync();
    show(link.index, link.look);
  });

  // ---- Fullscreen ----
  function isFull() { return document.fullscreenElement === stage; }
  function toggleFull() {
    if (isFull()) document.exitFullscreen();
    else stage.requestFullscreen().catch(function () {});
  }
  // Phones without the Fullscreen API already give the tour the whole window.
  buttons.full.hidden = settings.fullscreenButton === false || !document.fullscreenEnabled || !stage.requestFullscreen;
  buttons.full.addEventListener('click', toggleFull);
  closeButton.addEventListener('click', toggleFull);
  document.addEventListener('fullscreenchange', function () {
    var full = isFull();
    stage.classList.toggle('pano-stage--immersive', full);
    closeButton.hidden = !full;
    buttons.full.dataset.icon = full ? 'minimize' : 'maximize';
    buttons.full.setAttribute('aria-pressed', String(full));
    label(buttons.full, full ? 'Leave fullscreen' : 'View the panorama fullscreen');
    touchMode();
    viewer.updateSize();
  });

  // ---- Touch ----
  function inPage() { return framed && !isFull(); }
  function touchMode() {
    var value = inPage() ? 'pan-y' : 'none';
    mount.style.touchAction = value;
    mount.querySelectorAll('*').forEach(function (element) { if (element.style.touchAction) element.style.touchAction = value; });
    if (inPage()) viewer.controls().disableMethod('touchView');
    else viewer.controls().enableMethod('touchView');
  }
  // In a frame one finger dragged sideways turns the view; a vertical swipe scrolls the page.
  var touches = new Set();
  var pointer = null;
  var startX = 0;
  var lastX = 0;
  var turning = false;
  mount.addEventListener('pointerdown', function (event) {
    if (event.pointerType !== 'touch') return;
    touches.add(event.pointerId);
    pointer = touches.size === 1 ? event.pointerId : null;
    startX = lastX = event.clientX;
    turning = false;
  });
  mount.addEventListener('pointermove', function (event) {
    if (event.pointerId !== pointer || !inPage()) return;
    if (!turning) {
      if (Math.abs(event.clientX - startX) < 8) return;
      turning = true;
      lastX = event.clientX;
      return;
    }
    var view = scenes[current].view;
    var box = mount.getBoundingClientRect();
    var hfov = 2 * Math.atan(Math.tan(view.fov() / 2) * (box.width / box.height));
    view.offsetYaw((-(event.clientX - lastX) / box.width) * hfov);
    lastX = event.clientX;
    viewer.breakIdleMovement();
  });
  ['pointerup', 'pointercancel'].forEach(function (type) {
    mount.addEventListener(type, function (event) {
      touches.delete(event.pointerId);
      if (event.pointerId === pointer) pointer = null;
    });
  });

  touchMode();
  sync();
  var link = readLink();
  if (link) { held = true; sync(); }
  show(link ? link.index : 0, link && link.look);
})();
`;function at(e){let t=[{tileSize:256,size:256,fallbackOnly:!0}];for(let n=512;n<=e;n*=2)t.push({tileSize:512,size:n});return t}const ot=(e,t)=>`${e}-${t.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``)||`scene`}`,st=(e,t)=>({scenes:t,name:e,settings:{mouseViewMode:`drag`,autorotateEnabled:!0,fullscreenButton:!0,viewControlButtons:!0}}),ct=(e,t)=>`var APP_DATA = ${JSON.stringify(st(e,t),null,2)};\n`,lt=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),ut={plus:`<path d="M5 12h14M12 5v14"/>`,minus:`<path d="M5 12h14"/>`,play:`<path d="M7 4.5v15l12-7.5z"/>`,pause:`<path d="M8 5v14M16 5v14"/>`,reset:`<path d="M4 4v5h5"/><path d="M4.6 9A8.5 8.5 0 1 1 3.5 13"/>`,pin:`<path d="M12 21.5s7-6.2 7-11.5a7 7 0 0 0-14 0c0 5.3 7 11.5 7 11.5z"/><circle cx="12" cy="10" r="2.6"/>`,"pin-off":`<path d="M8 4.3A7 7 0 0 1 19 10c0 1.6-.6 3.2-1.5 4.7M15.7 17.2A34 34 0 0 1 12 21.5S5 15.3 5 10c0-.9.2-1.7.5-2.5M3 3l18 18"/>`,share:`<circle cx="18" cy="5" r="2.8"/><circle cx="6" cy="12" r="2.8"/><circle cx="18" cy="19" r="2.8"/><path d="M8.5 13.4l7 4.1M15.5 6.5l-7 4.1"/>`,check:`<path d="M5 12.5l4.5 4.5L19 7.5"/>`,maximize:`<path d="M14.5 4H20v5.5M9.5 20H4v-5.5M20 4l-6.5 6.5M4 20l6.5-6.5"/>`,minimize:`<path d="M4 14h6v6M20 10h-6V4M14 10l6.5-6.5M10 14l-6.5 6.5"/>`,close:`<path d="M6 6l12 12M18 6L6 18"/>`},dt=(e,t=18)=>`<svg class="i-${e}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ut[e]}</svg>`,$=(e,t,n,r=``)=>`<button type="button" class="pano-tool" id="tool-${e}" data-icon="${n[0]}" aria-label="${t}" title="${t}"${r}>${n.map(e=>dt(e)).join(``)}</button>`,ft=()=>{let e=[`N`,`E`,`S`,`W`].map((e,t)=>`<text x="32" y="14" transform="rotate(${t*90} 32 32)" class="${e===`N`?`pano-compass__n`:`pano-compass__letter`}" text-anchor="middle" dominant-baseline="middle">${e}</text>`),t=Array.from({length:12},(e,t)=>t%3==0?``:`<line x1="32" y1="5" x2="32" y2="9" transform="rotate(${t*30} 32 32)" class="pano-compass__tick"/>`);return`<svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><circle cx="32" cy="32" r="30" class="pano-compass__ring"/><g id="dial" style="transform-origin:32px 32px">${e.join(``)}${t.join(``)}</g><path d="M32 24 L37 36 L32 33 L27 36 Z" class="pano-compass__needle"/></svg>`};function pt(e,t=!1){return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${lt(e)}</title>
${t?`<meta name="robots" content="noindex">
`:``}<link rel="stylesheet" href="viewer.css">
${t?`<link rel="stylesheet" href="lock.css">
`:``}</head>
<body>
${t?`<form id="lock" class="lock" onsubmit="return false">
  <h1>Private tour</h1>
  <p>Enter the password you were given to open this 360° tour.</p>
  <label for="password">Password</label>
  <input id="password" type="password" autocomplete="current-password" autocapitalize="none" spellcheck="false" aria-describedby="lock-note" autofocus>
  <button type="submit" id="unlock">Open tour</button>
  <p id="lock-note" class="lock__note" role="status" aria-live="polite"></p>
</form>
`:``}<div id="stage" class="pano-stage"${t?` hidden`:``}>
  <div id="pano" class="pano" role="application" aria-label="${t?`360° panorama`:lt(e)}. Use the arrow keys to look around and plus or minus to zoom." tabindex="0"></div>
  <div class="pano-chip">
    <p class="pano-chip__title" id="title"></p>
    <p class="pano-chip__hint" id="hint" role="status" aria-live="polite">Loading the panorama…</p>
  </div>
  <button type="button" id="close" class="icon-btn pano-close" aria-label="Leave fullscreen" hidden>${dt(`close`,20)}</button>
  <button type="button" id="compass" class="pano-compass" aria-label="Face north" title="Face north" hidden>${ft()}</button>
  <div class="pano-dock">
    <div id="thumbs" class="pano-thumbs" role="group" aria-label="Choose a view" hidden></div>
    <div class="pano-toolbar" role="toolbar" aria-label="Panorama controls">
      ${$(`in`,`Zoom in`,[`plus`])}
      ${$(`out`,`Zoom out`,[`minus`])}
      ${$(`turn`,`Stop turning the view`,[`pause`,`play`])}
      ${$(`reset`,`Back to the starting view`,[`reset`])}
      ${$(`ann`,`Hide annotations`,[`pin`,`pin-off`],` hidden`)}
      <span class="share-link">${$(`share`,`Share a link to this view`,[`share`,`check`])}<span id="note" class="visually-hidden" role="status"></span></span>
      ${$(`full`,`View the panorama fullscreen`,[`maximize`,`minimize`])}
    </div>
  </div>
  <div id="annotations" class="ann-layer"></div>
  <div id="error" class="pano-error" role="alert" hidden><p>This panorama could not be shown. Your browser may have 3D graphics switched off, or the page may have been opened straight from a folder: open it through a web server.</p></div>
</div>
<script src="vendor/marzipano.js"><\/script>
${t?``:`<script src="data.js"><\/script>
`}<script src="annotations.js"><\/script>
<script src="${t?`lock`:`viewer`}.js"${t?` onerror="document.getElementById('lock-note').textContent='Part of this tour is missing, so it cannot be opened.'"`:``}><\/script>
</body>
</html>
`}const mt=(e=!1)=>({"viewer.css":rt,"viewer.js":it,...e?{"lock.css":tt,"lock.js":nt}:{}}),ht=self;let gt=!1;var _t=class extends Error{};const vt=()=>{if(gt)throw new _t(`Cancelled`)},yt=e=>ht.postMessage(e);function bt(e){let t=/* @__PURE__ */ new Map,n=n=>{let r=n.split(`/`).slice(0,-1),i=``,a=Promise.resolve(e);for(let e of r){i+=`${e}/`;let n=i;if(!t.has(n)){let r=a.then(t=>t.getDirectoryHandle(e,{create:!0}));r.catch(()=>t.delete(n)),t.set(n,r)}a=t.get(n)}return a},r=e=>e.split(`/`).pop();return{async write(e,t){let i=typeof t==`string`?new Blob([t]):t instanceof Blob?t:new Blob([t]);for(let t=1;;t++)try{let t=await(await(await n(e)).getFileHandle(r(e),{create:!0})).createWritable();await t.write(i),await t.close();return}catch(n){if(t===3)throw Error(`${e} could not be written, so the tour is incomplete (${n instanceof Error?n.message:String(n)}).`,{cause:n});await new Promise(e=>setTimeout(e,t*500))}},async stream(e){let t=await(await(await n(e)).getFileHandle(r(e),{create:!0})).createWritable(),i=[];return{push:e=>i.push(e),flush:async()=>{if(i.length){let e=new Blob(i);i=[],await t.write(e)}},close:async()=>{i.length&&await t.write(new Blob(i)),i=[],await t.close()}}},finish:async()=>null}}function xt(e){return{write:async()=>{throw Error(`single-file sink`)},async stream(){let t=await e.createWritable(),n=[];return{push:e=>n.push(e),flush:async()=>{if(n.length){let e=new Blob(n);n=[],await t.write(e)}},close:async()=>{n.length&&await t.write(new Blob(n)),n=[],await t.close()}}},finish:async()=>null}}function St(e){let t=[];return{write:async()=>{throw Error(`single-file sink`)},async stream(){let e=[];return{push:t=>e.push(t),flush:async()=>{e.length&&(t.push(new Blob(e)),e=[])},close:async()=>{e.length&&t.push(new Blob(e)),e=[]}}},finish:async()=>new Blob(t,{type:e})}}function Ct(){let e=[],t=[],n=new re((n,r)=>{if(n)throw n;t.push(r),t.length>64&&(e.push(new Blob(t)),t=[])}),r=async(e,t)=>{let r=new q(e);n.add(r),r.push(t,!0)};return{async write(e,t){let n=typeof t==`string`?U(t):t instanceof Blob?new Uint8Array(await t.arrayBuffer()):t;await r(e,n)},async stream(e){let t=new q(e);return n.add(t),{push:e=>t.push(e),flush:async()=>void 0,close:async()=>t.push(/* @__PURE__ */ new Uint8Array,!0)}},async finish(){return n.end(),t.length&&e.push(new Blob(t)),new Blob(e,{type:`application/zip`})}}}var wt=class{r;images;budget;order=[];warnings=/* @__PURE__ */ new Set;constructor(e,t,n){this.r=e,this.images=t,this.budget=n}bytes(e){let t=this.images.find(t=>t.id===e),n=Math.min(1,this.r.maxTextureSize/Math.max(t.width,t.height));return t.width*t.height*n*n*4*1.34}plan(e){let t=[...e].sort((e,t)=>Number(this.r.hasTexture(t))-Number(this.r.hasTexture(e))),n=[],r=[],i=0;for(let e of t){let t=this.bytes(e);r.length&&i+t>this.budget&&(n.push(r),r=[],i=0),r.push(e),i+=t}return r.length&&n.push(r),n}async ensure(e){let t=new Set(e);for(let n of e){if(this.r.hasTexture(n)){this.order=[...this.order.filter(e=>e!==n),n];continue}let e=this.images.find(e=>e.id===n),r=this.bytes(n);for(;this.r.textureBytes+r>this.budget;){let e=this.order.find(e=>!t.has(e));if(!e)break;this.r.deleteTexture(e),this.order=this.order.filter(t=>t!==e)}let i=this.r.maxTextureSize,a={imageOrientation:`from-image`,premultiplyAlpha:`none`,colorSpaceConversion:`none`};if(e.width>i||e.height>i){let t=i/Math.max(e.width,e.height);Object.assign(a,{resizeWidth:Math.floor(e.width*t),resizeHeight:Math.floor(e.height*t),resizeQuality:`high`}),this.warnings.add(`${e.name} is larger than this GPU's ${i}px texture limit and was downscaled.`)}let o=await createImageBitmap(e.file,a);this.r.setTexture(n,o),o.close(),this.order.push(n)}}};const Tt=e=>e.cap?{frame:e.cap.frame,dir:e.cap.dir,radius:e.cap.radius}:void 0;function Et(e){return e.images.map(e=>({textureKey:e.id,R:me(e.q),lens:e.lens,gain:e.gain,weight:e.weight,seamIndex:e.seamIndex}))}async function Dt(e,t,n,r,i,a){if(e.usesSeams(i)){let t=new Set(r);e.scorePass(n.filter(e=>t.has(e.textureKey)),i,!0)}let o=t.plan(r);o.length||o.push([]);for(let r=0;r<o.length;r++){await t.ensure(o[r]);let a=new Set(o[r]);e.accumulate(n.filter(e=>a.has(e.textureKey)),i,r===0)}e.resolveTo(i,a)}function Ot(e,t,n,r,i,a){let o=Ge(e,t,{lens:a.lens,q:a.q},24),s=se(e)?2*Math.PI:0,c=1/0,l=-1/0,u=1/0,d=-1/0;for(let e of o)for(let[t,r]of e){let e=t;if(s)for(;e<n.x0;)e+=s;c=Math.min(c,r),l=Math.max(l,r),u=Math.min(u,e),d=Math.max(d,e)}if(!Number.isFinite(c))return[0,r,0,i];let f=me(a.q),p=[t[1],t[4],t[7]],m=[f[0]*p[0]+f[3]*p[1]+f[6]*p[2],f[1]*p[0]+f[4]*p[1]+f[7]*p[2],f[2]*p[0]+f[5]*p[1]+f[8]*p[2]],h=We(a.lens,0,0),g=Math.abs(h[0]/h[2])*1.05,_=e=>e[2]>0&&Math.abs(e[0]/e[2])<g&&Math.abs(e[1]/e[2])<g,v=_(m),y=_(m.map(e=>-e)),b=e=>(n.y1-e)/(n.y1-n.y0)*i,x=e=>(e-n.x0)/(n.x1-n.x0)*r,S=b(l)-8,C=b(c)+8;v&&(S=0),y&&(C=i);let w=x(u)-8,T=x(d)+8;return(o.length>1||v||y||s&&d-u>Math.PI)&&(w=0,T=r),[Math.max(0,Math.floor(w)),Math.min(r,Math.ceil(T)),Math.max(0,Math.floor(S)),Math.min(i,Math.ceil(C))]}async function kt(e,t,n,r,i,a){let{W:o,H:s}=r,c=Math.min(4096,o),l=e.createReadTarget(c,256),u=new Uint8Array(o*256*4),d=new Uint8Array(c*256*4),f=Et(n),p=n.images.map(e=>Ot(r.kind,r.pano,r.rect,o,s,e));try{for(let m=0;m<s;m+=256){vt();let h=Math.min(256,s-m);for(let i=0;i<o;i+=c){let a=Math.min(c,o-i);await Dt(e,t,f,n.images.filter((e,t)=>p[t][3]>m&&p[t][2]<m+h&&p[t][1]>i&&p[t][0]<i+a).map(e=>e.id),{projection:r.kind,rect:r.rect,fullWidth:o,fullHeight:s,offsetX:i,offsetY:m,width:c,height:256,pano:r.pano,mode:`blend`,background:r.background,checker:!1,featherPow:n.featherPow,seams:n.seams,seamSharpness:n.seamSharpness,seamMap:!!n.seamMap,cap:Tt(n)},l.fb),l.read(d);for(let e=0;e<h;e++)u.set(d.subarray(e*c*4,e*c*4+a*4),(e*o+i)*4)}await i(u.subarray(0,o*h*4),h),a((m+h)/s)}}finally{l.dispose()}}async function At(e,t,n,r,i,a,o,s,c,l){let u=await r.stream(i),d=n.format===`png`&&n.background===`transparent`,f=n.background===`white`?[1,1,1,1]:d?[0,0,0,0]:[0,0,0,1],p=n.format===`png`?new He(a,o,d,u.push):new Re(a,o,{quality:n.quality,subsampling:n.quality>=95?`444`:`420`},u.push);await kt(e,t,n,{kind:s,rect:c,pano:n.pano,W:a,H:o,background:f},async(e,t)=>{p.pushRows(e,t),await u.flush()},l),p.finish(),await u.close()}const jt={f:[[0,0,1],[1,0,0],[0,1,0]],r:[[1,0,0],[0,0,-1],[0,1,0]],b:[[0,0,-1],[-1,0,0],[0,1,0]],l:[[-1,0,0],[0,0,1],[0,1,0]],u:[[0,1,0],[1,0,0],[0,0,-1]],d:[[0,-1,0],[1,0,0],[0,0,1]]};async function Mt(e){let t=await fetch(e);if(!t.ok)throw Error(`A viewer file could not be loaded. Check your connection, reload the page and export again.`);return t.blob()}async function Nt(e,t,n,r,i){i(0,`Viewer files`);let a=Ye(12),o=(e,t)=>a.run(async()=>r.write(e,await t()));try{await o(`annotations.js`,Qe),await o(`vendor/marzipano.js`,()=>Mt(ie)),await o(`vendor/LICENSE-marzipano.txt`,()=>X);for(let[e,t]of Object.entries(mt(!!n.password)))await o(e,()=>t);return await o(`vendor/geologica.woff2`,()=>Mt(J)),await o(`vendor/LICENSE-geologica.txt`,()=>Y),await o(`NOTICE.txt`,()=>`This tour uses Marzipano (https://www.marzipano.net), Copyright 2016 Google Inc.,
licensed under the Apache License, Version 2.0 (vendor/LICENSE-marzipano.txt).
It uses the Geologica typeface, licensed under the SIL Open Font License 1.1
(vendor/LICENSE-geologica.txt).
Made with OpenPanoStudio.
`),await a.drain(),await Pt(e,t,n,r,a,i)}finally{await a.settle()}}async function Pt(e,t,n,r,i,a){vt();let o=n.faceSize,s=n.password?await Je(n.password):null,c=s?`0-scene`:ot(0,n.sceneName),l=async(e,t)=>s?r.write(qe(e),await s.encrypt(e,t)):r.write(e,t),u=at(o),d=u.filter(e=>!e.fallbackOnly).map(e=>e.size),f=e.createReadTarget(512,512),p=/* @__PURE__ */ new Uint8Array(1048576),m=[],h=()=>{let e=m.pop()??new OffscreenCanvas(512,512);return e.getContext(`2d`).putImageData(new ImageData(new Uint8ClampedArray(p.buffer),512,512),0,0),e},g={},_=Et(n),v=d.reduce((e,t)=>e+(t/512)**2,0)*6,y=0;try{for(let[r,[o,u,b]]of Object.entries(jt)){let x=pe(u,b,o),S=le(n.pano,x),C=n.images.map(e=>{let t=me(e.q);return[t[2],t[5],t[8]]}),w=n.images.map(e=>Math.atan(Math.hypot(e.lens.width,e.lens.height)/2/e.lens.focalPx)),T=(e,t)=>{let r=[u[0]*e+b[0]*t+o[0],u[1]*e+b[1]*t+o[1],u[2]*e+b[2]*t+o[2]],i=Math.hypot(r[0],r[1],r[2]),a=n.pano;return[(a[0]*r[0]+a[1]*r[1]+a[2]*r[2])/i,(a[3]*r[0]+a[4]*r[1]+a[5]*r[2])/i,(a[6]*r[0]+a[7]*r[1]+a[8]*r[2])/i]},E=(e,t)=>Math.acos(Math.max(-1,Math.min(1,e[0]*t[0]+e[1]*t[1]+e[2]*t[2]))),D=(e,t,r,i)=>{let a=T((e+t)/2,(r+i)/2),o=Math.max(...[[e,r],[e,i],[t,r],[t,i]].map(([e,t])=>E(a,T(e,t))));return n.images.filter((e,t)=>E(C[t],a)<w[t]+o+.03).map(e=>e.id)};for(let o=0;o<d.length;o++){let u=d[o],g=u/512;for(let d=0;d<g;d++)for(let b=0;b<g;b++){vt();let x=b/g*2-1,C=(b+1)/g*2-1,w=1-d/g*2;await Dt(e,t,_,D(x,C,1-(d+1)/g*2,w),{projection:`rectilinear`,rect:{x0:-1,x1:1,y0:-1,y1:1},fullWidth:u,fullHeight:u,offsetX:b*512,offsetY:d*512,width:512,height:512,pano:S,mode:`blend`,background:[0,0,0,1],checker:!1,featherPow:n.featherPow,seams:n.seams,seamSharpness:n.seamSharpness,seamMap:!!n.seamMap,cap:Tt(n)},f.fb),f.read(p);let T=h();await i.run(async()=>{let e=await T.convertToBlob({type:`image/jpeg`,quality:n.tileQuality/100});m.push(T),await l(`tiles/${c}/${o+1}/${r}/${d}/${b}.jpg`,e),y++,y%8==0&&a(y/v*(n.includeEquirect&&!s?.6:.97),`Tiles: ${y} of ${v}`)})}}await Dt(e,t,_,D(-1,1,-1,1),{projection:`rectilinear`,rect:{x0:-1,x1:1,y0:-1,y1:1},fullWidth:256,fullHeight:256,offsetX:0,offsetY:0,width:512,height:512,pano:S,mode:`blend`,background:[0,0,0,1],checker:!1,featherPow:n.featherPow,seams:n.seams,seamSharpness:n.seamSharpness,seamMap:!!n.seamMap,cap:Tt(n)},f.fb),f.read(p);let O=h();g[r]=await createImageBitmap(O,0,0,256,256),m.push(O)}let r=new OffscreenCanvas(256,1536),o=r.getContext(`2d`);`bdflru`.split(``).forEach((e,t)=>{o.drawImage(g[e],0,t*256),g[e].close()}),await l(`tiles/${c}/preview.jpg`,await r.convertToBlob({type:`image/jpeg`,quality:.85}))}finally{f.dispose()}let b={id:c,name:n.sceneName,levels:u,faceSize:o,...n.north===null?{}:{north:n.north},initialViewParameters:n.opening,linkHotspots:[],infoHotspots:[]};s?(await r.write(`lock.json`,s.json),await l(`tour.json`,JSON.stringify({data:st(n.sceneName,[b]),annotations:$e(c,n.annotations.items)}))):(await r.write(`data.js`,ct(n.sceneName,[b])),await r.write(`annotations.json`,et(c,n.annotations.items)));for(let e of n.annotations.images)await i.run(async()=>l(e.path,await(await fetch(e.dataUrl)).blob()));if(n.includeEquirect&&!s){let i=o*4,s=o*2;await At(e,t,{...n,format:`jpeg`},r,`${c}.jpg`,i,s,`equirectangular`,{x0:-Math.PI,x1:Math.PI,y0:-Math.PI/2,y1:Math.PI/2},e=>a(.6+e*.38,`Equirectangular image`))}return await i.drain(),vt(),await r.write(`index.html`,s?pt(`Private tour`,!0):pt(n.sceneName)),{sceneId:c,levels:u}}async function Ft(e){let t=performance.now(),n=new OffscreenCanvas(16,16).getContext(`webgl2`,{antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!0});if(!n)throw Error(`WebGL2 on OffscreenCanvas is not available in this browser, so export cannot run here.`);let r=new we(n);e.seamMap&&r.setSeamMap(e.seamMap.labels,e.seamMap.width,e.seamMap.height),e.cap?.image&&(r.setCapTexture(e.cap.image),e.cap.image.close());let i=new wt(r,e.images,e.gpuBudgetBytes),a=(e,t)=>yt({kind:`progress`,fraction:e,message:t});try{if(e.kind===`image`){let n=e.fileHandle?xt(e.fileHandle):St(e.format===`png`?`image/png`:`image/jpeg`);return await At(r,i,e,n,e.fileName,e.width,e.height,e.projection,e.rect,e=>a(e,`Rendering ${Math.round(e*100)}%`)),{blob:await n.finish(),fileName:e.fileName,ms:performance.now()-t,warnings:[...i.warnings]}}let n=e.dirHandle?bt(e.dirHandle):Ct(),o=await Nt(r,i,e,n,a);return{blob:await n.finish(),fileName:e.fileName,ms:performance.now()-t,warnings:[...i.warnings],sceneId:o.sceneId}}finally{r.dispose()}}ht.onmessage=async e=>{let t=e.data;if(t.kind===`cancel`)gt=!0;else{gt=!1;try{let e=await Ft(t.job);yt({kind:`result`,result:e})}catch(e){yt({kind:`error`,message:e instanceof Error?e.message:String(e),cancelled:e instanceof _t})}}};