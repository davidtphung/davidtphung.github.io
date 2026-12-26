import"./modulepreload-polyfill-B5Qt9EMX.js";/* empty css            *//* empty css                   */import{I as ee,F as Ct,u as bt,v as O,w as ie,B as ht,r as $t,e as y,x as ne,y as nt,U as Nt,V as se,z as st,M as Mt,E as Y,J as oe,q as ae,o as re,W as le,S as ce,P as de,b as Wt,c as Ht,T as he,i as fe}from"./three.module-BE5FFIW8.js";import{O as ue}from"./OrbitControls-DwsPph3w.js";import{R as at,A as pe}from"./data-DVq9c97d.js";import{r as q,a as me,c as Tt,d as ge}from"./orbit-BLtntwJu.js";import{e as b,g as Ut,c as Gt}from"./util-yDrl9mMQ.js";import{t as Vt}from"./clock-9o4ljmHe.js";import{p as ye,s as we,c as zt,a as ve}from"./frame-context-43-KPoBh.js";const kt=new ht,tt=new y;class qt extends ee{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Ct(t,3)),this.setAttribute("uv",new Ct(e,2))}applyMatrix4(t){const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const n=this.attributes.instanceStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{const i=new bt(e,6,1);this.setAttribute("instanceStart",new O(i,3,0)),this.setAttribute("instanceEnd",new O(i,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{const i=new bt(e,6,1);this.setAttribute("instanceColorStart",new O(i,3,0)),this.setAttribute("instanceColorEnd",new O(i,3,3))}return this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new ie(t.geometry)),this}fromLineSegments(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ht);const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),kt.setFromBufferAttribute(e),this.boundingBox.union(kt))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $t),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){const n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)tt.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(tt)),tt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(tt));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}st.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new se},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};nt.line={uniforms:Nt.merge([st.common,st.fog,st.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class At extends ne{constructor(t){super({type:"LineMaterial",uniforms:Nt.clone(nt.line.uniforms),vertexShader:nt.line.vertexShader,fragmentShader:nt.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const mt=new Y,Pt=new y,It=new y,x=new Y,S=new Y,C=new Y,gt=new y,yt=new ae,E=new oe,Bt=new y,et=new ht,it=new $t,T=new Y;let U,j;function Rt(o,t,e){return T.set(0,0,-t,1).applyMatrix4(o.projectionMatrix),T.multiplyScalar(1/T.w),T.x=j/e.width,T.y=j/e.height,T.applyMatrix4(o.projectionMatrixInverse),T.multiplyScalar(1/T.w),Math.abs(Math.max(T.x,T.y))}function be(o,t){const e=o.matrixWorld,n=o.geometry,i=n.attributes.instanceStart,s=n.attributes.instanceEnd,a=Math.min(n.instanceCount,i.count);for(let l=0,h=a;l<h;l++){E.start.fromBufferAttribute(i,l),E.end.fromBufferAttribute(s,l),E.applyMatrix4(e);const d=new y,p=new y;U.distanceSqToSegment(E.start,E.end,p,d),p.distanceTo(d)<j*.5&&t.push({point:p,pointOnLine:d,distance:U.origin.distanceTo(p),object:o,face:null,faceIndex:l,uv:null,uv1:null})}}function xe(o,t,e){const n=t.projectionMatrix,s=o.material.resolution,a=o.matrixWorld,l=o.geometry,h=l.attributes.instanceStart,d=l.attributes.instanceEnd,p=Math.min(l.instanceCount,h.count),r=-t.near;U.at(1,C),C.w=1,C.applyMatrix4(t.matrixWorldInverse),C.applyMatrix4(n),C.multiplyScalar(1/C.w),C.x*=s.x/2,C.y*=s.y/2,C.z=0,gt.copy(C),yt.multiplyMatrices(t.matrixWorldInverse,a);for(let u=0,c=p;u<c;u++){if(x.fromBufferAttribute(h,u),S.fromBufferAttribute(d,u),x.w=1,S.w=1,x.applyMatrix4(yt),S.applyMatrix4(yt),x.z>r&&S.z>r)continue;if(x.z>r){const L=x.z-S.z,M=(x.z-r)/L;x.lerp(S,M)}else if(S.z>r){const L=S.z-x.z,M=(S.z-r)/L;S.lerp(x,M)}x.applyMatrix4(n),S.applyMatrix4(n),x.multiplyScalar(1/x.w),S.multiplyScalar(1/S.w),x.x*=s.x/2,x.y*=s.y/2,S.x*=s.x/2,S.y*=s.y/2,E.start.copy(x),E.start.z=0,E.end.copy(S),E.end.z=0;const v=E.closestPointToPointParameter(gt,!0);E.at(v,Bt);const D=re.lerp(x.z,S.z,v),B=D>=-1&&D<=1,pt=gt.distanceTo(Bt)<j*.5;if(B&&pt){E.start.fromBufferAttribute(h,u),E.end.fromBufferAttribute(d,u),E.start.applyMatrix4(a),E.end.applyMatrix4(a);const L=new y,M=new y;U.distanceSqToSegment(E.start,E.end,M,L),e.push({point:M,pointOnLine:L,distance:U.origin.distanceTo(M),object:o,face:null,faceIndex:u,uv:null,uv1:null})}}}class Se extends Mt{constructor(t=new qt,e=new At({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,i=new Float32Array(2*e.count);for(let a=0,l=0,h=e.count;a<h;a++,l+=2)Pt.fromBufferAttribute(e,a),It.fromBufferAttribute(n,a),i[l]=l===0?0:i[l-1],i[l+1]=i[l]+Pt.distanceTo(It);const s=t.attributes.instanceDistanceStart;if(s!==void 0&&s.count===e.count)s.data.array=i,s.data.needsUpdate=!0;else{const a=new bt(i,2,1);t.setAttribute("instanceDistanceStart",new O(a,1,0)),t.setAttribute("instanceDistanceEnd",new O(a,1,1))}return this}raycast(t,e){const n=this.material.worldUnits,i=t.camera;if(i===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const s=t.params.Line2!==void 0&&t.params.Line2.threshold||0;U=t.ray;const a=this.matrixWorld,l=this.geometry,h=this.material;j=h.linewidth+s,l.boundingSphere===null&&l.computeBoundingSphere(),it.copy(l.boundingSphere).applyMatrix4(a);let d;if(n)d=j*.5;else{const r=Math.max(i.near,it.distanceToPoint(U.origin));d=Rt(i,r,h.resolution)}if(it.radius+=d,U.intersectsSphere(it)===!1)return;l.boundingBox===null&&l.computeBoundingBox(),et.copy(l.boundingBox).applyMatrix4(a);let p;if(n)p=j*.5;else{const r=Math.max(i.near,et.distanceToPoint(U.origin));p=Rt(i,r,h.resolution)}et.expandByScalar(p),U.intersectsBox(et)!==!1&&(n?be(this,e):xe(this,i,e))}onBeforeRender(t){const e=this.material.uniforms;e&&e.resolution&&(t.getViewport(mt),this.material.uniforms.resolution.value.set(mt.z,mt.w))}}class Jt extends qt{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const e=t.length-3,n=new Float32Array(2*e);for(let i=0;i<e;i+=3)n[2*i]=t[i],n[2*i+1]=t[i+1],n[2*i+2]=t[i+2],n[2*i+3]=t[i+3],n[2*i+4]=t[i+4],n[2*i+5]=t[i+5];return super.setPositions(n),this}setColors(t){const e=t.length-3,n=new Float32Array(2*e);for(let i=0;i<e;i+=3)n[2*i]=t[i],n[2*i+1]=t[i+1],n[2*i+2]=t[i+2],n[2*i+3]=t[i+3],n[2*i+4]=t[i+4],n[2*i+5]=t[i+5];return super.setColors(n),this}setFromPoints(t){const e=t.length-1,n=new Float32Array(6*e);for(let i=0;i<e;i++)n[6*i]=t[i].x,n[6*i+1]=t[i].y,n[6*i+2]=t[i].z||0,n[6*i+3]=t[i+1].x,n[6*i+4]=t[i+1].y,n[6*i+5]=t[i+1].z||0;return super.setPositions(n),this}fromLine(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}}class Ee extends Se{constructor(t=new Jt,e=new At({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}}let Me;const Ae=()=>Me??=Promise.all(["frame-map","photos"].map(o=>fetch("./"+o+".json").then(t=>t.json()))),f=o=>document.getElementById(o);class _e{constructor(t,e,n){this.cam=t,this.sky=e,this.pause=n,f("openFrame").onclick=()=>this.inspect(),this.dialog.querySelector("button").onclick=()=>this.dialog.close(),this.dialog.onclose=()=>{this.release(),f("scanPanel").replaceChildren()};let i=[0,0];e.addEventListener("pointerdown",s=>i=[s.clientX,s.clientY]),e.addEventListener("pointerup",s=>{if(!this.visible||!this.dots.length||Math.hypot(s.clientX-i[0],s.clientY-i[1])>6)return;const a=e.getBoundingClientRect();let l=s.pointerType==="touch"?20:12,h,d=1/0;for(const p of this.dots){const r=Math.hypot(p.x+a.left-s.clientX,p.y+a.top-s.clientY),u=Math.abs(p.r.p.t-this.latest);(r<l-.3||r<=l+.3&&u<d)&&(l=r,h=p.r,d=u)}h&&this.choose(h,!0)}),f("pinsToggle").onclick=()=>{this.visible=!this.visible,f("pinsToggle").setAttribute("aria-pressed",String(this.visible)),this.draw()},f("priorFrame").onclick=()=>this.move(-1),f("nextFrame").onclick=()=>this.move(1),f("frameFilter").onchange=()=>this.filter(),this.search.oninput=()=>this.filter(),this.search.onkeydown=s=>{s.key==="Enter"&&this.shown.length&&this.choose(this.shown[0],!0)},this.select.onchange=()=>{const s=this.shown[this.select.selectedIndex];s&&this.choose(s,!0)},f("followFrames").onclick=()=>this.follow(!0),this.density.onclick=s=>{const a=(s.clientX-this.density.getBoundingClientRect().left)/this.density.clientWidth*this.duration;this.timed.length&&this.choose(this.nearest(a),!0)}}cam;sky;pause;timed=[];records=[];current;shown=[];overlay=f("exposures");density=f("density");visible=!0;dots=[];segment=[];generation=0;duration=0;latest=0;active;point;jump;lastFollow=0;key="";savedCatalog;release=()=>{};dialog=f("flightScan");async inspect(){const t=this.current;if(!t)return;this.pause();const{id:e,photo:n}=t,i="./photos.html#id="+encodeURIComponent(e);if(!n||!n.scans?.length&&!ye(n)){location.href=i;return}const s=f("scanPanel");this.dialog.querySelector("strong").textContent=e,this.dialog.querySelector("a").href=i,s.textContent="Loading catalog…",this.dialog.showModal();try{const[a,l]=await(this.savedCatalog??=Promise.all(["scans","scan-albums"].map(h=>fetch("./"+h+".json").then(d=>d.json()))));this.dialog.open&&this.current===t&&(this.release=we(s,n,a,l,null,()=>{}))}catch{this.savedCatalog=void 0,s.textContent="Unable to load this scan. Open photo details for source links."}}get select(){return f("frameSelect")}get search(){return f("frameSearch")}clear(){this.generation++,this.dialog.open&&this.dialog.close(),f("photoClock").textContent="",this.active=void 0,this.current=void 0,this.key="",this.dots=[],this.records=[],this.timed=[],this.shown=[],this.segment=[],this.search.value="",f("frameFilter").value="";for(const t of["exposures","rollPanel","pinsToggle","density","openFrame"])f(t).hidden=!0}async load(t,e,n,i){const s=this.generation,[a,l]=await Ae();if(s!==this.generation)return;const h=t.id==="astp"?75:+t.id.slice(1),d=new Map(l.filter(c=>c.m===h).map(c=>[c.id,c]));if(this.records=Object.entries(a.frames).filter(([,c])=>c.m===h).map(([c,w])=>({id:c,p:w,photo:d.get(c)})),!this.records.length)return;this.active=t,this.point=e,this.jump=n,this.duration=t.duration_s||0,this.records.sort((c,w)=>(c.p.t??c.p.from??1/0)-(w.p.t??w.p.from??1/0)||c.id.localeCompare(w.id)),this.timed=this.records.filter(c=>c.p.t!=null&&c.p.t>=0&&c.p.t<=this.duration&&c.p.kind!=="ground");const p=this.records.filter(c=>c.p.from!=null&&c.p.t==null),r=this.records.reduce((c,w)=>c+(w.photo?.scans?.length||0),0);f("rollStats").textContent=this.records.length.toLocaleString()+" records · "+r.toLocaleString()+" scans · "+this.records.filter(c=>c.p.t!=null).length.toLocaleString()+" timed · "+p.length.toLocaleString()+" intervals",f("rollPanel").hidden=!1,this.overlay.hidden=!this.duration,f("pinsToggle").hidden=!this.duration,this.density.hidden=!this.duration||!this.timed.length,f("followFrames").hidden=!this.timed.length,this.filter(!1),this.project();const u=this.records.find(c=>c.id===i);u?this.choose(u,!0,!1):this.follow(!1)}nearest(t){let e=0,n=this.timed.length;for(;e<n;){const i=e+n>>1;this.timed[i].p.t<t?e=i+1:n=i}return e&&(!this.timed[e]||t-this.timed[e-1].p.t<=this.timed[e].p.t-t)&&e--,this.timed[e]}follow(t){if(this.timed.length)this.choose(this.nearest(this.latest),t);else if(this.records.length){const e=this.records.find(n=>n.p.from!=null&&n.p.from<=this.latest&&n.p.to>=this.latest);this.choose(e||this.records[0],!1)}}filter(t=!0){const e=f("frameFilter").value,n=this.search.value.toLowerCase().trim();this.shown=this.records.filter(i=>{const{p:s,photo:a}=i;return e==="timed"&&s.t==null||e==="window"&&(s.t!=null||s.from==null)||e==="other"&&(s.t!=null||s.from!=null)||e==="scan"&&!a?.scans?.length?!1:!n||[i.id,a?.caption,s.basis,...a?.scans||[]].join(" ").toLowerCase().includes(n)}),this.select.innerHTML=this.shown.map(({id:i,p:s})=>`<option value="${b(i)}">${b(i)} · ${zt(s)}</option>`).join(""),t&&(this.shown.length?this.choose(this.shown[0],!0):(f("frameDetails").textContent="No records match this search.",this.current=void 0,f("openFrame").hidden=!0,this.segment=[],this.refresh()))}move(t){const e=this.shown[this.select.selectedIndex+t];e&&this.choose(e,!0)}refresh(){const t=this.select.selectedIndex;f("priorFrame").toggleAttribute("disabled",t<=0),f("nextFrame").toggleAttribute("disabled",t<0||t>=this.shown.length-1),this.draw(),this.paintDensity()}choose(t,e,n=!0){if(!this.active)return;this.shown.includes(t)||(this.search.value="",f("frameFilter").value="",this.filter(!1)),this.current=t,this.select.value=t.id;const{id:i,p:s,photo:a}=t,l=this.active.events.find(v=>v.id===s.event),h="./photos.html#id="+encodeURIComponent(i),d=a?.hd?"./"+a.hd:a?.thumb?"./mission/thumbs/"+encodeURIComponent(i)+".webp":"",p=a?.scans?.length?"Open original"+(a.scans.length>1?"s":""):"Photo record",r=s.kind==="surface"?"Landing area":s.kind==="ground"?"Ground record":s.kind==="flight"?"Flight":"Unlocated",u=f("openFrame");u.hidden=!1,u.innerHTML=(d?'<img alt="" src="'+d+'">':"")+"<span>"+b(i)+"<small>"+p+" →</small></span>";const c=s.kind==="ground"?"Ground record. No spacecraft location assigned.":s.t!=null?(s.kind==="surface"?"Surface context at the landing area.":"Time cue on the modeled flight path.")+" The shutter time may differ.":s.from!=null?"The band marks the available interval. The exact exposure time is unknown.":"No exposure time or spacecraft position assigned.",w=s.kind==="surface"?' <a class="btn" href="./mission/walk.html#a'+s.m+'">Photo walk</a>':"";f("frameDetails").innerHTML=`<a href="${h}" class="frameImage">${d?'<img src="'+d+'" alt="'+b(i)+'">':"<span>"+b(i.split("-").at(-1))+"</span>"}</a>
   <div><strong>${b(i)}</strong> <span class="cue">${zt(s)}</span>
   <p>${b(s.label)} · ${b(s.basis)} · ${r}${s.conflict?" · Conflicting sources":""}</p>
   <p>${c} ${l?"Prior event · "+b(l.label):""}</p>
   <a class="btn" href="${h}">${p} →</a>${w}${ve(s,i)}
   <a href="${b(s.source)}" target="_blank" rel="noopener">Evidence ↗</a></div>`,this.range(),e&&this.duration&&(s.t!=null||s.from!=null)&&this.jump?.(s.t??s.from),n&&e&&history.replaceState(null,"","#"+this.active.id+"?photo="+encodeURIComponent(i)),this.refresh()}range(){this.segment=[];const t=this.current?.p;if(!t||t.t!=null||t.from==null||t.to==null||!this.point||!this.duration)return;const e=this.active&&at[this.active.id]?Math.min(t.to-t.from,q(this.active.id)):t.to-t.from;for(let n=0;n<=480;n++)this.segment.push(this.point(t.from+e*n/480,t.kind==="surface"))}project(){!this.active||!this.point||!this.duration||(this.dots=this.timed.map(t=>({r:t,v:this.point(t.p.t,t.p.kind==="surface"),x:-1e5,y:-1e5})),this.range(),this.paintDensity(),this.draw())}tick(t,e){if(this.latest=t,!this.active||!this.duration)return;const n=f("photoClock");if(n.textContent="T+ "+Ut(t)+" · GET "+Ut(Vt(this.active.id==="a17"?17:0,t)),!(e&&performance.now()-this.lastFollow<150)){if(this.lastFollow=performance.now(),this.timed.length){const i=this.nearest(t);this.key!==i.id&&(f("followFrames").textContent="Nearest · "+i.id,this.key=i.id)}this.paintDensity()}}paintDensity(){if(this.density.hidden)return;const t=this.density,e=600,n=28;t.width=e,t.height=n;const i=t.getContext("2d"),s=new Uint16Array(e);for(const h of this.timed)s[Math.min(e-1,Math.floor(h.p.t/this.duration*e))]++;const a=Math.log1p(Math.max(...s));i.fillStyle="#8abdd2",s.forEach((h,d)=>{h&&i.fillRect(d,n,1,-(4+(n-4)*Math.log1p(h)/a))});const l=this.current?.p;l&&(i.fillStyle="#ffb95494",l.t!=null?i.fillRect(l.t/this.duration*e-1,0,3,n):l.from!=null&&i.fillRect(l.from/this.duration*e,0,(l.to-l.from)/this.duration*e,n)),i.fillStyle="#fff",i.fillRect(this.latest/this.duration*e,0,1.5,n)}draw(){const t=this.overlay;if(t.hidden)return;const e=t.clientWidth,n=t.clientHeight,i=Math.min(2,devicePixelRatio);(t.width!==Math.round(e*i)||t.height!==Math.round(n*i))&&(t.width=Math.round(e*i),t.height=Math.round(n*i));const s=t.getContext("2d");if(s.setTransform(i,0,0,i,0,0),s.clearRect(0,0,e,n),!this.visible)return;const a=new y,l=d=>(a.copy(d).project(this.cam),a.x=(a.x+1)*e/2,a.y=(1-a.y)*n/2,Math.abs(a.z)<1);if(this.segment.length){let d=!1;s.beginPath();for(const p of this.segment){if(!l(p)){d=!1;continue}d?s.lineTo(a.x,a.y):s.moveTo(a.x,a.y),d=!0}s.strokeStyle="#ffbb55ac",s.lineWidth=6,s.stroke(),this.current?.p.kind==="surface"&&l(this.segment[0])&&(s.beginPath(),s.arc(a.x,a.y,14,0,Math.PI*2),s.lineWidth=3,s.stroke())}s.fillStyle="#ffc675be";let h;for(const d of this.dots){if(!l(d.v)){d.x=d.y=-1e5;continue}d.x=a.x,d.y=a.y,s.fillRect(a.x-1.5,a.y-1.5,3,3),d.r===this.current&&(h=d)}if(h){const{x:d,y:p}=h;s.strokeStyle="#ffbd55",s.lineWidth=2.5,s.beginPath(),s.arc(d,p,13,0,Math.PI*2),s.stroke()}}}const g=o=>document.getElementById(o),rt=g("scrub"),_t=(await(await fetch("./mission/data/core.json")).json()).missions,De=["Ground test","Saturn V test","Lunar module test","Saturn V test","Crewed Earth orbit","Lunar orbit","Earth orbit rehearsal","Landing rehearsal","Tranquility Base","Ocean of Storms","Emergency return","Fra Mauro","Hadley–Apennine","Descartes","Taurus–Littrow","Orbital docking"],wt="https://github.com/Off-Nominal/artemis-history/tree/aed9ad7ee4856f138e9dd22c6445055df3094483",xt=[["I","Uncrewed lunar orbit","Orion flew beyond the Moon into a distant retrograde orbit. This preflight solution shows the planned track from outbound flight through return.","https://github.com/JackCSheehan/artemis-I-trajectory-visualization/tree/67ded80f10c40e6e7aa3602d3692aa72a88cb8c6/data"],["II","Crewed lunar flyby","Reid Wiseman, Victor Glover, Christina Koch and Jeremy Hansen aboard Orion. Follow the outbound loop around Earth, the lunar flyby and the return. Coverage starts after separation.","https://github.com/kandref/artemis-ii-analysis/tree/884cf1780e1835b6e41e8487bb341a7ac89c2dc8"],["III","Earth orbit demonstration","Proposed rendezvous and docking tests in low Earth orbit to check how Orion and lunar lander systems work together.",wt],["IV","Lunar landing objective","A proposed crewed landing and return. The destination and schedule remain subject to mission planning.",wt],["V","Follow-on landing","A proposed follow-on surface mission. No verified flight solution is available in this archive.",wt]],vt=[..._t.map((o,t)=>({id:o.id,name:o.name,title:De[t]})),...xt.map(([o,t],e)=>({id:"art"+(e+1),name:"Artemis "+o,title:t}))],H=g("sky"),Dt=new le({canvas:H,antialias:!0,alpha:!0});Dt.setPixelRatio(Math.min(2,devicePixelRatio));const K=new ce,_=new de(38,1,.001,8e3),R=new ue(_,H),N=new _e(_,H,()=>W(!1));R.enablePan=!1;const Le=new ResizeObserver(()=>{const{clientWidth:o,clientHeight:t}=H;!o||!t||(Dt.setSize(o,t,!1),_.aspect=o/t,_.updateProjectionMatrix(),Lt())});Le.observe(H);function Xt(o){const t=new he().load(o,()=>ut());t.colorSpace=fe;const e=new Mt(new Wt(1,64,48),new Ht({map:t}));return K.add(e),e}const Yt=Xt("./media/earth.jpg"),lt=Xt("./moon.jpg"),J=new Mt(new Wt(1,24,18),new Ht);K.add(J);const Kt=[Yt,lt,J].map((o,t)=>{const e=document.createElement("span");return g("labels").append(e),e.className=t===2?"craft":"",e.textContent=["Earth","Moon","Orion"][t],{target:o,label:e}});let jt,St,A=!0,P=!0,F=1,X=new y,Q=!1,m="",ct="",ft=!1,Et=0,G=0,k=0,V=0,I=0,$,z;const ot=[];function ut(){if(Q){_.updateMatrixWorld();for(const{target:o,label:t}of Kt){const e=o.position.clone().project(_);t.hidden=!o.visible||Math.abs(e.z)>1,t.style.left=(e.x+1)*50+"%",t.style.top=(1-e.y)*50+"%"}Dt.render(K,_),N.draw()}}R.addEventListener("change",ut);function Lt(){if(!Q)return;const o=A&&P?F*Math.max(.95,1.88/_.aspect):F*1.68/Math.min(1,_.aspect*1.07);R.target.copy(X),R.minDistance=.15,R.maxDistance=o*5,_.position.copy(X).add(new y(0,.96,A?.22:.44).normalize().multiplyScalar(o)),R.update(),ut()}H.onkeydown=o=>{const t=_.position.clone().sub(X);if(["+","=","-"].includes(o.key))t.multiplyScalar(o.key==="-"?1.15:.85);else if(o.key.startsWith("Arrow"))t.applyAxisAngle(new y(...o.key==="ArrowUp"||o.key==="ArrowDown"?[1,0,0]:[0,1,0]),["ArrowUp","ArrowLeft"].includes(o.key)?.12:-.12);else return;o.preventDefault(),_.position.copy(X).add(t),R.update()};function dt(o,t){if(!P||!A)return t;const e=z(o),n=e.length(),i=z(Math.max(0,o-900)).cross(z(Math.min(o+900,k))).normalize();return e.normalize(),new y(t.dot(e),t.dot(i),-t.dot(i.cross(e))).multiplyScalar(384.4/n)}function Ot(o,t){const e=new Jt().setPositions(ot.flatMap(i=>i.toArray())),n=new Ee(e,new At({color:o,linewidth:t}));return n.frustumCulled=!1,K.add(n),n}function Qt(){for(const t of[jt,St])t&&(K.remove(t),t.material.dispose(),t.geometry.dispose());ot.length=0;for(let t=0;t<=3e3;t++){const e=(A?k:q(m))*t/3e3;ot.push(dt(e,$(e)))}jt=Ot("#607d98",2),St=Ot(ct,3.5);const o=new ht().setFromPoints(ot).expandByPoint(new y);A&&P&&o.expandByPoint(new y(384.4,0,0)),o.getCenter(X),F=Math.max(...o.getSize(new y).toArray(),15),Yt.scale.setScalar(A?F*.036:6.378),lt.scale.setScalar(F*.015),lt.visible=A,J.scale.setScalar(F*.009),J.material.color.set(ct),Kt[2].label.textContent=m.startsWith("art")?"Orion":_t.find(t=>t.id===m).name,g("frame").hidden=!A,g("frame").textContent=P?"Moon fixed":"Earth centered",g("frame").setAttribute("aria-pressed",String(P)),Q=!0,Lt(),Z(I),N.project()}function Z(o){I=Gt(o,0,1),o=I;const t=k*o,e=$(t),n=Math.round(e.length()*1e3);J.position.copy(dt(t,e)),A&&lt.position.copy(dt(t,z(t))),St.geometry.instanceCount=Math.floor((A?o:t%q(m)/q(m))*3e3);const i=new Date(V+t*1e3).toISOString().slice(0,16).replace("T"," ");g("reading").innerHTML="<span>"+i+(m==="art2"?" TDB":" UTC")+"</span><span>"+n.toLocaleString()+" km from Earth center</span>",rt.value=String(Math.round(o*1e4)),rt.setAttribute("aria-valuetext",g("reading").innerText),N.tick(t,ft);const s=g("replay"),a=g("sync");a&&(a.href="./replay.html#m="+m.slice(1)+"&t="+Math.round(Vt(+m.slice(1),t))),s&&(s.href="./mission/#/flight?m="+m+"&t="+Math.round(t)),ut()}function W(o){ft=o,Et=performance.now(),g("start").textContent=o?"Ⅱ":"▶",g("start").setAttribute("aria-label",o?"Pause trajectory":"Play trajectory"),o&&(I>=1&&Z(0),requestAnimationFrame(Zt))}function Zt(o){if(!ft||!Q)return;const t=Math.max(0,Math.min(.1,(o-Et)/1e3));Et=o,Z(Math.min(1,I+t/(A?45:Math.max(25,k/q(m)*5)))),I>=1?W(!1):requestAnimationFrame(Zt)}g("reset").onclick=Lt;g("start").onclick=()=>W(!ft);rt.oninput=()=>{W(!1),Z(+rt.value/1e4)};g("frame").onclick=()=>{P=!P,Qt()};function Ft(o,t,e){const n=o?.id==="astp"?75:o?.id.slice(1),i=o?o.url:xt[t][3],s=o?.crew.map(d=>d.name).join(" · "),a=o?o.id==="a1"?"A fatal cabin fire during the ground test killed the three crew members. The mission never launched.":o.type+" · "+o.launch_vehicle:xt[t][2],l=o?o.id==="a1"?"27 Jan 1967":o.launch_utc?.slice(0,10)+" · "+o.duration_get+" elapsed":t===0?"2022 · Preflight solution":t===1?"2026 · JPL Horizons −1024":"Proposed concept · subject to change",h=o?at[m]?"INFERRED · A representative Kepler orbit repeated over the mission duration. It omits individual burns.":m==="a1"?"Ground test record.":"DERIVED · Reconstructed states, with approximate parking and lunar orbits where applicable.":["DERIVED · NASA preflight ephemeris via Jack C. Sheehan. Astronomy Engine supplies geocentric Moon coordinates in equatorial J2000. Samples are interpreted as UTC.","DERIVED · NASA/JSC merged navigation solutions via JPL Horizons and kandref. Earth-centered ecliptic J2000, TDB. Includes predicted segments."][t]||"INFERRED · Planning summary from Off-Nominal. No timing or coordinates assumed.";g("about").innerHTML=`<h3>${b(e)}</h3><p>${b(l)}</p><p>${b(a)}</p>${s?"<p>"+b(s)+"</p>":""}
 ${o?`<a class="btn primary" id="replay" href="./mission/#/flight?m=${m}">${m==="a1"?"Mission record":"Full flight log"} ↗</a>
 ${o.landing?`<a class="btn" href="./worlds.html?m=${n}">Play world</a><a class="btn" href="./photos.html#pans=${m}">Photo walk</a>`:""}
 ${o.trajectory?`<a class="btn" href="./orbit.html#m=${n}">Lunar atlas</a><a class="btn" href="./orbit.html#m=${n}&mode=window">Earthrise</a>`:""}
 ${["11","13","17"].includes(String(n))?`<a class="btn" id="sync" href="./replay.html#m=${n}">Mission replay</a>`:""}
 ${o.landing?`<a class="btn" href="./film.html#m=${n}">Film rolls</a><a class="btn" href="./rocks.html#m=${n}">Lunar samples</a>`:""}
 ${["12","13","14","15","16","17"].includes(String(n))?`<a class="btn" href="./science.html#${n}-${n==="12"?"LM":"S-IVB"}">Stage impact</a>`:""}
 ${Number(n)>=7&&Number(n)<=17?`<a class="btn" href="./compare.html#a=${n}&b=${n==="17"?11:17}">Compare missions</a>`:""}
 <a class="btn" href="./photos.html#m=${n}">Photos</a>`:""}
 <details><summary>Method &amp; sources</summary>${h} ${A&&o?.id!=="a1"&&t<2?"Moon fixed rotates and scales the reference frame to keep the Moon at a constant distance. Bodies and markers are enlarged for legibility.":""}
 <br><a href="${b(i)}">Source record ↗</a> ${o?"":` · <a href="https://www.nasa.gov/${t<2?"mission/artemis-"+["i","ii"][t]+"/":"artemis/"}">NASA ↗</a>`}</details>`}async function Ce(){const o=++G;W(!1),Q=!1,N.clear();const[t,e]=location.hash.slice(1).split("?"),n=new URLSearchParams(e).get("photo"),i=vt.find(r=>r.id===t)??vt[8];function s(r){const u=(c,w)=>dt(c,w&&A?z(c):$(c));N.load(r,u,c=>{W(!1),Z(c/k)},n).then(()=>{o===G&&r.duration_s&&N.tick(I*k,!1)}).catch(()=>{o===G&&(g("reading").textContent="Frame mapping unavailable. Reload to retry.")})}m=i.id;const a=m.startsWith("art"),l=a?+m.slice(3)-1:-1,h=_t.find(r=>r.id===m);ct=a?"#ffb67c":pe[m]||"#81daff",document.documentElement.style.setProperty("--blue",ct);for(const r of["apollo","artemis"]){const u=g(r);a===(r==="artemis")?(u.setAttribute("aria-current","page"),u.setAttribute("href","#"+m)):u.removeAttribute("aria-current")}g("missions").innerHTML=vt.filter(r=>r.id.startsWith("art")===a).map(r=>`<a href="#${r.id}" ${r===i?'aria-current="page"':""}>${b(r.name)}<small>${b(r.title)}</small></a>`).join("");const d=g("missions").querySelector("[aria-current]");innerWidth<=850?g("missions").scrollLeft=d.offsetLeft-innerWidth/2+d.offsetWidth/2:g("missions").parentElement.scrollTop=d.offsetTop-150;const p=m==="a1"||l>1;for(const r of["sky","labels","playback","legend","reset"])g(r).hidden=p;if(g("plan").hidden=!p,g("title").innerHTML="<b>"+b(i.name)+"</b><small>"+(m==="a1"?"GROUND TEST":l>1?"INFERRED · PROPOSED":l===0?"DERIVED · PREFLIGHT":l===1?"DERIVED · NAVIGATION":at[m]?"INFERRED · SCHEMATIC":"DERIVED · RECONSTRUCTION")+"</small>",document.title=i.name+" · Flight profiles",p){g("plan").innerHTML=m==="a1"?"<p>Launch Complex 34 · No flight path</p>":`<svg viewBox="0 0 480 155" aria-label="Proposed mission concept"><circle cx="90" cy="75" r="37" fill="#568dbb"/><text x="90" y="149">Earth</text>${l===2?'<ellipse cx="90" cy="75" rx="74" ry="48" fill="none" stroke="#ffb67c" stroke-dasharray="6 4"/><text x="295" y="78">Orbital rendezvous</text>':'<path d="M90 38 Q240 -12 398 58 M398 92 Q240 130 90 112" fill="none" stroke="#ffb67c" stroke-dasharray="6 4"/><circle cx="398" cy="75" r="17" fill="#b8b6aa"/><text x="398" y="149">Moon</text>'}</svg><p>Concept only · No ephemeris</p>`,Ft(h,l,i.title),h&&s(h);return}if(g("reading").textContent="Loading trajectory…",A=!at[m],I=.45,P=!0,h)if(k=h.duration_s,V=Date.parse(h.launch_utc),A){const r=await(await fetch("./mission/data/traj-"+m+".json")).json();if(G!==o)return;z=v=>me(r,v,new y);const u=r.arcs[1].t.at(-1),c=r.arcs[2].t[0],w=v=>Tt(r,v,new y).sub(z(v));$=v=>!r.orbit&&v>u&&v<c?w(u).lerp(w(c),(v-u)/(c-u)).add(z(v)):Tt(r,v,new y)}else $=r=>ge(h,r,new y);else{const r=await(await fetch("./"+m+".json")).json();if(G!==o)return;V=r[0][0],k=(r.at(-1)[0]-V)/1e3;const u=(c,w)=>{const v=c*1e3+V;let D=0,B=r.length-1;for(;B-D>1;){const M=D+B>>1;r[M][0]<=v?D=M:B=M}const pt=Gt((v-r[D][0])/(r[B][0]-r[D][0]),0,1),L=M=>(r[D][M]+pt*(r[B][M]-r[D][M]))/1e3;return new y(L(w),L(w+2),-L(w+1))};$=c=>u(c,1),z=c=>u(c,4)}Ft(h,l,i.title),Qt(),h&&s(h)}function te(){Ce().catch(o=>{console.error(o),g("reading").textContent="Trajectory unavailable. Reload to retry."})}window.addEventListener("hashchange",te);te();
