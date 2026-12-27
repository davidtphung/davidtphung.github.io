const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./mission-radio-artemis-Wqt0upTd.js","./util-B9wKE_wx.js","./mission-radio-C81mY6gp.js","./clock-BB2nS9aJ.js","./surface-radio-COVcigwt.js","./mission-radio-CKv4ydDw.css","./mission-radio-artemis-BNJdbzd4.css"])))=>i.map(i=>d[i]);
import"./modulepreload-polyfill-B5Qt9EMX.js";import{_ as ut}from"./preload-helper-PPVm8Dsz.js";/* empty css            *//* empty css                   */import{M as pt,t as mt}from"./mission-radio-C81mY6gp.js";import{u as gt,m as Ze,s as yt}from"./observation-links-DPSLU1ta.js";import{K as vt,F as Re,U as Ce,X as Q,Y as wt,v as we,I as et,c as x,S as bt,Z as ue,_ as tt,V as xt,$ as pe,M as Ue,a0 as re,a1 as St,d as De,z as Et,W as Mt,k as kt,l as At,o as it,q as nt,T as Ct,n as Dt,Q as Lt}from"./three.module-p_pfSDdP.js";import{O as _t}from"./OrbitControls-DTihA3Dk.js";import{R as ge,A as Tt}from"./data-DVq9c97d.js";import{r as ne,m as Pt,c as $t,d as Ut,t as zt,e as Ot,a as It,f as jt}from"./orbit-2i2zLIHn.js";import{y as Be,C as Rt,x as Fe,D as Bt,c as ie,t as Ft,a as Nt,w as Wt,E as Ne,z as Ht,F as Vt,G as Gt,v as qt,B as Jt,A as Qt,H as Xt,f as Yt,o as Kt,n as Zt}from"./frame-context-Cn9VYXjO.js";import{e as g,g as We,c as Le}from"./util-B9wKE_wx.js";import{a as st}from"./clock-BB2nS9aJ.js";import"./surface-radio-COVcigwt.js";import"./local-scans-3imJWA4k.js";const He=new we,de=new x;class ot extends vt{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Re(e,3)),this.setAttribute("uv",new Re(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=this.attributes.instanceStart;if(i!==void 0&&i.count===t.length/6)i.data.array=t,i.data.needsUpdate=!0;else{const n=new Ce(t,6,1);this.setAttribute("instanceStart",new Q(n,3,0)),this.setAttribute("instanceEnd",new Q(n,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=this.attributes.instanceColorStart;if(i!==void 0&&i.count===t.length/6)i.data.array=t,i.data.needsUpdate=!0;else{const n=new Ce(t,6,1);this.setAttribute("instanceColorStart",new Q(n,3,0)),this.setAttribute("instanceColorEnd",new Q(n,3,3))}return this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new wt(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new we);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),He.setFromBufferAttribute(t),this.boundingBox.union(He))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new et),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let n=0;for(let r=0,l=e.count;r<l;r++)de.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(de)),de.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(de));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}pe.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new xt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};ue.line={uniforms:tt.merge([pe.common,pe.fog,pe.line]),vertexShader:`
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
		`};class ze extends bt{constructor(e){super({type:"LineMaterial",uniforms:tt.clone(ue.line.uniforms),vertexShader:ue.line.vertexShader,fragmentShader:ue.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const xe=new re,Ve=new x,Ge=new x,E=new re,M=new re,$=new re,Se=new x,Ee=new De,k=new St,qe=new x,he=new we,fe=new et,U=new re;let z,V;function Je(s,e,t){return U.set(0,0,-e,1).applyMatrix4(s.projectionMatrix),U.multiplyScalar(1/U.w),U.x=V/t.width,U.y=V/t.height,U.applyMatrix4(s.projectionMatrixInverse),U.multiplyScalar(1/U.w),Math.abs(Math.max(U.x,U.y))}function ei(s,e){const t=s.matrixWorld,i=s.geometry,n=i.attributes.instanceStart,r=i.attributes.instanceEnd,l=Math.min(i.instanceCount,n.count);for(let a=0,d=l;a<d;a++){k.start.fromBufferAttribute(n,a),k.end.fromBufferAttribute(r,a),k.applyMatrix4(t);const o=new x,f=new x;z.distanceSqToSegment(k.start,k.end,f,o),f.distanceTo(o)<V*.5&&e.push({point:f,pointOnLine:o,distance:z.origin.distanceTo(f),object:s,face:null,faceIndex:a,uv:null,uv1:null})}}function ti(s,e,t){const i=e.projectionMatrix,r=s.material.resolution,l=s.matrixWorld,a=s.geometry,d=a.attributes.instanceStart,o=a.attributes.instanceEnd,f=Math.min(a.instanceCount,d.count),v=-e.near;z.at(1,$),$.w=1,$.applyMatrix4(e.matrixWorldInverse),$.applyMatrix4(i),$.multiplyScalar(1/$.w),$.x*=r.x/2,$.y*=r.y/2,$.z=0,Se.copy($),Ee.multiplyMatrices(e.matrixWorldInverse,l);for(let c=0,y=f;c<y;c++){if(E.fromBufferAttribute(d,c),M.fromBufferAttribute(o,c),E.w=1,M.w=1,E.applyMatrix4(Ee),M.applyMatrix4(Ee),E.z>v&&M.z>v)continue;if(E.z>v){const P=E.z-M.z,C=(E.z-v)/P;E.lerp(M,C)}else if(M.z>v){const P=M.z-E.z,C=(M.z-v)/P;M.lerp(E,C)}E.applyMatrix4(i),M.applyMatrix4(i),E.multiplyScalar(1/E.w),M.multiplyScalar(1/M.w),E.x*=r.x/2,E.y*=r.y/2,M.x*=r.x/2,M.y*=r.y/2,k.start.copy(E),k.start.z=0,k.end.copy(M),k.end.z=0;const b=k.closestPointToPointParameter(Se,!0);k.at(b,qe);const O=Et.lerp(E.z,M.z,b),_=O>=-1&&O<=1,I=Se.distanceTo(qe)<V*.5;if(_&&I){k.start.fromBufferAttribute(d,c),k.end.fromBufferAttribute(o,c),k.start.applyMatrix4(l),k.end.applyMatrix4(l);const P=new x,C=new x;z.distanceSqToSegment(k.start,k.end,C,P),t.push({point:C,pointOnLine:P,distance:z.origin.distanceTo(C),object:s,face:null,faceIndex:c,uv:null,uv1:null})}}}class ii extends Ue{constructor(e=new ot,t=new ze({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,n=new Float32Array(2*t.count);for(let l=0,a=0,d=t.count;l<d;l++,a+=2)Ve.fromBufferAttribute(t,l),Ge.fromBufferAttribute(i,l),n[a]=a===0?0:n[a-1],n[a+1]=n[a]+Ve.distanceTo(Ge);const r=e.attributes.instanceDistanceStart;if(r!==void 0&&r.count===t.count)r.data.array=n,r.data.needsUpdate=!0;else{const l=new Ce(n,2,1);e.setAttribute("instanceDistanceStart",new Q(l,1,0)),e.setAttribute("instanceDistanceEnd",new Q(l,1,1))}return this}raycast(e,t){const i=this.material.worldUnits,n=e.camera;if(n===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;z=e.ray;const l=this.matrixWorld,a=this.geometry,d=this.material;V=d.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),fe.copy(a.boundingSphere).applyMatrix4(l);let o;if(i)o=V*.5;else{const v=Math.max(n.near,fe.distanceToPoint(z.origin));o=Je(n,v,d.resolution)}if(fe.radius+=o,z.intersectsSphere(fe)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),he.copy(a.boundingBox).applyMatrix4(l);let f;if(i)f=V*.5;else{const v=Math.max(n.near,he.distanceToPoint(z.origin));f=Je(n,v,d.resolution)}he.expandByScalar(f),z.intersectsBox(he)!==!1&&(i?ei(this,t):ti(this,n,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(xe),this.material.uniforms.resolution.value.set(xe.z,xe.w))}}class at extends ot{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){const t=e.length-3,i=new Float32Array(2*t);for(let n=0;n<t;n+=3)i[2*n]=e[n],i[2*n+1]=e[n+1],i[2*n+2]=e[n+2],i[2*n+3]=e[n+3],i[2*n+4]=e[n+4],i[2*n+5]=e[n+5];return super.setPositions(i),this}setColors(e){const t=e.length-3,i=new Float32Array(2*t);for(let n=0;n<t;n+=3)i[2*n]=e[n],i[2*n+1]=e[n+1],i[2*n+2]=e[n+2],i[2*n+3]=e[n+3],i[2*n+4]=e[n+4],i[2*n+5]=e[n+5];return super.setColors(i),this}setFromPoints(e){const t=e.length-1,i=new Float32Array(6*t);for(let n=0;n<t;n++)i[6*n]=e[n].x,i[6*n+1]=e[n].y,i[6*n+2]=e[n].z||0,i[6*n+3]=e[n+1].x,i[6*n+4]=e[n+1].y,i[6*n+5]=e[n+1].z||0;return super.setPositions(i),this}fromLine(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class ni extends ii{constructor(e=new at,t=new ze({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type="Line2"}}let Qe;const si=()=>Qe??=Promise.all([Kt(),fetch("./photos.json").then(s=>s.json()).then(Zt)]).catch(s=>{throw Qe=void 0,s}),m=s=>document.getElementById(s);class oi{constructor(e,t,i){this.cam=e,this.sky=t,this.pause=i;const n=m("frameFilter");for(const[a,d]of Object.entries({route:"Crew routes",disc8:"A8 Earth limb tests",roll8:"A8 magazine 16/A",camera:"Camera views",map:"Lunar centers",workbook:"A11 workbook",index16:"A16 provisional index",sight16:"A16 sightlines",limb16:"A16 limb conflicts",jsc:"A17 JSC index",crew:"Photographer leads",inventory:"Dimensions",media:"NASA records",review:"Discrepancies"}))n.add(new Option(d,a));m("rollPanel").querySelector("details")?.insertAdjacentHTML("beforeend",' <a href="./frame-evidence.json" target="_blank" rel="noopener">Time comparisons and JSC index →</a> <a href="./flight-index16.json" target="_blank" rel="noopener">Apollo 16 time and sightline tests →</a>'),m("openFrame").onclick=()=>this.inspect(),this.dialog.querySelector("button").onclick=()=>this.dialog.close(),this.dialog.onclose=()=>{this.release(),m("scanPanel").replaceChildren()};let l=[0,0];t.addEventListener("pointerdown",a=>l=[a.clientX,a.clientY]),t.addEventListener("pointerup",a=>{if(!this.visible||!this.dots.length||Math.hypot(a.clientX-l[0],a.clientY-l[1])>6)return;const d=t.getBoundingClientRect();let o=a.pointerType==="touch"?20:12,f,v=1/0;for(const c of this.dots){const y=Math.hypot(c.x+d.left-a.clientX,c.y+d.top-a.clientY),h=Math.abs(c.r.p.t-this.latest);(y<o-.3||y<=o+.3&&h<v)&&(o=y,f=c.r,v=h)}f&&this.choose(f,!0)}),m("pinsToggle").onclick=()=>{this.visible=!this.visible,this.marksChanged=!0,m("pinsToggle").setAttribute("aria-pressed",String(this.visible)),this.draw()},m("priorFrame").onclick=()=>this.move(-1),m("nextFrame").onclick=()=>this.move(1),m("frameFilter").onchange=()=>this.filter(),this.search.oninput=()=>this.filter(),this.search.onkeydown=a=>{a.key==="Enter"&&this.shown.length&&this.choose(this.shown[0],!0)},this.select.onchange=()=>{const a=this.shown[this.select.selectedIndex];a&&this.choose(a,!0)},m("followFrames").onclick=()=>this.follow(!0),this.density.onclick=a=>{const d=(a.clientX-this.density.getBoundingClientRect().left)/this.density.clientWidth*this.duration;if(this.timed.length)this.choose(this.nearest(d),!0);else{const o=this.shown.find(f=>f.p.from!=null&&f.p.from<=d&&d<f.p.to);o&&this.choose(o,!0)}}}cam;sky;pause;index;chosen;altOption;timed=[];bars=document.createElement("canvas");marksChanged=!0;viewMatrix=new De;lastView=new De;projection=new Map;records=[];current;shown=[];overlay=m("exposures");density=m("density");visible=!0;dots=[];segment=[];generation=0;duration=0;latest=0;active;point;jump;lastFollow=0;key="";savedCatalog;release=()=>{};dialog=m("flightScan");async inspect(){const e=this.current;if(!e)return;this.pause();const{id:t,photo:i}=e,n="./photos.html#id="+encodeURIComponent(t);if(!i||!i.scans?.length&&!Be(i)&&!i.hosted){location.href=n;return}const r=m("scanPanel");this.dialog.querySelector("strong").textContent=t,this.dialog.querySelector("a").href=n,r.textContent="Loading catalog…",this.dialog.showModal();try{const[l,a]=await(this.savedCatalog??=Promise.all(["scans","scan-albums"].map(d=>fetch("./"+d+".json").then(o=>o.json()))));this.dialog.open&&this.current===e&&(this.release=Rt(r,i,l,a,null,()=>{}))}catch{this.savedCatalog=void 0,r.textContent="Unable to load this scan. Open photo details for source links."}}get select(){return m("frameSelect")}get search(){return m("frameSearch")}clear(){this.marksChanged=!0,this.generation++,this.dialog.open&&this.dialog.close(),m("photoClock").textContent="",this.active=void 0,this.current=void 0,this.key="",this.dots=[],this.records=[],this.timed=[],this.shown=[],this.segment=[],this.index=void 0,this.chosen=void 0,this.altOption=void 0,this.projection.clear(),this.latest=0,this.search.value="",m("frameFilter").value="";for(const e of["exposures","rollPanel","pinsToggle","density","openFrame"])m(e).hidden=!0}async load(e,t,i,n){const r=this.generation,[l,a]=await si();if(r!==this.generation)return;this.index=l;const d=e.id==="astp"?75:+e.id.slice(1),o=new Map(a.filter(h=>h.m===d).map(h=>[h.id,h]));if(this.records=Object.entries(l.frames).filter(([,h])=>h.m===d).map(([h,b])=>({id:h,p:b,photo:o.get(h)})),!this.records.length)return;this.active=e,this.point=t,this.jump=i,this.duration=e.duration_s||0,this.records.sort((h,b)=>(h.p.t??h.p.from??1/0)-(b.p.t??b.p.from??1/0)||h.id.localeCompare(b.id));const f=this.records.filter(h=>h.p.from!=null&&h.p.t==null),v=this.records.reduce((h,b)=>h+(b.photo?.scans?.length||0),0);m("rollStats").textContent=this.records.length.toLocaleString()+" records · "+v.toLocaleString()+" scans · "+this.records.filter(h=>h.p.t!=null).length.toLocaleString()+" timed · "+f.length.toLocaleString()+" intervals"+(l.evidence?d===16&&!l.index16?" · A16 editorial index unavailable":"":" · Base catalog only"),m("rollPanel").hidden=!1,this.overlay.hidden=!this.duration,m("pinsToggle").hidden=!this.duration,this.filter(!1);const c=new URLSearchParams(location.hash.split("?")[1]).get("cue")||"",y=this.records.find(h=>h.id===n);y?this.choose(y,!0,!1,c):this.follow(!1)}nearest(e){let t=0,i=this.timed.length;for(;t<i;){const n=t+i>>1;this.timed[n].p.t<e?t=n+1:i=n}return t&&(!this.timed[t]||e-this.timed[t-1].p.t<=this.timed[t].p.t-e)&&t--,this.timed[t]}follow(e){if(this.timed.length)this.choose(this.nearest(this.latest),e);else if(this.shown.length){const t=this.shown.find(i=>i.p.from!=null&&i.p.from<=this.latest&&i.p.to>=this.latest);this.choose(t||this.shown[0],!1)}}filter(e=!0){const t=m("frameFilter").value,i=this.search.value.toLowerCase().trim();this.shown=this.records.filter(n=>{const{p:r,photo:l}=n;return t==="timed"&&r.t==null||t==="window"&&(r.t!=null||r.from==null)||t==="other"&&(r.t!=null||r.from!=null)||t==="scan"&&!l?.scans?.length||Fe(r,t)===!1?!1:!i||[n.id,l?.caption,Bt(r),...l?.scans||[]].join(" ").toLowerCase().includes(i)}),this.timed=this.shown.filter(n=>n.p.t!=null&&n.p.t>=0&&n.p.t<=this.duration&&n.p.kind!=="ground"),this.density.hidden=!this.duration||!this.timed.length&&!this.shown.some(n=>n.p.from!=null),m("followFrames").hidden=!this.timed.length,this.density.title=this.timed.length?"Timed photographs. Select the nearest frame.":"Overlapping intervals. Select a record covering that time.",this.key="",this.buildDensity(),this.project(!1),this.altOption=void 0,this.select.innerHTML=this.shown.map(({id:n,p:r})=>`<option value="${g(n)}">${g(n)} · ${ie(r)}</option>`).join(""),e&&(this.shown.length?this.choose(this.shown[0],!0):(m("frameDetails").textContent="No records match this search.",this.current=void 0,this.chosen=void 0,m("openFrame").hidden=!0,this.segment=[],this.refresh()))}move(e){const t=this.shown[this.select.selectedIndex+e];t&&this.choose(t,!0)}refresh(){const e=this.select.selectedIndex;m("priorFrame").toggleAttribute("disabled",e<=0),m("nextFrame").toggleAttribute("disabled",e<0||e>=this.shown.length-1),this.marksChanged=!0,this.draw(),this.paintDensity()}choose(e,t,i=!0,n=""){if(!this.active)return;this.shown.includes(e)||(this.search.value="",m("frameFilter").value="",this.filter(!1)),this.altOption&&this.current&&(this.altOption.textContent=this.current.id+" · "+ie(this.current.p)),this.altOption=void 0,this.current=e,this.select.value=e.id;const{id:r,photo:l}=e,a=Ft(this.index,e.p),d=a.find(w=>w.key===n)||a[0],o=this.chosen=d.frame;o!==e.p&&(this.altOption=this.select.selectedOptions[0],this.altOption.textContent=r+" · "+ie(o));const f=this.active.events.find(w=>w.id===o.event),v=Ne(r),c=l?Be(l)||(l.contact?"./"+l.contact.file:l.field?"./"+l.field.file:""):"",y=l?.hosted?"Open hosted scan":l?.scans?.length?"Open original"+(l.scans.length>1?"s":""):"Photo record",h=o.kind==="surface"?"Landing area":o.kind==="ground"?"Ground record":o.kind==="flight"?"Flight":"Unlocated",b=m("openFrame");b.hidden=!1,b.innerHTML=(c?'<img alt="" src="'+c+'">':"")+"<span>"+g(r)+"<small>"+y+" →</small></span>";const O=o.index16?.lm?"":o.kind==="ground"?"Ground record. No spacecraft location assigned.":o.t!=null?(o.kind==="surface"?"Surface context at the landing area.":"Time cue on the modeled flight path.")+" The shutter time may differ.":o.from!=null?"The band marks the available interval. The exact exposure time is unknown.":"No exposure time or spacecraft position assigned.",_=o.kind==="surface"?' <a class="btn" href="./mission/walk.html#a'+o.m+'">Photo walk</a>':"",I=o.track?.map(([w,ft])=>`<a class="btn" href="${g(Nt(o.m,w,ft))}">Play ${g(w[0].toUpperCase()+w.split("-")[0].slice(1))} · EVA ${w.at(-1)} →</a>`).join("")||"",P=Wt(o)?`<a class="btn" href="${g(Ne(r,!0))}">${Ht(o)||(Fe(o,"camera")?"Camera view":"Overhead map")} →</a>`:"",C=a.length>1?`<label class="compareCues">Time source<select aria-label="Compare time references for this frame" id="cueSelect">
   ${a.map(w=>`<option value="${g(w.key)}"${w===d?" selected":""}>${g(w.frame.basis)} · ${ie(w.frame)}</option>`).join("")}
   </select></label>`:"";if(m("frameDetails").innerHTML=`<a href="${v}" class="frameImage">${c?'<img src="'+c+'" alt="'+g(r)+'">':"<span>"+g(r.split("-").at(-1))+"</span>"}</a>
   <div><strong>${g(r)}</strong> <span class="cue">${ie(o)}</span>
   <p>${g(o.label)} · ${g(o.basis)} · ${h}${o.conflict?" · Check sources":""}</p>
   ${o.disc8?`<p>${g(o.disc8.subject)} · ${o.basis===Vt?"Radius-based time rounded to a minute. ":""}Low confidence. ${g(o.disc8.note)}</p>`:""}
   ${o.index16?`<p>${g(o.index16.caption)} · INFERRED</p>`:""}
   <p>${O} ${g(Gt(o))} ${f?"Prior event · "+g(f.label):""}</p>
   ${C}
   <a class="btn" href="${v}">${y} →</a>${P}${l?.station2?` <a class="btn" href="./photos.html#m=17&type=station2&id=${g(r)}&view=stereo">3D boulder →</a>`:""}${qt(r)?` <a class="btn" href="./photos.html#m=12&type=surveyor&id=${g(r)}&view=stereo">3D Surveyor III →</a>`:""}${I}${_}${Jt(o,r)}${Qt(r)}${o.disc8?.fit?` <a class="btn" href="${g(Xt(r))}">Measure the disc →</a>`:""}${l?.plate||l?.edition?.earth?` <a class="btn" href="./earth.html#${g(r)}">Earth lab →</a>`:""}
   <a href="${g(o.source)}" target="_blank" rel="noopener">Evidence →</a></div>`,C){const w=m("cueSelect");w.onchange=()=>{this.choose(e,!0,!0,w.value),m("cueSelect").focus({preventScroll:!0})}}this.range(),t&&this.duration&&(o.t!=null||o.from!=null)&&this.jump?.(o.t??o.from),i&&t&&history.replaceState(null,"",Yt(r,o.m,d.key)),this.refresh()}range(){this.segment=[];const e=this.chosen;if(!e||e.index16?.lm||e.t!=null||e.from==null||e.to==null||!this.point||!this.duration)return;const t=this.active&&ge[this.active.id]?Math.min(e.to-e.from,ne(this.active.id)):e.to-e.from;for(let i=0;i<=480;i++)this.segment.push(this.point(e.from+t*i/480,e.kind==="surface"))}project(e=!0){!this.active||!this.point||!this.duration||(this.marksChanged=!0,e&&this.projection.clear(),this.dots=this.timed.filter(t=>!t.p.index16?.lm).map(t=>{const i=t.p.kind+t.p.t;return this.projection.has(i)||this.projection.set(i,this.point(t.p.t,t.p.kind==="surface")),{r:t,v:this.projection.get(i),x:-1e5,y:-1e5}}),e&&(this.range(),this.paintDensity(),this.draw()))}tick(e,t){if(this.latest=e,!this.active||!this.duration||t&&performance.now()-this.lastFollow<150)return;const i=m("photoClock");if(i.textContent="T+ "+We(e)+" · GET "+We(st(this.active.id==="a17"?17:0,e)),this.lastFollow=performance.now(),this.timed.length){const n=this.nearest(e);this.key!==n.id&&(m("followFrames").textContent="Nearest · "+n.id,this.key=n.id)}this.paintDensity()}buildDensity(){if(this.density.hidden)return;const e=this.bars,t=600,i=28;e.width=t,e.height=i;const n=e.getContext("2d"),r=new Uint16Array(t);for(const a of this.timed)r[Math.min(t-1,Math.floor(a.p.t/this.duration*t))]++;if(!this.timed.length){const a=new Int32Array(t+1);for(const{p:o}of this.shown)o.from!=null&&o.to!=null&&(a[Math.floor(o.from/this.duration*t)]++,a[Math.ceil(o.to/this.duration*t)]--);let d=0;for(let o=0;o<t;o++)d+=a[o],r[o]=d}const l=Math.log1p(Math.max(...r));n.fillStyle=this.timed.length?"#8abdd2":"#334e69",r.forEach((a,d)=>{a&&n.fillRect(d,i,1,-(4+(i-4)*Math.log1p(a)/l))})}paintDensity(){if(this.density.hidden)return;const e=this.density,t=this.bars.width,i=this.bars.height;(e.width!==t||e.height!==i)&&(e.width=t,e.height=i);const n=e.getContext("2d");n.clearRect(0,0,t,i),n.drawImage(this.bars,0,0);const r=this.chosen;r&&(n.fillStyle="#ffb95494",r.t!=null?n.fillRect(r.t/this.duration*t-1,0,3,i):r.from!=null&&n.fillRect(r.from/this.duration*t,0,(r.to-r.from)/this.duration*t,i)),n.fillStyle="#fff",n.fillRect(this.latest/this.duration*t,0,1.5,i)}draw(){const e=this.overlay;if(e.hidden)return;const t=e.clientWidth,i=e.clientHeight,n=Math.min(2,devicePixelRatio);(e.width!==Math.round(t*n)||e.height!==Math.round(i*n))&&(e.width=Math.round(t*n),e.height=Math.round(i*n),this.marksChanged=!0);const r=this.viewMatrix.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse);if(!this.marksChanged&&this.lastView.equals(r))return;this.lastView.copy(r),this.marksChanged=!1;const l=e.getContext("2d");if(l.setTransform(n,0,0,n,0,0),l.clearRect(0,0,t,i),!this.visible)return;const a=new x,d=f=>(a.copy(f).applyMatrix4(r),a.x=(a.x+1)*t/2,a.y=(1-a.y)*i/2,Math.abs(a.z)<1);if(this.segment.length){let f=!1;l.beginPath();for(const v of this.segment){if(!d(v)){f=!1;continue}f?l.lineTo(a.x,a.y):l.moveTo(a.x,a.y),f=!0}l.strokeStyle="#ffbb55ac",l.lineWidth=6,l.stroke(),this.chosen?.kind==="surface"&&d(this.segment[0])&&(l.beginPath(),l.arc(a.x,a.y,14,0,Math.PI*2),l.lineWidth=3,l.stroke())}l.fillStyle="#ffc675be";for(const f of this.dots){if(!d(f.v)){f.x=f.y=-1e5;continue}f.x=a.x,f.y=a.y,l.fillRect(a.x-1.5,a.y-1.5,3,3)}const o=this.chosen;if(o?.t!=null&&!o.index16?.lm&&o.kind!=="ground"&&this.point&&d(this.projection.get(o.kind+o.t)||this.point(o.t,o.kind==="surface"))){const{x:f,y:v}=a;l.strokeStyle="#ffbd55",l.lineWidth=2.5,l.beginPath(),l.arc(f,v,13,0,Math.PI*2),l.stroke()}}}const p=s=>document.getElementById(s),se=p("scrub"),Oe=(await(await fetch("./mission/data/core.json")).json()).missions,ai=["Ground test","Saturn V test","Lunar module test","Saturn V test","Crewed Earth orbit","Lunar orbit","Earth orbit rehearsal","Landing rehearsal","Tranquility Base","Ocean of Storms","Emergency return","Fra Mauro","Hadley–Apennine","Descartes","Taurus–Littrow","Orbital docking"],Me="https://github.com/Off-Nominal/artemis-history/tree/aed9ad7ee4856f138e9dd22c6445055df3094483",_e=[["I","Uncrewed lunar orbit","Orion flew beyond the Moon into a distant retrograde orbit. This preflight solution shows the planned track from outbound flight through return.","https://github.com/JackCSheehan/artemis-I-trajectory-visualization/tree/67ded80f10c40e6e7aa3602d3692aa72a88cb8c6/data"],["II","Crewed lunar flyby","Reid Wiseman, Victor Glover, Christina Koch and Jeremy Hansen aboard Orion. Follow the outbound loop around Earth, the lunar flyby and the return. Coverage starts after separation.","https://github.com/kandref/artemis-ii-analysis/tree/884cf1780e1835b6e41e8487bb341a7ac89c2dc8"],["III","Earth orbit demonstration","Proposed rendezvous and docking tests in low Earth orbit to check how Orion and lunar lander systems work together.",Me],["IV","Lunar landing objective","A proposed crewed landing and return. The destination and schedule remain subject to mission planning.",Me],["V","Follow-on landing","A proposed follow-on surface mission. No verified flight solution is available in this archive.",Me]],ke=[...Oe.map((s,e)=>({id:s.id,name:s.name,title:ai[e]})),..._e.map(([s,e],t)=>({id:"art"+(t+1),name:"Artemis "+s,title:e}))],te=p("sky"),Ie=new Mt({canvas:te,antialias:!0,alpha:!0});Ie.setPixelRatio(Math.min(2,devicePixelRatio));const le=new kt,L=new At(38,1,.001,8e3),W=new _t(L,te),T=new pt(p("radio"),(s,e,t,i)=>{N(!1),s!=null&&J(s/S),e?history.replaceState(null,"","#"+u+"?clip="+encodeURIComponent(e)):i!=null?history.replaceState(null,"","#"+u+"?reel="+i):t&&s!=null&&(history.replaceState(null,"","#"+u+"?record="+encodeURIComponent(t)+"&elapsed="+Math.round(s)),p("plot").scrollIntoView({block:"start"}),se.focus({preventScroll:!0}))}),K=new oi(L,te,()=>{T.pause(),N(!1)});W.enablePan=!1;const ri=new ResizeObserver(()=>{const{clientWidth:s,clientHeight:e}=te;!s||!e||(Ie.setSize(s,e,!1),L.aspect=s/e,L.updateProjectionMatrix(),je())});ri.observe(te);function rt(s){const e=new Ct().load(s,()=>be());e.colorSpace=Dt;const t=new Ue(new it(1,64,48),new nt({map:e}));return le.add(t),t}const oe=rt("./media/earth.jpg"),G=rt("./moon.jpg"),Z=new Ue(new it(1,24,18),new nt({depthTest:!1}));Z.renderOrder=2;le.add(Z);const lt=[oe,G,Z].map((s,e)=>{const t=document.createElement("span");return p("labels").append(t),t.className=e===2?"craft":"",t.textContent=["Earth","Moon","Orion"][e],{target:s,label:t}});let Xe,Te,A=!0,R=!0,X=1,ae=new x,ce=!1,u="",ye="",ee=!1,Pe=0,B=0,S=0,j=0,D=0,Y,q,F,H;const $e=69184,Ae=new Lt,me=[];function be(){if(ce){L.updateMatrixWorld();for(const{target:s,label:e}of lt){const t=s.position.clone().project(L);e.hidden=!s.visible||Math.abs(t.z)>1,e.style.left=(t.x+1)*50+"%",e.style.top=(1-t.y)*50+"%"}Ie.render(le,L),K.draw()}}W.addEventListener("change",be);function je(){if(!ce)return;const s=A&&R?X*Math.max(.95,1.88/L.aspect):X*1.68/Math.min(1,L.aspect*1.07);W.target.copy(ae),W.minDistance=.15,W.maxDistance=s*5,L.position.copy(ae).add(new x(0,.96,A?.22:.44).normalize().multiplyScalar(s)),W.update(),be()}te.onkeydown=s=>{const e=L.position.clone().sub(ae);if(["+","=","-"].includes(s.key))e.multiplyScalar(s.key==="-"?1.15:.85);else if(s.key.startsWith("Arrow"))e.applyAxisAngle(new x(...s.key==="ArrowUp"||s.key==="ArrowDown"?[1,0,0]:[0,1,0]),["ArrowUp","ArrowLeft"].includes(s.key)?.12:-.12);else return;s.preventDefault(),L.position.copy(ae).add(e),W.update()};function ve(s,e){if(!R||!A)return e;if(F)return zt(F,s,e);const t=q(s),i=t.length(),n=q(Math.max(0,s-900)).cross(q(Math.min(s+900,S))).normalize();return t.normalize(),new x(e.dot(t),e.dot(n),-e.dot(n.cross(t))).multiplyScalar(384.4/i)}function Ye(s,e){const t=new at().setPositions(me.flatMap(n=>n.toArray())),i=new ni(t,new ze({color:s,linewidth:e}));return i.frustumCulled=!1,le.add(i),i}function ct(){for(const e of[Xe,Te])e&&(le.remove(e),e.material.dispose(),e.geometry.dispose());me.length=0;for(let e=0;e<=3e3;e++){const t=(A?S:ne(u))*e/3e3;me.push(ve(t,Y(t)))}Xe=Ye("#607d98",2),Te=Ye(ye,3.5);const s=new we().setFromPoints(me).expandByPoint(new x);A&&R&&s.expandByPoint(new x(384.4,0,0)),s.getCenter(ae),X=Math.max(...s.getSize(new x).toArray(),15),oe.scale.setScalar(A?X*.036:6.378),G.scale.setScalar(X*.015),G.visible=A,Z.scale.setScalar(X*.009),Z.material.color.set(ye),lt[2].label.textContent=u.startsWith("art")?"Orion":Oe.find(e=>e.id===u).name,p("frame").hidden=!A,p("frame").textContent=R?"Moon fixed":"Earth centered",p("frame").setAttribute("aria-pressed",String(R)),ce=!0,je(),J(D),K.project()}function J(s){D=Le(s,0,1),s=D;const e=S*s,t=Y(e),i=Math.round(t.length()*1e3);Z.position.copy(ve(e,t)),A&&G.position.copy(ve(e,q(e))),F&&(Ot(F,e,oe.quaternion),It(F,e,G.quaternion),R&&(jt(F,e,Ae),oe.quaternion.premultiply(Ae),G.quaternion.premultiply(Ae))),Te.geometry.instanceCount=Math.floor((A?s:e%ne(u)/ne(u))*3e3);const n=new Date(j+e*1e3).toISOString().slice(0,16).replace("T"," "),r=j+e*1e3-$e,l=u==="art2"?new Date(r).toISOString().slice(0,19).replace("T"," ")+" UTC · "+new Date(j+e*1e3).toISOString().slice(11,19)+" TDB":n+" UTC";p("reading").innerHTML="<span>"+l+"</span><span>"+i.toLocaleString()+" km from Earth center</span>",H?.clock(r),se.value=String(Math.round(s*1e4)),se.setAttribute("aria-valuetext",p("reading").innerText),K.tick(e,ee),gt(e);const a=p("replay"),d=p("sync");d&&(d.href="./replay.html#m="+u.slice(1)+"&t="+Math.round(st(+u.slice(1),e))),a&&(a.href="./mission/#/flight?m="+u+"&t="+Math.round(e)),be()}function N(s){ee=s,Pe=performance.now(),p("start").innerHTML=mt(s),p("start").setAttribute("aria-label",s?"Pause trajectory":"Play trajectory"),s&&(T.pause(),H?.pause(),D>=1&&J(0),requestAnimationFrame(dt))}function dt(s){if(!ee||!ce)return;const e=Math.max(0,Math.min(.1,(s-Pe)/1e3));Pe=s,J(Math.min(1,D+e/(A?45:Math.max(25,S/ne(u)*5)))),D>=1?N(!1):requestAnimationFrame(dt)}p("reset").onclick=je;p("start").onclick=()=>{N(!ee),ee||T.near(D*S)};se.oninput=()=>{T.pause(),H?.pause(),N(!1),J(+se.value/1e4),T.near(D*S)};p("frame").onclick=()=>{R=!R,ct()};function Ke(s,e,t){const i=s?.id==="astp"?75:s?.id.slice(1);Ze(Number(i));const n=s?s.url:_e[e][3],r=s?.crew.map(f=>f.name).join(" · "),l=s?s.id==="a1"?"A fatal cabin fire during the ground test killed the three crew members. The mission never launched.":s.type+" · "+s.launch_vehicle:_e[e][2],a=s?s.id==="a1"?"27 Jan 1967":s.launch_utc?.slice(0,10)+" · "+s.duration_get+" elapsed":e===0?"2022 · Preflight solution":e===1?"2026 · JPL Horizons −1024":"Proposed concept · subject to change",d=u==="a13"?"The Earth-centered track follows the lunar flyby continuously from translunar injection through the PC+2 return burn.":"The command module follows a lunar orbit fitted to mission report data using GRGM900C gravity and DE421 tides."+(u==="a15"?" Two intervals also use JPL tracking solutions.":""),o=s?ge[u]?"INFERRED · A representative Kepler orbit repeated over the mission duration. It omits individual burns.":u==="a1"?"Ground test record.":`DERIVED · ${d} Near Earth, the model uses EGM96 gravity and estimated thrust in parking orbit. Midcourse arcs are fitted. Powered flight and entry use interpolation. JPL DE421 supplies Moon and Sun positions.`:["DERIVED · NASA preflight ephemeris via Jack C. Sheehan. Astronomy Engine supplies geocentric Moon coordinates in equatorial J2000. Samples are interpreted as UTC.","DERIVED · NASA/JSC merged navigation solutions via JPL Horizons and kandref. Earth-centered ecliptic J2000, TDB. Includes predicted segments. The April 2026 clock uses TDB ≈ UTC + 69.184 s, ignoring a periodic difference under 2 ms. Recording and photograph clocks can differ by seconds."][e]||"INFERRED · Planning summary from Off-Nominal. No timing or coordinates assumed.";p("about").innerHTML=`<h3>${g(t)}</h3><p>${g(a)}</p><p>${g(l)}</p>${r?"<p>"+g(r)+"</p>":""}
 ${u==="art2"?'<a class="btn primary" href="./earth.html#art2">Flyby photographs →</a>':""}
 ${s?`<a class="btn primary" id="replay" href="./mission/#/flight?m=${u}">${u==="a1"?"Mission record":"Full flight log"} ↗</a>
 ${s.landing?`<a class="btn" href="./worlds.html?m=${i}">Play world</a><a class="btn" href="./photos.html#pans=${u}">Photo walk</a>`:""}
 ${s.trajectory?`<a class="btn" href="./orbit.html#m=${i}">Lunar atlas</a><a class="btn" href="./orbit.html#m=${i}&mode=window">Earthrise</a>`:""}
 ${["11","13","17"].includes(String(i))?`<a class="btn" id="sync" href="./replay.html#m=${i}">Mission replay</a>`:""}
 ${s.landing?`<a class="btn" href="./film.html#m=${i}">Film rolls</a><a class="btn" href="./rocks.html#m=${i}">Lunar samples</a>`:""}
 ${["12","13","14","15","16","17"].includes(String(i))?`<a class="btn" href="./science.html#${i}-${i==="12"?"LM":"S-IVB"}">Stage impact</a>`:""}
 ${Number(i)>=7&&Number(i)<=17?`<a class="btn" href="./compare.html#a=${i}&b=${i==="17"?11:17}">Compare missions</a>`:""}
 <a class="btn" href="./photos.html#m=${i}">Photos</a>`:""}
 ${yt(u)}
 <details><summary>Method &amp; sources</summary>${o} ${A&&s?.id!=="a1"&&e<2?"Moon fixed rotates and scales the reference frame to keep the Moon at a constant distance. Bodies and markers are enlarged for legibility.":""}
 <br><a href="${g(n)}">Source record ↗</a> ${s?"":` · <a href="https://www.nasa.gov/${e<2?"mission/artemis-"+["i","ii"][e]+"/":"artemis/"}">NASA ↗</a>`}</details>`}async function li(){const s=++B;T.reset(),N(!1),ce=!1,H?.dispose(),H=void 0,p("orion").hidden=!0,p("orion").replaceChildren(),Ze(),F=void 0,oe.quaternion.identity(),G.quaternion.identity(),K.clear();const[e,t]=location.hash.slice(1).split("?"),i=new URLSearchParams(t),n=i.get("photo"),r=ke.find(c=>c.id===e)??ke[8];function l(c){const y=(h,b)=>ve(h,b&&A?q(h):Y(h));K.load(c,y,h=>{T.pause(),N(!1),J(h/S),T.near(h)},n).then(()=>{s===B&&c.duration_s&&K.tick(D*S,!1)}).catch(()=>{s===B&&(p("reading").textContent="Frame mapping unavailable. Reload to retry.")})}u=r.id;const a=u.startsWith("art"),d=a?+u.slice(3)-1:-1,o=Oe.find(c=>c.id===u);ye=a?"#ffb67c":Tt[u]||"#81daff",document.documentElement.style.setProperty("--blue",ye);for(const c of["apollo","artemis"]){const y=p(c);a===(c==="artemis")?(y.setAttribute("aria-current","page"),y.setAttribute("href","#"+u)):y.removeAttribute("aria-current")}p("missions").innerHTML=ke.filter(c=>c.id.startsWith("art")===a).map(c=>`<a href="#${c.id}" ${c===r?'aria-current="page"':""}>${g(c.name)}<small>${g(c.title)}</small></a>`).join("");const f=p("missions").querySelector("[aria-current]");innerWidth<=850?p("missions").scrollLeft=f.offsetLeft-innerWidth/2+f.offsetWidth/2:p("missions").parentElement.scrollTop=f.offsetTop-150;const v=u==="a1"||d>1;for(const c of["sky","labels","playback","legend","reset"])p(c).hidden=v;if(p("plan").hidden=!v,p("title").innerHTML="<b>"+g(r.name)+"</b><small>"+(u==="a1"?"GROUND TEST":d>1?"INFERRED · PROPOSED":d===0?"DERIVED · PREFLIGHT":d===1?"DERIVED · NAVIGATION":ge[u]?"INFERRED · SCHEMATIC":`DERIVED · <a href="./flights.html#m=${u.slice(1)}">Flight evidence →</a>`)+"</small>",document.title=r.name+" · Flight profiles",v){p("plan").innerHTML=u==="a1"?"<p>Launch Complex 34 · No flight path</p>":`<svg viewBox="0 0 480 155" aria-label="Proposed mission concept"><circle cx="90" cy="75" r="37" fill="#568dbb"/><text x="90" y="149">Earth</text>${d===2?'<ellipse cx="90" cy="75" rx="74" ry="48" fill="none" stroke="#ffb67c" stroke-dasharray="6 4"/><text x="295" y="78">Orbital rendezvous</text>':'<path d="M90 38 Q240 -12 398 58 M398 92 Q240 130 90 112" fill="none" stroke="#ffb67c" stroke-dasharray="6 4"/><circle cx="398" cy="75" r="17" fill="#b8b6aa"/><text x="398" y="149">Moon</text>'}</svg><p>Concept only · No ephemeris</p>`,Ke(o,d,r.title),o&&(l(o),T.load({m:1,elapsed:0,duration:0,record:i.get("record")}));return}if(p("reading").textContent="Loading trajectory…",A=!ge[u],D=.45,R=!0,o){S=o.duration_s,j=Date.parse(o.launch_utc);const c=i.get("elapsed");if(c&&Number.isFinite(+c)&&(D=Le(+c/S,0,1)),A){const y=await(await fetch("./mission/data/traj-"+u+".json")).json();if(B!==s)return;F=y,q=h=>Pt(y,h,new x),Y=h=>$t(y,h,new x)}else Y=y=>Ut(o,y,new x)}else{const c=await(await fetch("./"+u+".json")).json();if(B!==s)return;j=c[0][0],S=(c.at(-1)[0]-j)/1e3;const y=(h,b)=>{const O=h*1e3+j;let _=0,I=c.length-1;for(;I-_>1;){const w=_+I>>1;c[w][0]<=O?_=w:I=w}const P=Le((O-c[_][0])/(c[I][0]-c[_][0]),0,1),C=w=>(c[_][w]+P*(c[I][w]-c[_][w]))/1e3;return new x(C(b),C(b+2),-C(b+1))};Y=h=>y(h,1),q=h=>y(h,4)}if(Ke(o,d,r.title),ct(),o)l(o),T.load({m:o.id==="astp"?75:+o.id.slice(1),elapsed:D*S,duration:S,clip:n?null:i.get("clip"),reel:n?null:i.get("reel"),focus:i.has("radio")||i.has("clip"),record:i.get("record")});else if(u==="art2"){T.load({m:u,elapsed:D*S,duration:S,record:i.get("record")});const c=async()=>{const h=await ut(()=>import("./mission-radio-artemis-Wqt0upTd.js"),__vite__mapDeps([0,1,2,3,4,5,6]),import.meta.url),b=await h.readOrion();B===s&&(H=h.setupOrion(p("orion"),b,i,O=>{B===s&&(ee&&N(!1),J((O+$e-j)/(S*1e3)))}),H.clock(j+D*S*1e3-$e))},y=()=>{B===s&&(p("orion").hidden=!1,p("orion").innerHTML="<p>Orion listening index unavailable. <button>Retry</button></p>",p("orion").querySelector("button").onclick=()=>{c().catch(y)})};c().catch(y)}}function ht(){li().catch(s=>{console.error(s),p("reading").textContent="Trajectory unavailable. Reload to retry."})}window.addEventListener("hashchange",ht);ht();
