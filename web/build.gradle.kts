plugins {
    kotlin("multiplatform")
}

kotlin {
    js {
        // One ES module that a page can load as it is, so there is no bundler.
        useEsModules()
        nodejs()
        binaries.executable()
    }
    sourceSets {
        jsMain.dependencies {
            implementation(project(":core"))
        }
    }
}
