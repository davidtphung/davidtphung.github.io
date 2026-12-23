import"./modulepreload-polyfill-B5Qt9EMX.js";/* empty css            */import{c as $,D as T,e as _}from"./util-DimEisbZ.js";import{I as rt,F as Ce,p as Se,q as I,r as st,B as de,s as He,e as p,t as ot,u as ne,U as Ve,V as lt,v as ie,M as Ae,w as Q,x as ct,y as dt,o as ft,W as ut,S as pt,P as ht,b as Ge,c as $e,T as mt,i as yt}from"./three.module-DgxkSkJy.js";import{O as gt}from"./OrbitControls-BILDHOVj.js";const Pe=new de,Z=new p;class qe extends rt{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],i=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Ce(e,3)),this.setAttribute("uv",new Ce(i,2))}applyMatrix4(e){const i=this.attributes.instanceStart,n=this.attributes.instanceEnd;return i!==void 0&&(i.applyMatrix4(e),n.applyMatrix4(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let i;e instanceof Float32Array?i=e:Array.isArray(e)&&(i=new Float32Array(e));const n=this.attributes.instanceStart;if(n!==void 0&&n.count===i.length/6)n.data.array=i,n.data.needsUpdate=!0;else{const a=new Se(i,6,1);this.setAttribute("instanceStart",new I(a,3,0)),this.setAttribute("instanceEnd",new I(a,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let i;e instanceof Float32Array?i=e:Array.isArray(e)&&(i=new Float32Array(e));const n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===i.length/6)n.data.array=i,n.data.needsUpdate=!0;else{const a=new Se(i,6,1);this.setAttribute("instanceColorStart",new I(a,3,0)),this.setAttribute("instanceColorEnd",new I(a,3,3))}return this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new st(e.geometry)),this}fromLineSegments(e){const i=e.geometry;return this.setPositions(i.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new de);const e=this.attributes.instanceStart,i=this.attributes.instanceEnd;e!==void 0&&i!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Pe.setFromBufferAttribute(i),this.boundingBox.union(Pe))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new He),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,i=this.attributes.instanceEnd;if(e!==void 0&&i!==void 0){const n=this.boundingSphere.center;this.boundingBox.getCenter(n);let a=0;for(let s=0,o=e.count;s<o;s++)Z.fromBufferAttribute(e,s),a=Math.max(a,n.distanceToSquared(Z)),Z.fromBufferAttribute(i,s),a=Math.max(a,n.distanceToSquared(Z));this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}ie.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new lt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};ne.line={uniforms:Ve.merge([ie.common,ie.fog,ie.line]),vertexShader:`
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
		`};class _e extends ot{constructor(e){super({type:"LineMaterial",uniforms:Ve.clone(ne.line.uniforms),vertexShader:ne.line.vertexShader,fragmentShader:ne.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const he=new Q,Be=new p,Oe=new p,y=new Q,g=new Q,x=new Q,me=new p,ye=new dt,w=new ct,Ie=new p,ee=new de,te=new He,E=new Q;let M,U;function Te(t,e,i){return E.set(0,0,-e,1).applyMatrix4(t.projectionMatrix),E.multiplyScalar(1/E.w),E.x=U/i.width,E.y=U/i.height,E.applyMatrix4(t.projectionMatrixInverse),E.multiplyScalar(1/E.w),Math.abs(Math.max(E.x,E.y))}function wt(t,e){const i=t.matrixWorld,n=t.geometry,a=n.attributes.instanceStart,s=n.attributes.instanceEnd,o=Math.min(n.instanceCount,a.count);for(let r=0,l=o;r<l;r++){w.start.fromBufferAttribute(a,r),w.end.fromBufferAttribute(s,r),w.applyMatrix4(i);const c=new p,m=new p;M.distanceSqToSegment(w.start,w.end,m,c),m.distanceTo(c)<U*.5&&e.push({point:m,pointOnLine:c,distance:M.origin.distanceTo(m),object:t,face:null,faceIndex:r,uv:null,uv1:null})}}function vt(t,e,i){const n=e.projectionMatrix,s=t.material.resolution,o=t.matrixWorld,r=t.geometry,l=r.attributes.instanceStart,c=r.attributes.instanceEnd,m=Math.min(r.instanceCount,l.count),d=-e.near;M.at(1,x),x.w=1,x.applyMatrix4(e.matrixWorldInverse),x.applyMatrix4(n),x.multiplyScalar(1/x.w),x.x*=s.x/2,x.y*=s.y/2,x.z=0,me.copy(x),ye.multiplyMatrices(e.matrixWorldInverse,o);for(let h=0,v=m;h<v;h++){if(y.fromBufferAttribute(l,h),g.fromBufferAttribute(c,h),y.w=1,g.w=1,y.applyMatrix4(ye),g.applyMatrix4(ye),y.z>d&&g.z>d)continue;if(y.z>d){const O=y.z-g.z,D=(y.z-d)/O;y.lerp(g,D)}else if(g.z>d){const O=g.z-y.z,D=(g.z-d)/O;g.lerp(y,D)}y.applyMatrix4(n),g.applyMatrix4(n),y.multiplyScalar(1/y.w),g.multiplyScalar(1/g.w),y.x*=s.x/2,y.y*=s.y/2,g.x*=s.x/2,g.y*=s.y/2,w.start.copy(y),w.start.z=0,w.end.copy(g),w.end.z=0;const B=w.closestPointToPointParameter(me,!0);w.at(B,Ie);const b=ft.lerp(y.z,g.z,B),it=b>=-1&&b<=1,at=me.distanceTo(Ie)<U*.5;if(it&&at){w.start.fromBufferAttribute(l,h),w.end.fromBufferAttribute(c,h),w.start.applyMatrix4(o),w.end.applyMatrix4(o);const O=new p,D=new p;M.distanceSqToSegment(w.start,w.end,D,O),i.push({point:D,pointOnLine:O,distance:M.origin.distanceTo(D),object:t,face:null,faceIndex:h,uv:null,uv1:null})}}}class St extends Ae{constructor(e=new qe,i=new _e({color:Math.random()*16777215})){super(e,i),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,i=e.attributes.instanceStart,n=e.attributes.instanceEnd,a=new Float32Array(2*i.count);for(let o=0,r=0,l=i.count;o<l;o++,r+=2)Be.fromBufferAttribute(i,o),Oe.fromBufferAttribute(n,o),a[r]=r===0?0:a[r-1],a[r+1]=a[r]+Be.distanceTo(Oe);const s=e.attributes.instanceDistanceStart;if(s!==void 0&&s.count===i.count)s.data.array=a,s.data.needsUpdate=!0;else{const o=new Se(a,2,1);e.setAttribute("instanceDistanceStart",new I(o,1,0)),e.setAttribute("instanceDistanceEnd",new I(o,1,1))}return this}raycast(e,i){const n=this.material.worldUnits,a=e.camera;if(a===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const s=e.params.Line2!==void 0&&e.params.Line2.threshold||0;M=e.ray;const o=this.matrixWorld,r=this.geometry,l=this.material;U=l.linewidth+s,r.boundingSphere===null&&r.computeBoundingSphere(),te.copy(r.boundingSphere).applyMatrix4(o);let c;if(n)c=U*.5;else{const d=Math.max(a.near,te.distanceToPoint(M.origin));c=Te(a,d,l.resolution)}if(te.radius+=c,M.intersectsSphere(te)===!1)return;r.boundingBox===null&&r.computeBoundingBox(),ee.copy(r.boundingBox).applyMatrix4(o);let m;if(n)m=U*.5;else{const d=Math.max(a.near,ee.distanceToPoint(M.origin));m=Te(a,d,l.resolution)}ee.expandByScalar(m),M.intersectsBox(ee)!==!1&&(n?wt(this,i):vt(this,a,i))}onBeforeRender(e){const i=this.material.uniforms;i&&i.resolution&&(e.getViewport(he),this.material.uniforms.resolution.value.set(he.z,he.w))}}class Je extends qe{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){const i=e.length-3,n=new Float32Array(2*i);for(let a=0;a<i;a+=3)n[2*a]=e[a],n[2*a+1]=e[a+1],n[2*a+2]=e[a+2],n[2*a+3]=e[a+3],n[2*a+4]=e[a+4],n[2*a+5]=e[a+5];return super.setPositions(n),this}setColors(e){const i=e.length-3,n=new Float32Array(2*i);for(let a=0;a<i;a+=3)n[2*a]=e[a],n[2*a+1]=e[a+1],n[2*a+2]=e[a+2],n[2*a+3]=e[a+3],n[2*a+4]=e[a+4],n[2*a+5]=e[a+5];return super.setColors(n),this}setFromPoints(e){const i=e.length-1,n=new Float32Array(6*i);for(let a=0;a<i;a++)n[6*a]=e[a].x,n[6*a+1]=e[a].y,n[6*a+2]=e[a].z||0,n[6*a+3]=e[a+1].x,n[6*a+4]=e[a+1].y,n[6*a+5]=e[a+1].z||0;return super.setPositions(n),this}fromLine(e){const i=e.geometry;return this.setPositions(i.attributes.position.array),this}}class bt extends St{constructor(e=new Je,i=new _e({color:Math.random()*16777215})){super(e,i),this.isLine2=!0,this.type="Line2"}}const xt={a1:"#e8b04a",a4:"#9db4d6",a5:"#9db4d6",a6:"#9db4d6",a7:"#6fb1ff",a8:"#ff8a7a",a9:"#b7a4ff",a10:"#ff9f5a",a11:"#f2c14e",a12:"#8fb8ff",a13:"#ffcf5c",a14:"#7cc7ff",a15:"#ff7f8f",a16:"#8dd0a5",a17:"#e2b562",astp:"#ff9d9d"},q={a4:{lo:185,hi:18092,inc:32.6},a5:{lo:162,hi:214,inc:31.6},a6:{lo:178,hi:22200,inc:32.6},a7:{lo:228,hi:282,inc:31.6},a9:{lo:192,hi:240,inc:32.6},astp:{lo:217,hi:231,inc:51.8}},ae=.001,Ke=6.378137,L=(t,e,i,n)=>t.set(e*ae,n*ae,-i*ae),Et=t=>(280.46061837+360.98564736629*(t-2451545))%360*T;function Mt(t,e,i,n,a){const s=t.length/e-1,o=$(i/n,0,s),r=Math.min(Math.floor(o),s-1);a(r*e,(r+1)*e,o-r)}function Qe(t,e,i){const n=t.moon.xyz;return Mt(n,3,e,t.moon.step,(a,s,o)=>L(i,n[a]+(n[s]-n[a])*o,n[a+1]+(n[s+1]-n[a+1])*o,n[a+2]+(n[s+2]-n[a+2])*o)),i}const W=new p,Re=new p,F=new p,je=new p;function At(t,e,i){const n=t.orbit,a=$((e-n.t0)/(n.t1-n.t0),0,1);L(W,n.h0[0],n.h0[1],n.h0[2]).multiplyScalar(1e3),L(Re,n.h1[0],n.h1[1],n.h1[2]).multiplyScalar(1e3),W.lerp(Re,a).normalize(),L(F,n.p[0],n.p[1],n.p[2]).multiplyScalar(1e3),F.addScaledVector(W,-F.dot(W)).normalize(),je.crossVectors(W,F);const s=n.angle*a;return i.copy(F).multiplyScalar(Math.cos(s)).addScaledVector(je,Math.sin(s)).multiplyScalar(n.r*ae)}const Ne=new p;function _t(t,e,i){for(const o of t.arcs){const r=o.t.length;if(e<o.t[0]||e>o.t[r-1])continue;let l=0,c=r-1;for(;c-l>1;){const P=l+c>>1;o.t[P]<=e?l=P:c=P}const m=(e-o.t[l])/(o.t[c]-o.t[l]||1),d=o.xyz,h=l*3,v=c*3;return L(i,d[h]+(d[v]-d[h])*m,d[h+1]+(d[v+1]-d[h+1])*m,d[h+2]+(d[v+2]-d[h+2])*m)}if(t.orbit&&e>t.arcs[1].t[0]&&e<t.arcs[t.arcs.length-1].t[0])return At(t,$(e,t.orbit.t0,t.orbit.t1),i).add(Qe(t,e,Ne));const n=t.arcs[0],a=t.arcs[t.arcs.length-1],s=e<n.t[0]?n.xyz.slice(0,3):a.xyz.slice(-3);if(L(i,s[0],s[1],s[2]),e<n.t[0]){const o=Dt(28.6,-80.6,t.launch_jd+e/86400,Ne);i.lerpVectors(o,i,Math.pow($(e/n.t[0],0,1),1.5))}return i}function Dt(t,e,i,n,a=Ke){const s=Et(i)+e*T,o=Math.cos(t*T);return n.set(Math.cos(s)*o*a,Math.sin(t*T)*a,-Math.sin(s)*o*a)}function zt(t,e,i){const n=q[t.id];if(!n)return i.set(0,Ke,0);const a=6378+(n.lo+n.hi)/2,s=(n.hi-n.lo)/2/a,o=Math.sqrt(398600/a**3),r=o*e;let l=r;for(let v=0;v<8;v++)l=r+s*Math.sin(l);const c=a*(Math.cos(l)-s),m=a*Math.sqrt(1-s*s)*Math.sin(l),d=Math.cos(n.inc*T),h=Math.sin(n.inc*T);return L(i,c,m*d,m*h)}const se=t=>{const e=q[t];return e?2*Math.PI*Math.sqrt((6378+(e.lo+e.hi)/2)**3/398600):5400},u=t=>document.getElementById(t),oe=u("scrub"),De=(await(await fetch("./mission/data/core.json")).json()).missions,Ut=["Ground test","Saturn V test","Lunar module test","Saturn V test","Crewed Earth orbit","Lunar orbit","Earth orbit rehearsal","Landing rehearsal","Tranquility Base","Ocean of Storms","Emergency return","Fra Mauro","Hadley–Apennine","Descartes","Taurus–Littrow","Orbital docking"],ge="https://github.com/Off-Nominal/artemis-history/tree/aed9ad7ee4856f138e9dd22c6445055df3094483",be=[["I","Uncrewed lunar orbit","Orion flew beyond the Moon into a distant retrograde orbit. This preflight solution shows the planned track from outbound flight through return.","https://github.com/JackCSheehan/artemis-I-trajectory-visualization/tree/67ded80f10c40e6e7aa3602d3692aa72a88cb8c6/data"],["II","Crewed lunar flyby","Reid Wiseman, Victor Glover, Christina Koch and Jeremy Hansen aboard Orion. Follow the outbound loop around Earth, the lunar flyby and the return. Coverage starts after separation.","https://github.com/kandref/artemis-ii-analysis/tree/884cf1780e1835b6e41e8487bb341a7ac89c2dc8"],["III","Earth orbit demonstration","Proposed rendezvous and docking tests in low Earth orbit to check how Orion and lunar lander systems work together.",ge],["IV","Lunar landing objective","A proposed crewed landing and return. The destination and schedule remain subject to mission planning.",ge],["V","Follow-on landing","A proposed follow-on surface mission. No verified flight solution is available in this archive.",ge]],we=[...De.map((t,e)=>({id:t.id,name:t.name,title:Ut[e]})),...be.map(([t,e],i)=>({id:"art"+(i+1),name:"Artemis "+t,title:e}))],X=u("sky"),ze=new ut({canvas:X,antialias:!0,alpha:!0});ze.setPixelRatio(Math.min(2,devicePixelRatio));const Y=new pt,A=new ht(38,1,.001,8e3),z=new gt(A,X);z.enablePan=!1;const Lt=new ResizeObserver(()=>{const{clientWidth:t,clientHeight:e}=X;!t||!e||(ze.setSize(t,e,!1),A.aspect=t/e,A.updateProjectionMatrix(),Le())});Lt.observe(X);function Xe(t){const e=new mt().load(t,()=>fe());e.colorSpace=yt;const i=new Ae(new Ge(1,64,48),new $e({map:e}));return Y.add(i),i}const Ye=Xe("./media/earth.jpg"),le=Xe("./moon.jpg"),J=new Ae(new Ge(1,24,18),new $e);Y.add(J);const Ze=[Ye,le,J].map((t,e)=>{const i=document.createElement("span");return u("labels").append(i),i.className=e===2?"craft":"",i.textContent=["Earth","Moon","Orion"][e],{target:t,label:i}});let ke,xe,S=!0,C=!0,H=1,K=new p,k=!1,f="",ce="",Ue=!1,Ee=0,ve=0,j=0,V=0,N=0,G,R;const re=[];function fe(){if(k){A.updateMatrixWorld();for(const{target:t,label:e}of Ze){const i=t.position.clone().project(A);e.hidden=!t.visible||Math.abs(i.z)>1,e.style.left=(i.x+1)*50+"%",e.style.top=(1-i.y)*50+"%"}ze.render(Y,A)}}z.addEventListener("change",fe);function Le(){if(!k)return;const t=H*1.68/Math.min(1,A.aspect*1.07);z.target.copy(K),z.minDistance=.15,z.maxDistance=t*5,A.position.copy(K).add(new p(0,.96,S?.22:.44).normalize().multiplyScalar(t)),z.update(),fe()}X.onkeydown=t=>{const e=A.position.clone().sub(K);if(["+","=","-"].includes(t.key))e.multiplyScalar(t.key==="-"?1.15:.85);else if(t.key.startsWith("Arrow"))e.applyAxisAngle(new p(...t.key==="ArrowUp"||t.key==="ArrowDown"?[1,0,0]:[0,1,0]),["ArrowUp","ArrowLeft"].includes(t.key)?.12:-.12);else return;t.preventDefault(),A.position.copy(K).add(e),z.update()};function Me(t,e){if(!C||!S)return e;const i=R(t),n=i.length(),a=R(Math.max(0,t-900)).cross(R(Math.min(t+900,j))).normalize();return i.normalize(),new p(e.dot(i),e.dot(a),-e.dot(a.cross(i))).multiplyScalar(384.4/n)}function We(t,e){const i=new Je().setPositions(re.flatMap(a=>a.toArray())),n=new bt(i,new _e({color:t,linewidth:e}));return n.frustumCulled=!1,Y.add(n),n}function et(){for(const e of[ke,xe])e&&(Y.remove(e),e.material.dispose(),e.geometry.dispose());re.length=0;for(let e=0;e<=3e3;e++){const i=(S?j:se(f))*e/3e3;re.push(Me(i,G(i)))}ke=We("#607d98",2),xe=We(ce,3.5);const t=new de().setFromPoints(re).expandByPoint(new p);S&&C&&t.expandByPoint(new p(384.4,0,0)),t.getCenter(K),H=Math.max(...t.getSize(new p).toArray(),15),Ye.scale.setScalar(S?H*.036:6.378),le.scale.setScalar(H*.015),le.visible=S,J.scale.setScalar(H*.009),J.material.color.set(ce),Ze[2].label.textContent=f.startsWith("art")?"Orion":De.find(e=>e.id===f).name,u("frame").hidden=!S,u("frame").textContent=C?"Moon fixed":"Earth centered",u("frame").setAttribute("aria-pressed",String(C)),k=!0,Le(),ue(N)}function ue(t){N=t;const e=j*t,i=G(e),n=Math.round(i.length()*1e3);J.position.copy(Me(e,i)),S&&le.position.copy(Me(e,R(e))),xe.geometry.instanceCount=Math.floor((S?t:e%se(f)/se(f))*3e3);const a=new Date(V+e*1e3).toISOString().slice(0,16).replace("T"," ");u("reading").innerHTML="<span>"+a+(f==="art2"?" TDB":" UTC")+"</span><span>"+n.toLocaleString()+" km from Earth center</span>",oe.value=String(Math.round(t*1e4)),oe.setAttribute("aria-valuetext",u("reading").innerText);const s=u("replay");s&&(s.href="./mission/#/flight?m="+f+"&t="+Math.round(e)),fe()}function pe(t){Ue=t,Ee=performance.now(),u("start").textContent=t?"Ⅱ":"▶",u("start").setAttribute("aria-label",t?"Pause trajectory":"Play trajectory"),t&&(N>=1&&ue(0),requestAnimationFrame(tt))}function tt(t){if(!Ue||!k)return;const e=Math.max(0,Math.min(.1,(t-Ee)/1e3));Ee=t,ue(Math.min(1,N+e/(S?45:Math.max(25,j/se(f)*5)))),N>=1?pe(!1):requestAnimationFrame(tt)}u("reset").onclick=Le;u("start").onclick=()=>pe(!Ue);oe.oninput=()=>{pe(!1),ue(+oe.value/1e4)};u("frame").onclick=()=>{C=!C,et()};function Fe(t,e,i){const n=t?.id==="astp"?75:t?.id.slice(1),a=t?t.url:be[e][3],s=t?.crew.map(c=>c.name).join(" · "),o=t?t.id==="a1"?"A fatal cabin fire during the ground test killed the three crew members. The mission never launched.":t.type+" · "+t.launch_vehicle:be[e][2],r=t?t.id==="a1"?"27 Jan 1967":t.launch_utc?.slice(0,10)+" · "+t.duration_get+" elapsed":e===0?"2022 · Preflight solution":e===1?"2026 · JPL Horizons −1024":"Proposed concept · subject to change",l=t?q[f]?"INFERRED · A representative Kepler orbit repeated over the mission duration. It omits individual burns.":f==="a1"?"Ground test record.":"DERIVED · Reconstructed states, with approximate parking and lunar orbits where applicable.":["DERIVED · NASA preflight ephemeris via Jack C. Sheehan. Astronomy Engine supplies geocentric Moon coordinates in equatorial J2000. Samples are interpreted as UTC.","DERIVED · NASA/JSC merged navigation solutions via JPL Horizons and kandref. Earth-centered ecliptic J2000, TDB. Includes predicted segments."][e]||"INFERRED · Planning summary from Off-Nominal. No timing or coordinates assumed.";u("about").innerHTML=`<h3>${_(i)}</h3><p>${_(r)}</p><p>${_(o)}</p>${s?"<p>"+_(s)+"</p>":""}
 ${t?`<a class="btn primary" id="replay" href="./mission/#/flight?m=${f}">${f==="a1"?"Mission record":"Full flight log"} ↗</a>
 ${t.landing?`<a class="btn" href="./photos.html#pans=${f}">Photo walk</a>`:""}
 <a class="btn" href="./photos.html#m=${n}">Photos</a>`:""}
 <details><summary>Method &amp; sources</summary>${l} ${S&&k?"Moon fixed rotates and scales the reference frame to keep the Moon at a constant distance. Bodies and markers are enlarged for legibility.":""}
 <br><a href="${_(a)}">Source record ↗</a> ${t?"":` · <a href="https://www.nasa.gov/${e<2?"mission/artemis-"+["i","ii"][e]+"/":"artemis/"}">NASA ↗</a>`}</details>`}async function Ct(){const t=++ve;pe(!1),k=!1;const e=we.find(r=>r.id===location.hash.slice(1))??we[8];f=e.id;const i=f.startsWith("art"),n=i?+f.slice(3)-1:-1,a=De.find(r=>r.id===f);ce=i?"#ffb67c":xt[f]||"#81daff",document.documentElement.style.setProperty("--blue",ce);for(const r of["apollo","artemis"]){const l=u(r);i===(r==="artemis")?(l.setAttribute("aria-current","page"),l.setAttribute("href","#"+f)):l.removeAttribute("aria-current")}u("missions").innerHTML=we.filter(r=>r.id.startsWith("art")===i).map(r=>`<a href="#${r.id}" ${r===e?'aria-current="page"':""}>${_(r.name)}<small>${_(r.title)}</small></a>`).join("");const s=u("missions").querySelector("[aria-current]");innerWidth<=850?u("missions").scrollLeft=s.offsetLeft-innerWidth/2+s.offsetWidth/2:u("missions").parentElement.scrollTop=s.offsetTop-150;const o=f==="a1"||n>1;for(const r of["sky","labels","playback","legend","reset"])u(r).hidden=o;if(u("plan").hidden=!o,u("title").innerHTML="<b>"+_(e.name)+"</b><small>"+(f==="a1"?"GROUND TEST":n>1?"INFERRED · PROPOSED":n===0?"DERIVED · PREFLIGHT":n===1?"DERIVED · NAVIGATION":q[f]?"INFERRED · SCHEMATIC":"DERIVED · RECONSTRUCTION")+"</small>",document.title=e.name+" · Flight profiles",o){u("plan").innerHTML=f==="a1"?"<p>Launch Complex 34 · No flight path</p>":`<svg viewBox="0 0 480 155" aria-label="Proposed mission concept"><circle cx="90" cy="75" r="37" fill="#568dbb"/><text x="90" y="149">Earth</text>${n===2?'<ellipse cx="90" cy="75" rx="74" ry="48" fill="none" stroke="#ffb67c" stroke-dasharray="6 4"/><text x="295" y="78">Orbital rendezvous</text>':'<path d="M90 38 Q240 -12 398 58 M398 92 Q240 130 90 112" fill="none" stroke="#ffb67c" stroke-dasharray="6 4"/><circle cx="398" cy="75" r="17" fill="#b8b6aa"/><text x="398" y="149">Moon</text>'}</svg><p>Concept only · No ephemeris</p>`,Fe(a,n,e.title);return}if(u("reading").textContent="Loading trajectory…",S=!q[f],N=.45,C=!0,a)if(j=a.duration_s,V=Date.parse(a.launch_utc),S){const r=await(await fetch("./mission/data/traj-"+f+".json")).json();if(ve!==t)return;G=l=>_t(r,l,new p),R=l=>Qe(r,l,new p)}else G=r=>zt(a,r,new p);else{const r=await(await fetch("./"+f+".json")).json();if(ve!==t)return;V=r[0][0],j=(r.at(-1)[0]-V)/1e3;const l=(c,m)=>{const d=c*1e3+V;let h=0,v=r.length-1;for(;v-h>1;){const b=h+v>>1;r[b][0]<=d?h=b:v=b}const P=$((d-r[h][0])/(r[v][0]-r[h][0]),0,1),B=b=>(r[h][b]+P*(r[v][b]-r[h][b]))/1e3;return new p(B(m),B(m+2),-B(m+1))};G=c=>l(c,1),R=c=>l(c,4)}et(),Fe(a,n,e.title)}function nt(){Ct().catch(t=>{console.error(t),u("reading").textContent="Trajectory unavailable. Reload to retry."})}window.addEventListener("hashchange",nt);nt();
