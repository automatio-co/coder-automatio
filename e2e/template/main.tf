terraform {
  required_providers {
    coder  = { source = "coder/coder" }
    docker = { source = "kreuzwerker/docker" }
  }
}

data "coder_workspace" "me" {}

resource "coder_agent" "main" {
  arch = "amd64"
  os   = "linux"
}

module "automatio" {
  source   = "./automatio"
  agent_id = coder_agent.main.id
}

resource "docker_container" "workspace" {
  count        = data.coder_workspace.me.start_count
  image        = "codercom/enterprise-base:ubuntu"
  name         = "coder-e2e"
  network_mode = "host"
  entrypoint   = ["sh", "-c", replace(coder_agent.main.init_script, "/localhost|127\\.0\\.0\\.1/", "127.0.0.1")]
  env          = ["CODER_AGENT_TOKEN=${coder_agent.main.token}"]
}
