"""CAHVOR and CAHVORE camera rays, derived from Mars Atlas."""
import numpy as np

def norm(x):
    return np.linalg.norm(x, axis=-1, keepdims=True)


def unit(x):
    return x / np.maximum(norm(x), 1e-15)


class Camera:
    def ray(self, uv):
        """Unit ray in rover coordinates. Pupil translation doesn't affect angles."""
        h = self.h - uv[..., :1] * self.a
        v = self.v - uv[..., 1:] * self.a
        p = np.cross(v, h) / (self.a @ np.cross(self.v, self.h))
        z = p @ self.o[..., None]
        radial = p - z * self.o
        observed = norm(radial) / z
        t = observed.copy()
        r0, r1, r2 = self.r
        for _ in range(6):
            t2 = t*t
            t -= (t*(1+r0+t2*(r1+t2*r2))-observed)/(1+r0+t2*(3*r1+5*t2*r2))
        theta = np.arctan(t) if self.linear else t
        return np.sin(theta)*unit(radial) + np.cos(theta)*self.o

    def project(self, vec):
        z = vec @ self.o[..., None]
        radial = vec - z * self.o
        t = norm(radial) / z if self.linear else np.arctan2(norm(radial), z)
        r0, r1, r2 = self.r
        p = self.o + unit(radial)*(t*(1+r0+t*t*(r1+t*t*r2)))
        return (p @ np.stack((self.h, self.v), axis=-1)) / (p @ self.a[..., None])
