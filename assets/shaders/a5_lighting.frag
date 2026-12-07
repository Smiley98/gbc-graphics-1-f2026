#version 430 core

in vec3 position;
in vec3 normal;
in vec2 tcoord;

// Future improvement: light based on car specular map?
//uniform sampler2D u_texture_a;
//uniform sampler2D u_texture_b;

// Indicates the base colour of the object
uniform sampler2D u_texture_albedo;

out vec4 frag_colour;

void main()
{
    vec3 light_color = vec3(0.0, 0.0, 0.0);

    vec3 object_color = texture(u_texture_albedo, tcoord).xyz;

    vec3 color = object_color + light_color;

    frag_colour = vec4(color, 1.0);
}
