resource "aws_instance" "web" {
  ami                    = var.ami_id
  instance_type          = "t3.micro"
  subnet_id              = aws_subnet.public.id
  vpc_security_group_ids = [aws_security_group.web_sg.id]

  iam_instance_profile = aws_iam_instance_profile.ec2_profile.name

  associate_public_ip_address = true


  user_data = <<-EOF
  #!/bin/bash
  set -e

  # Install snapd if it is missing
  if ! command -v snap >/dev/null 2>&1; then
    apt-get update -y
    apt-get install -y snapd
  fi

  # Install AWS Systems Manager Agent
  if ! snap list amazon-ssm-agent >/dev/null 2>&1; then
    snap install amazon-ssm-agent --classic
  fi

  # Enable and start SSM Agent
  snap start --enable amazon-ssm-agent
EOF


  tags = {
    Name        = "${var.project_name}-web-server"
    Environment = "dev"
  }
}