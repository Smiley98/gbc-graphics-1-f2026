#version 430 core

in vec3 position;
in vec3 normal;
in vec2 tcoord;

// Future improvement: light based on car specular map?
//uniform sampler2D u_texture_a;
//uniform sampler2D u_texture_b;

// Indicates the base colour of the object
uniform sampler2D u_texture_albedo;

uniform vec3 u_camera_position;

out vec4 frag_colour;

vec3 phong(vec3 position, vec3 N, vec3 camera_position, vec3 light_position,
    vec3 light_color, float ambient_intensity, float diffuse_intensity, float specular_intensity, float specular_power)
{
    vec3 L = normalize(light_position - position);
    vec3 V = normalize(camera_position - position);
    vec3 R = reflect(-L, N);

    vec3 ambient = light_color * ambient_intensity;
    vec3 diffuse = light_color * max(dot(N, L), 0.0) * diffuse_intensity;
    vec3 specular = light_color * pow(max(dot(V, R), 0.0), specular_power) * specular_intensity;

    vec3 lighting = vec3(0.0, 0.0, 0.0);
    lighting += ambient;
    lighting += diffuse;
    lighting += specular;
    return lighting;
}

void main()
{
    vec3 light_position = vec3(0.0, 10.0, 5.0);
    vec3 light_color = vec3(1.0, 1.0, 1.0);
    float ambient_intensity = 0.25;
    float diffuse_intensity = 1.0;
    float specular_intensity = 1.0;
    float specular_power = 32.0;

    vec3 N = normalize(normal);

    vec3 lighting = phong(position, N, u_camera_position, light_position,
        light_color, ambient_intensity, diffuse_intensity, specular_intensity, specular_power);

    vec3 object_color = texture(u_texture_albedo, tcoord).xyz;
    vec3 color = object_color * lighting;

    frag_colour = vec4(color, 1.0);
}
