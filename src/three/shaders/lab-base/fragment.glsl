varying vec2 vUv;
varying vec3 vPosition;

uniform sampler2D uDiffuseMap;
uniform float uProgress;

#define COLOR_TOP vec3(1.0, 0.62, 0.22)
#define COLOR_ORANGE vec3(0.78, 0.32, 0.0)

#define SHADOW_START -0.4
#define SHADOW_END 0.
#define SHADOW_COLOR vec3(.0, 0., 0.1)
#define SHADOW_OPACITY 0.5

#define RADIUS 2.11

#define INNER_RADIUS 0.435
#define OUTER_RADIUS 0.455
#define RING_WIDTH 0.005
#define RIGHT_BLOOM_WIDTH 0.045

void main() {

    vec4 diffuse = texture2D(uDiffuseMap, vUv);

    // Calculate distance from origin using model position, normalized by radius
    float dist = length(vPosition.xz) / RADIUS;

    // Create smooth ring mask (hollow circle)
    float ring = smoothstep(INNER_RADIUS, INNER_RADIUS + RING_WIDTH, dist) * 
                smoothstep(OUTER_RADIUS + RING_WIDTH, OUTER_RADIUS, dist);
    float ringBloom = smoothstep(INNER_RADIUS, INNER_RADIUS + RIGHT_BLOOM_WIDTH, dist) *
                smoothstep(OUTER_RADIUS + RIGHT_BLOOM_WIDTH, OUTER_RADIUS, dist);
    ring += ringBloom * 0.5;

    float centerCircle = smoothstep(0.4, 0.1, dist);
    ring += centerCircle * 0.5;
    ring = min(1., ring);

    float shadow = smoothstep(SHADOW_END, SHADOW_START, vPosition.y);

    // Mix base color with orange color based on ring mask
    vec3 color = mix(diffuse.rgb, COLOR_ORANGE, ring * (0.1 + 0.9 * uProgress));
    color = mix(color, SHADOW_COLOR, shadow * SHADOW_OPACITY);

    gl_FragColor = vec4(color, 1.0);
}
