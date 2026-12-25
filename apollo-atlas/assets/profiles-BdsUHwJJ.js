import"./modulepreload-polyfill-B5Qt9EMX.js";/* empty css            *//* empty css                   */import{I as Je,F as _e,u as ue,v as P,w as Ke,B as ne,r as Be,e as f,x as Qe,y as K,U as Oe,V as Xe,z as Q,M as we,E as F,J as Ye,q as Ze,o as et,W as tt,S as nt,P as it,b as Ie,c as Re,T as at,i as rt}from"./three.module-BmAYVc7s.js";import{O as st}from"./OrbitControls-CGrObhaW.js";import{A as ot,e as pe,c as lt,a as ct,r as dt,f as Y}from"./orbit-BW3JjLIa.js";import{t as ft}from"./clock-9o4ljmHe.js";import{e as _,c as ut}from"./util-DUD0HDZh.js";const Me=new ne,G=new f;class je extends Je{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],a=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(a),this.setAttribute("position",new _e(e,3)),this.setAttribute("uv",new _e(n,2))}applyMatrix4(e){const n=this.attributes.instanceStart,a=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(e),a.applyMatrix4(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const a=this.attributes.instanceStart;if(a!==void 0&&a.count===n.length/6)a.data.array=n,a.data.needsUpdate=!0;else{const i=new ue(n,6,1);this.setAttribute("instanceStart",new P(i,3,0)),this.setAttribute("instanceEnd",new P(i,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const a=this.attributes.instanceColorStart;if(a!==void 0&&a.count===n.length/6)a.data.array=n,a.data.needsUpdate=!0;else{const i=new ue(n,6,1);this.setAttribute("instanceColorStart",new P(i,3,0)),this.setAttribute("instanceColorEnd",new P(i,3,3))}return this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Ke(e.geometry)),this}fromLineSegments(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ne);const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;e!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Me.setFromBufferAttribute(n),this.boundingBox.union(Me))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Be),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(e!==void 0&&n!==void 0){const a=this.boundingSphere.center;this.boundingBox.getCenter(a);let i=0;for(let s=0,l=e.count;s<l;s++)G.fromBufferAttribute(e,s),i=Math.max(i,a.distanceToSquared(G)),G.fromBufferAttribute(n,s),i=Math.max(i,a.distanceToSquared(G));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}Q.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Xe},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};K.line={uniforms:Oe.merge([Q.common,Q.fog,Q.line]),vertexShader:`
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
		`};class ve extends Qe{constructor(e){super({type:"LineMaterial",uniforms:Oe.clone(K.line.uniforms),vertexShader:K.line.vertexShader,fragmentShader:K.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const se=new F,De=new f,ze=new f,p=new F,h=new F,b=new F,oe=new f,le=new Ze,m=new Ye,Ue=new f,q=new ne,J=new Be,x=new F;let E,U;function Le(t,e,n){return x.set(0,0,-e,1).applyMatrix4(t.projectionMatrix),x.multiplyScalar(1/x.w),x.x=U/n.width,x.y=U/n.height,x.applyMatrix4(t.projectionMatrixInverse),x.multiplyScalar(1/x.w),Math.abs(Math.max(x.x,x.y))}function pt(t,e){const n=t.matrixWorld,a=t.geometry,i=a.attributes.instanceStart,s=a.attributes.instanceEnd,l=Math.min(a.instanceCount,i.count);for(let r=0,d=l;r<d;r++){m.start.fromBufferAttribute(i,r),m.end.fromBufferAttribute(s,r),m.applyMatrix4(n);const u=new f,g=new f;E.distanceSqToSegment(m.start,m.end,g,u),g.distanceTo(u)<U*.5&&e.push({point:g,pointOnLine:u,distance:E.origin.distanceTo(g),object:t,face:null,faceIndex:r,uv:null,uv1:null})}}function ht(t,e,n){const a=e.projectionMatrix,s=t.material.resolution,l=t.matrixWorld,r=t.geometry,d=r.attributes.instanceStart,u=r.attributes.instanceEnd,g=Math.min(r.instanceCount,d.count),w=-e.near;E.at(1,b),b.w=1,b.applyMatrix4(e.matrixWorldInverse),b.applyMatrix4(a),b.multiplyScalar(1/b.w),b.x*=s.x/2,b.y*=s.y/2,b.z=0,oe.copy(b),le.multiplyMatrices(e.matrixWorldInverse,l);for(let y=0,M=g;y<M;y++){if(p.fromBufferAttribute(d,y),h.fromBufferAttribute(u,y),p.w=1,h.w=1,p.applyMatrix4(le),h.applyMatrix4(le),p.z>w&&h.z>w)continue;if(p.z>w){const C=p.z-h.z,D=(p.z-w)/C;p.lerp(h,D)}else if(h.z>w){const C=h.z-p.z,D=(h.z-w)/C;h.lerp(p,D)}p.applyMatrix4(a),h.applyMatrix4(a),p.multiplyScalar(1/p.w),h.multiplyScalar(1/h.w),p.x*=s.x/2,p.y*=s.y/2,h.x*=s.x/2,h.y*=s.y/2,m.start.copy(p),m.start.z=0,m.end.copy(h),m.end.z=0;const T=m.closestPointToPointParameter(oe,!0);m.at(T,Ue);const S=et.lerp(p.z,h.z,T),Ge=S>=-1&&S<=1,qe=oe.distanceTo(Ue)<U*.5;if(Ge&&qe){m.start.fromBufferAttribute(d,y),m.end.fromBufferAttribute(u,y),m.start.applyMatrix4(l),m.end.applyMatrix4(l);const C=new f,D=new f;E.distanceSqToSegment(m.start,m.end,D,C),n.push({point:D,pointOnLine:C,distance:E.origin.distanceTo(D),object:t,face:null,faceIndex:y,uv:null,uv1:null})}}}class mt extends we{constructor(e=new je,n=new ve({color:Math.random()*16777215})){super(e,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,n=e.attributes.instanceStart,a=e.attributes.instanceEnd,i=new Float32Array(2*n.count);for(let l=0,r=0,d=n.count;l<d;l++,r+=2)De.fromBufferAttribute(n,l),ze.fromBufferAttribute(a,l),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+De.distanceTo(ze);const s=e.attributes.instanceDistanceStart;if(s!==void 0&&s.count===n.count)s.data.array=i,s.data.needsUpdate=!0;else{const l=new ue(i,2,1);e.setAttribute("instanceDistanceStart",new P(l,1,0)),e.setAttribute("instanceDistanceEnd",new P(l,1,1))}return this}raycast(e,n){const a=this.material.worldUnits,i=e.camera;if(i===null&&!a&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),a===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const s=e.params.Line2!==void 0&&e.params.Line2.threshold||0;E=e.ray;const l=this.matrixWorld,r=this.geometry,d=this.material;U=d.linewidth+s,r.boundingSphere===null&&r.computeBoundingSphere(),J.copy(r.boundingSphere).applyMatrix4(l);let u;if(a)u=U*.5;else{const w=Math.max(i.near,J.distanceToPoint(E.origin));u=Le(i,w,d.resolution)}if(J.radius+=u,E.intersectsSphere(J)===!1)return;r.boundingBox===null&&r.computeBoundingBox(),q.copy(r.boundingBox).applyMatrix4(l);let g;if(a)g=U*.5;else{const w=Math.max(i.near,q.distanceToPoint(E.origin));g=Le(i,w,d.resolution)}q.expandByScalar(g),E.intersectsBox(q)!==!1&&(a?pt(this,n):ht(this,i,n))}onBeforeRender(e){const n=this.material.uniforms;n&&n.resolution&&(e.getViewport(se),this.material.uniforms.resolution.value.set(se.z,se.w))}}class Ne extends je{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){const n=e.length-3,a=new Float32Array(2*n);for(let i=0;i<n;i+=3)a[2*i]=e[i],a[2*i+1]=e[i+1],a[2*i+2]=e[i+2],a[2*i+3]=e[i+3],a[2*i+4]=e[i+4],a[2*i+5]=e[i+5];return super.setPositions(a),this}setColors(e){const n=e.length-3,a=new Float32Array(2*n);for(let i=0;i<n;i+=3)a[2*i]=e[i],a[2*i+1]=e[i+1],a[2*i+2]=e[i+2],a[2*i+3]=e[i+3],a[2*i+4]=e[i+4],a[2*i+5]=e[i+5];return super.setColors(a),this}setFromPoints(e){const n=e.length-1,a=new Float32Array(6*n);for(let i=0;i<n;i++)a[6*i]=e[i].x,a[6*i+1]=e[i].y,a[6*i+2]=e[i].z||0,a[6*i+3]=e[i+1].x,a[6*i+4]=e[i+1].y,a[6*i+5]=e[i+1].z||0;return super.setPositions(a),this}fromLine(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}}class yt extends mt{constructor(e=new Ne,n=new ve({color:Math.random()*16777215})){super(e,n),this.isLine2=!0,this.type="Line2"}}const c=t=>document.getElementById(t),Z=c("scrub"),Se=(await(await fetch("./mission/data/core.json")).json()).missions,gt=["Ground test","Saturn V test","Lunar module test","Saturn V test","Crewed Earth orbit","Lunar orbit","Earth orbit rehearsal","Landing rehearsal","Tranquility Base","Ocean of Storms","Emergency return","Fra Mauro","Hadley–Apennine","Descartes","Taurus–Littrow","Orbital docking"],ce="https://github.com/Off-Nominal/artemis-history/tree/aed9ad7ee4856f138e9dd22c6445055df3094483",he=[["I","Uncrewed lunar orbit","Orion flew beyond the Moon into a distant retrograde orbit. This preflight solution shows the planned track from outbound flight through return.","https://github.com/JackCSheehan/artemis-I-trajectory-visualization/tree/67ded80f10c40e6e7aa3602d3692aa72a88cb8c6/data"],["II","Crewed lunar flyby","Reid Wiseman, Victor Glover, Christina Koch and Jeremy Hansen aboard Orion. Follow the outbound loop around Earth, the lunar flyby and the return. Coverage starts after separation.","https://github.com/kandref/artemis-ii-analysis/tree/884cf1780e1835b6e41e8487bb341a7ac89c2dc8"],["III","Earth orbit demonstration","Proposed rendezvous and docking tests in low Earth orbit to check how Orion and lunar lander systems work together.",ce],["IV","Lunar landing objective","A proposed crewed landing and return. The destination and schedule remain subject to mission planning.",ce],["V","Follow-on landing","A proposed follow-on surface mission. No verified flight solution is available in this archive.",ce]],de=[...Se.map((t,e)=>({id:t.id,name:t.name,title:gt[e]})),...he.map(([t,e],n)=>({id:"art"+(n+1),name:"Artemis "+t,title:e}))],H=c("sky"),be=new tt({canvas:H,antialias:!0,alpha:!0});be.setPixelRatio(Math.min(2,devicePixelRatio));const $=new nt,A=new it(38,1,.001,8e3),z=new st(A,H);z.enablePan=!1;const wt=new ResizeObserver(()=>{const{clientWidth:t,clientHeight:e}=H;!t||!e||(be.setSize(t,e,!1),A.aspect=t/e,A.updateProjectionMatrix(),Ee())});wt.observe(H);function ke(t){const e=new at().load(t,()=>ie());e.colorSpace=rt;const n=new we(new Ie(1,64,48),new Re({map:e}));return $.add(n),n}const We=ke("./media/earth.jpg"),ee=ke("./moon.jpg"),k=new we(new Ie(1,24,18),new Re);$.add(k);const Fe=[We,ee,k].map((t,e)=>{const n=document.createElement("span");return c("labels").append(n),n.className=e===2?"craft":"",n.textContent=["Earth","Moon","Orion"][e],{target:t,label:n}});let Te,me,v=!0,L=!0,R=1,W=new f,V=!1,o="",te="",xe=!1,ye=0,fe=0,O=0,j=0,I=0,N,B;const X=[];function ie(){if(V){A.updateMatrixWorld();for(const{target:t,label:e}of Fe){const n=t.position.clone().project(A);e.hidden=!t.visible||Math.abs(n.z)>1,e.style.left=(n.x+1)*50+"%",e.style.top=(1-n.y)*50+"%"}be.render($,A)}}z.addEventListener("change",ie);function Ee(){if(!V)return;const t=R*1.68/Math.min(1,A.aspect*1.07);z.target.copy(W),z.minDistance=.15,z.maxDistance=t*5,A.position.copy(W).add(new f(0,.96,v?.22:.44).normalize().multiplyScalar(t)),z.update(),ie()}H.onkeydown=t=>{const e=A.position.clone().sub(W);if(["+","=","-"].includes(t.key))e.multiplyScalar(t.key==="-"?1.15:.85);else if(t.key.startsWith("Arrow"))e.applyAxisAngle(new f(...t.key==="ArrowUp"||t.key==="ArrowDown"?[1,0,0]:[0,1,0]),["ArrowUp","ArrowLeft"].includes(t.key)?.12:-.12);else return;t.preventDefault(),A.position.copy(W).add(e),z.update()};function ge(t,e){if(!L||!v)return e;const n=B(t),a=n.length(),i=B(Math.max(0,t-900)).cross(B(Math.min(t+900,O))).normalize();return n.normalize(),new f(e.dot(n),e.dot(i),-e.dot(i.cross(n))).multiplyScalar(384.4/a)}function Ce(t,e){const n=new Ne().setPositions(X.flatMap(i=>i.toArray())),a=new yt(n,new ve({color:t,linewidth:e}));return a.frustumCulled=!1,$.add(a),a}function He(){for(const e of[Te,me])e&&($.remove(e),e.material.dispose(),e.geometry.dispose());X.length=0;for(let e=0;e<=3e3;e++){const n=(v?O:Y(o))*e/3e3;X.push(ge(n,N(n)))}Te=Ce("#607d98",2),me=Ce(te,3.5);const t=new ne().setFromPoints(X).expandByPoint(new f);v&&L&&t.expandByPoint(new f(384.4,0,0)),t.getCenter(W),R=Math.max(...t.getSize(new f).toArray(),15),We.scale.setScalar(v?R*.036:6.378),ee.scale.setScalar(R*.015),ee.visible=v,k.scale.setScalar(R*.009),k.material.color.set(te),Fe[2].label.textContent=o.startsWith("art")?"Orion":Se.find(e=>e.id===o).name,c("frame").hidden=!v,c("frame").textContent=L?"Moon fixed":"Earth centered",c("frame").setAttribute("aria-pressed",String(L)),V=!0,Ee(),ae(I)}function ae(t){I=t;const e=O*t,n=N(e),a=Math.round(n.length()*1e3);k.position.copy(ge(e,n)),v&&ee.position.copy(ge(e,B(e))),me.geometry.instanceCount=Math.floor((v?t:e%Y(o)/Y(o))*3e3);const i=new Date(j+e*1e3).toISOString().slice(0,16).replace("T"," ");c("reading").innerHTML="<span>"+i+(o==="art2"?" TDB":" UTC")+"</span><span>"+a.toLocaleString()+" km from Earth center</span>",Z.value=String(Math.round(t*1e4)),Z.setAttribute("aria-valuetext",c("reading").innerText);const s=c("replay"),l=c("sync");l&&(l.href="./replay.html#m="+o.slice(1)+"&t="+Math.round(ft(+o.slice(1),e))),s&&(s.href="./mission/#/flight?m="+o+"&t="+Math.round(e)),ie()}function re(t){xe=t,ye=performance.now(),c("start").textContent=t?"Ⅱ":"▶",c("start").setAttribute("aria-label",t?"Pause trajectory":"Play trajectory"),t&&(I>=1&&ae(0),requestAnimationFrame($e))}function $e(t){if(!xe||!V)return;const e=Math.max(0,Math.min(.1,(t-ye)/1e3));ye=t,ae(Math.min(1,I+e/(v?45:Math.max(25,O/Y(o)*5)))),I>=1?re(!1):requestAnimationFrame($e)}c("reset").onclick=Ee;c("start").onclick=()=>re(!xe);Z.oninput=()=>{re(!1),ae(+Z.value/1e4)};c("frame").onclick=()=>{L=!L,He()};function Pe(t,e,n){const a=t?.id==="astp"?75:t?.id.slice(1),i=t?t.url:he[e][3],s=t?.crew.map(u=>u.name).join(" · "),l=t?t.id==="a1"?"A fatal cabin fire during the ground test killed the three crew members. The mission never launched.":t.type+" · "+t.launch_vehicle:he[e][2],r=t?t.id==="a1"?"27 Jan 1967":t.launch_utc?.slice(0,10)+" · "+t.duration_get+" elapsed":e===0?"2022 · Preflight solution":e===1?"2026 · JPL Horizons −1024":"Proposed concept · subject to change",d=t?pe[o]?"INFERRED · A representative Kepler orbit repeated over the mission duration. It omits individual burns.":o==="a1"?"Ground test record.":"DERIVED · Reconstructed states, with approximate parking and lunar orbits where applicable.":["DERIVED · NASA preflight ephemeris via Jack C. Sheehan. Astronomy Engine supplies geocentric Moon coordinates in equatorial J2000. Samples are interpreted as UTC.","DERIVED · NASA/JSC merged navigation solutions via JPL Horizons and kandref. Earth-centered ecliptic J2000, TDB. Includes predicted segments."][e]||"INFERRED · Planning summary from Off-Nominal. No timing or coordinates assumed.";c("about").innerHTML=`<h3>${_(n)}</h3><p>${_(r)}</p><p>${_(l)}</p>${s?"<p>"+_(s)+"</p>":""}
 ${t?`<a class="btn primary" id="replay" href="./mission/#/flight?m=${o}">${o==="a1"?"Mission record":"Full flight log"} ↗</a>
 ${t.landing?`<a class="btn" href="./photos.html#pans=${o}">Photo walk</a>`:""}
 ${t.trajectory?`<a class="btn" href="./orbit.html#m=${a}">Lunar atlas</a><a class="btn" href="./orbit.html#m=${a}&mode=window">Earthrise</a>`:""}
 ${["11","13","17"].includes(String(a))?`<a class="btn" id="sync" href="./replay.html#m=${a}">Mission replay</a>`:""}
 ${t.landing?`<a class="btn" href="./film.html#m=${a}">Film rolls</a>`:""}
 ${["12","13","14","15","16","17"].includes(String(a))?`<a class="btn" href="./science.html#${a}-${a==="12"?"LM":"S-IVB"}">Stage impact</a>`:""}
 <a class="btn" href="./photos.html#m=${a}">Photos</a>`:""}
 <details><summary>Method &amp; sources</summary>${d} ${v&&t?.id!=="a1"&&e<2?"Moon fixed rotates and scales the reference frame to keep the Moon at a constant distance. Bodies and markers are enlarged for legibility.":""}
 <br><a href="${_(i)}">Source record ↗</a> ${t?"":` · <a href="https://www.nasa.gov/${e<2?"mission/artemis-"+["i","ii"][e]+"/":"artemis/"}">NASA ↗</a>`}</details>`}async function vt(){const t=++fe;re(!1),V=!1;const e=de.find(r=>r.id===location.hash.slice(1))??de[8];o=e.id;const n=o.startsWith("art"),a=n?+o.slice(3)-1:-1,i=Se.find(r=>r.id===o);te=n?"#ffb67c":ot[o]||"#81daff",document.documentElement.style.setProperty("--blue",te);for(const r of["apollo","artemis"]){const d=c(r);n===(r==="artemis")?(d.setAttribute("aria-current","page"),d.setAttribute("href","#"+o)):d.removeAttribute("aria-current")}c("missions").innerHTML=de.filter(r=>r.id.startsWith("art")===n).map(r=>`<a href="#${r.id}" ${r===e?'aria-current="page"':""}>${_(r.name)}<small>${_(r.title)}</small></a>`).join("");const s=c("missions").querySelector("[aria-current]");innerWidth<=850?c("missions").scrollLeft=s.offsetLeft-innerWidth/2+s.offsetWidth/2:c("missions").parentElement.scrollTop=s.offsetTop-150;const l=o==="a1"||a>1;for(const r of["sky","labels","playback","legend","reset"])c(r).hidden=l;if(c("plan").hidden=!l,c("title").innerHTML="<b>"+_(e.name)+"</b><small>"+(o==="a1"?"GROUND TEST":a>1?"INFERRED · PROPOSED":a===0?"DERIVED · PREFLIGHT":a===1?"DERIVED · NAVIGATION":pe[o]?"INFERRED · SCHEMATIC":"DERIVED · RECONSTRUCTION")+"</small>",document.title=e.name+" · Flight profiles",l){c("plan").innerHTML=o==="a1"?"<p>Launch Complex 34 · No flight path</p>":`<svg viewBox="0 0 480 155" aria-label="Proposed mission concept"><circle cx="90" cy="75" r="37" fill="#568dbb"/><text x="90" y="149">Earth</text>${a===2?'<ellipse cx="90" cy="75" rx="74" ry="48" fill="none" stroke="#ffb67c" stroke-dasharray="6 4"/><text x="295" y="78">Orbital rendezvous</text>':'<path d="M90 38 Q240 -12 398 58 M398 92 Q240 130 90 112" fill="none" stroke="#ffb67c" stroke-dasharray="6 4"/><circle cx="398" cy="75" r="17" fill="#b8b6aa"/><text x="398" y="149">Moon</text>'}</svg><p>Concept only · No ephemeris</p>`,Pe(i,a,e.title);return}if(c("reading").textContent="Loading trajectory…",v=!pe[o],I=.45,L=!0,i)if(O=i.duration_s,j=Date.parse(i.launch_utc),v){const r=await(await fetch("./mission/data/traj-"+o+".json")).json();if(fe!==t)return;N=d=>lt(r,d,new f),B=d=>ct(r,d,new f)}else N=r=>dt(i,r,new f);else{const r=await(await fetch("./"+o+".json")).json();if(fe!==t)return;j=r[0][0],O=(r.at(-1)[0]-j)/1e3;const d=(u,g)=>{const w=u*1e3+j;let y=0,M=r.length-1;for(;M-y>1;){const S=y+M>>1;r[S][0]<=w?y=S:M=S}const Ae=ut((w-r[y][0])/(r[M][0]-r[y][0]),0,1),T=S=>(r[y][S]+Ae*(r[M][S]-r[y][S]))/1e3;return new f(T(g),T(g+2),-T(g+1))};N=u=>d(u,1),B=u=>d(u,4)}Pe(i,a,e.title),He()}function Ve(){vt().catch(t=>{console.error(t),c("reading").textContent="Trajectory unavailable. Reload to retry."})}window.addEventListener("hashchange",Ve);Ve();
